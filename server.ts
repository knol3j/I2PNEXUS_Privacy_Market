import express from 'express';
import { createServer as createViteServer } from 'vite';
import axios from 'axios';
import * as cheerio from 'cheerio';
import TelegramBot from 'node-telegram-bot-api';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const app = express();
const PORT = 3000;

// Initialize Telegram Bot if token is provided
let bot: TelegramBot | null = null;
const botToken = process.env.TELEGRAM_BOT_TOKEN;
let channelId = process.env.TELEGRAM_CHANNEL_ID;

const getTargetChannels = () => {
  const channels = ['@railgun_privacy', '@ghostcoinbymcafee'];
  if (channelId && !channels.includes(channelId)) {
    channels.push(channelId);
  }
  return channels;
};

if (botToken) {
  bot = new TelegramBot(botToken, { polling: true });
  console.log('Telegram bot initialized.');

  // Initialize Gemini AI for the Telegram Bot
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

  bot.onText(/\/start/, (msg) => {
    bot?.sendMessage(msg.chat.id, 'Nexus Bot Online. I am powered by Gemini AI. Ask me anything about privacy, opsec, or our marketplace. Use /broadcast <message> to send an alert to the configured channels.');
  });

  bot.onText(/\/broadcast (.+)/, (msg, match) => {
    const chatId = msg.chat.id;
    const resp = match ? match[1] : '';
    const channels = getTargetChannels();
    
    if (channels.length > 0) {
      channels.forEach(channel => {
        bot?.sendMessage(channel, `[NEXUS ALERT] ${resp}`).catch(err => console.error(`Failed to send to ${channel}:`, err.message));
      });
      bot?.sendMessage(chatId, `Broadcast sent to ${channels.length} channels.`);
    } else {
      bot?.sendMessage(chatId, 'No channels configured.');
    }
  });

  // Handle general messages with Gemini AI (like H-T-H/Gemini-Telegram-Bot)
  bot.on('message', async (msg) => {
    if (!msg.text || msg.text.startsWith('/')) return; // Ignore commands or non-text
    
    try {
      bot?.sendChatAction(msg.chat.id, 'typing');
      const response = await ai.models.generateContent({
        model: 'gemini-3.1-flash-preview',
        contents: msg.text,
        config: {
          systemInstruction: "You are the Nexus Marketplace assistant, a privacy-focused AI helping users with operational security, privacy gear, and navigating the darknet marketplace. Keep responses concise and helpful."
        }
      });
      if (response.text) {
        bot?.sendMessage(msg.chat.id, response.text);
      }
    } catch (error) {
      console.error('Gemini API Error:', error);
      bot?.sendMessage(msg.chat.id, 'Sorry, my AI core is currently experiencing interference.');
    }
  });
}

// Generic Scraper Endpoint
app.get('/api/products', async (req, res) => {
  try {
    const targetUrl = req.query.url as string || process.env.SCRAPE_TARGET_URL || 'https://www.ebay.com/sch/i.html?_nkw=faraday+bag+privacy';
    const products: any[] = [];

    // Check if it's a Shopify store by looking for products.json
    if (targetUrl.includes('products.json') || req.query.type === 'shopify') {
      const shopifyUrl = targetUrl.includes('products.json') ? targetUrl : `${targetUrl.replace(/\/$/, '')}/products.json?limit=250`;
      const response = await axios.get(shopifyUrl, {
        headers: {
          'Accept-Encoding': 'gzip, deflate, br'
        }
      });
      
      if (response.data && response.data.products) {
        response.data.products.forEach((item: any, i: number) => {
          if (i > 49) return; // Limit to 50 items
          
          const price = item.variants?.[0]?.price || (Math.random() * 50 + 10);
          const cryptoPrice = (parseFloat(price) * 0.006).toFixed(4);
          
          products.push({
            id: `shopify-${item.id || i}`,
            name: item.title,
            description: item.body_html ? item.body_html.replace(/<[^>]*>?/gm, '').substring(0, 150) + '...' : 'Scraped from Shopify store.',
            price: parseFloat(cryptoPrice),
            currency: 'XMR',
            category: item.product_type || 'Privacy Gear',
            vendor: item.vendor || 'ShopifyStore',
            rating: (4.0 + Math.random()).toFixed(1),
            reviewsCount: Math.floor(Math.random() * 150),
            image: item.images?.[0]?.src || 'https://picsum.photos/seed/privacy/400/300',
            tags: item.tags || ['scraped', 'privacy']
          });
        });
      }
    } else {
      // Use custom headers to prevent basic bot blocking from sites like eBay
      const response = await axios.get(targetUrl, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
          'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
          'Accept-Language': 'en-US,en;q=0.5',
          'Accept-Encoding': 'gzip, deflate, br',
        }
      });
      const $ = cheerio.load(response.data);
      
      const isEbay = targetUrl.includes('ebay.com');

      if (isEbay) {
        $('.s-item').each((i, el) => {
          if (i === 0) return; // Skip the first hidden item eBay usually has
          if (i > 24) return; // Limit to 24 items
          
          const name = $(el).find('.s-item__title').text().trim();
          const priceText = $(el).find('.s-item__price').text().trim();
          const imageUrl = $(el).find('.s-item__image-wrapper img').attr('src');
          const link = $(el).find('.s-item__link').attr('href');
          
          if (!name || !priceText) return;

          // Convert price to a mock crypto value (XMR)
          const priceMatch = priceText.match(/[\d,]+\.\d+/);
          const priceNum = priceMatch ? parseFloat(priceMatch[0].replace(',', '')) : (Math.random() * 50 + 10);
          const cryptoPrice = (priceNum * 0.006).toFixed(4);

          products.push({
            id: `ebay-${i}`,
            name: name.replace(/^New Listing/, '').trim(),
            description: `Sourced from auction. Original link: ${link}`,
            price: parseFloat(cryptoPrice),
            currency: 'XMR',
            category: 'Privacy Gear',
            vendor: 'AuctionSeller',
            rating: (4.0 + Math.random()).toFixed(1),
            reviewsCount: Math.floor(Math.random() * 150),
            image: imageUrl || 'https://picsum.photos/seed/privacy/400/300',
            tags: ['auction', 'privacy', 'gear']
          });
        });
      } else {
        // Generic fallback scraper
        $('.thumbnail, .grid-view-item, .product-card').each((i, el) => {
          const name = $(el).find('.title, .product-title, h2, h3').first().text().trim();
          const priceText = $(el).find('.price, .product-price').first().text().trim();
          const description = $(el).find('.description').first().text().trim();
          const imageUrl = $(el).find('img').attr('src');
          
          if (!name) return;

          const priceNum = parseFloat(priceText.replace(/[^0-9.]/g, '')) || (Math.random() * 100);
          const cryptoPrice = (priceNum * 0.006).toFixed(4);

          products.push({
            id: `scraped-${i}`,
            name: name || 'Unknown Item',
            description: description || 'Scraped privacy item.',
            price: parseFloat(cryptoPrice),
            currency: 'XMR',
            category: 'Hardware',
            vendor: 'ScrapedVendor',
            rating: 4.5,
            reviewsCount: Math.floor(Math.random() * 100),
            image: imageUrl ? (imageUrl.startsWith('http') ? imageUrl : `https://${new URL(targetUrl).hostname}${imageUrl}`) : 'https://picsum.photos/seed/tech/400/300',
            tags: ['scraped', 'hardware']
          });
        });
      }
    }

    // If scraping fails or returns empty, fallback to a single item to show it works
    if (products.length === 0) {
      products.push({
        id: 'fallback-1',
        name: 'Faraday Bag - Military Grade',
        description: 'Signal blocking bag for phones and keys. (Fallback item - scraping returned no results)',
        price: 0.15,
        currency: 'XMR',
        category: 'Privacy Gear',
        vendor: 'System',
        rating: 5,
        reviewsCount: 12,
        image: 'https://picsum.photos/seed/faraday/400/300',
        tags: ['fallback', 'privacy']
      });
    }

    res.json(products);
  } catch (error) {
    console.error('Scraping error:', error);
    res.status(500).json({ error: 'Failed to scrape products' });
  }
});

// Broadcast new product to Telegram (Example Webhook/Endpoint)
app.post('/api/broadcast', express.json(), (req, res) => {
  const { message } = req.body;
  const channels = getTargetChannels();
  if (bot && channels.length > 0 && message) {
    channels.forEach(channel => {
      bot?.sendMessage(channel, `[NEW LISTING] ${message}`).catch(err => console.error(`Failed to broadcast to ${channel}:`, err.message));
    });
    res.json({ success: true, channels: channels.length });
  } else {
    res.status(400).json({ error: 'Bot not configured, missing message, or no channels' });
  }
});

// Update Bot Configuration
app.post('/api/bot/config', express.json(), (req, res) => {
  const { token, channel } = req.body;
  if (token) {
    process.env.TELEGRAM_BOT_TOKEN = token;
    if (bot) {
      bot.stopPolling();
    }
    bot = new TelegramBot(token, { polling: true });
    
    // Re-attach handlers
    bot.onText(/\/start/, (msg) => {
      bot?.sendMessage(msg.chat.id, 'Nexus Bot Online. I am powered by Gemini AI. Ask me anything about privacy, opsec, or our marketplace. Use /broadcast <message> to send an alert to the configured channels.');
    });
    
    bot.onText(/\/broadcast (.+)/, (msg, match) => {
      const chatId = msg.chat.id;
      const resp = match ? match[1] : '';
      const channels = getTargetChannels();
      
      if (channels.length > 0) {
        channels.forEach(channel => {
          bot?.sendMessage(channel, `[NEXUS ALERT] ${resp}`).catch(err => console.error(`Failed to send to ${channel}:`, err.message));
        });
        bot?.sendMessage(chatId, `Broadcast sent to ${channels.length} channels.`);
      } else {
        bot?.sendMessage(chatId, 'No channels configured.');
      }
    });
    
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
    bot.on('message', async (msg) => {
      if (!msg.text || msg.text.startsWith('/')) return;
      try {
        bot?.sendChatAction(msg.chat.id, 'typing');
        const response = await ai.models.generateContent({
          model: 'gemini-3.1-flash-preview',
          contents: msg.text,
          config: {
            systemInstruction: "You are the Nexus Marketplace assistant, a privacy-focused AI helping users with operational security, privacy gear, and navigating the darknet marketplace. Keep responses concise and helpful."
          }
        });
        if (response.text) {
          bot?.sendMessage(msg.chat.id, response.text);
        }
      } catch (error) {
        console.error('Gemini API Error:', error);
        bot?.sendMessage(msg.chat.id, 'Sorry, my AI core is currently experiencing interference.');
      }
    });
  }
  
  if (channel) {
    process.env.TELEGRAM_CHANNEL_ID = channel;
    // Update the local variable used in the broadcast endpoint
    channelId = channel; 
  }
  
  res.json({ success: true });
});

async function startServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static('dist'));
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

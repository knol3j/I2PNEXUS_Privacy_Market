
import React, { useState, useMemo, useEffect } from 'react';
import Layout from './components/Layout';
import GeminiAssistant from './components/GeminiAssistant';
import MiniCartPreview from './components/MiniCartPreview';
import MarketDepth from './components/MarketDepth';
import { MOCK_PRODUCTS, MOCK_VENDORS, MOCK_MESSAGES, MOCK_MARKET_DEPTH } from './constants';
import { Product, CartItem, Vendor, MarketMessage } from './types';
// Fix: Added missing ShoppingBag icon to imports
import { Star, ShieldAlert, Cpu, Box, Lock, TrendingUp, ShoppingBag, ShieldCheck, ArrowLeft, Trash2, ExternalLink, Mail, Search, X, Check, UserPlus, UserMinus, ShieldX, Fingerprint, Key, Activity, MessageSquare } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const chartData = [
  { name: 'Mon', xmr: 0.12, btc: 0.012 },
  { name: 'Tue', xmr: 0.15, btc: 0.014 },
  { name: 'Wed', xmr: 0.13, btc: 0.011 },
  { name: 'Thu', xmr: 0.18, btc: 0.015 },
  { name: 'Fri', xmr: 0.16, btc: 0.013 },
  { name: 'Sat', xmr: 0.21, btc: 0.018 },
  { name: 'Sun', xmr: 0.19, btc: 0.016 },
];

const App: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [currentView, setCurrentView] = useState('Products');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [cartPreviewOpen, setCartPreviewOpen] = useState(false);
  const [selectedVendor, setSelectedVendor] = useState<Vendor | null>(null);
  const [messages, setMessages] = useState<MarketMessage[]>(MOCK_MESSAGES);
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);
  const [isLoadingProducts, setIsLoadingProducts] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('/api/products');
        if (res.ok) {
          const data = await res.json();
          // Merge scraped products with mock products or just use scraped
          // We'll use scraped products but keep MOCK_PRODUCTS as fallback if empty
          if (data && data.length > 0) {
            setProducts(data);
          }
        }
      } catch (err) {
        console.error('Failed to fetch products:', err);
      } finally {
        setIsLoadingProducts(false);
      }
    };
    fetchProducts();
  }, []);

  const filteredProducts = useMemo(() => {
    let currentProducts = products;
    if (activeCategory !== 'All') {
      currentProducts = currentProducts.filter(p => p.category === activeCategory);
    }
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      currentProducts = currentProducts.filter(p => 
        p.name.toLowerCase().includes(query) || 
        p.description.toLowerCase().includes(query) ||
        p.vendor.toLowerCase().includes(query) ||
        p.tags.some(t => t.toLowerCase().includes(query))
      );
    }
    return currentProducts;
  }, [activeCategory, searchQuery, products]);

  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setCartPreviewOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const handleAcceptMessage = (id: string) => {
    setMessages(prev => prev.map(msg => msg.id === id ? { ...msg, status: 'accepted' } : msg));
  };

  const handleRejectMessage = (id: string) => {
    setMessages(prev => prev.map(msg => msg.id === id ? { ...msg, status: 'rejected' } : msg));
  };

  const cartTotal = useMemo(() => {
    const totals: Record<string, number> = { XMR: 0, BTC: 0 };
    cartItems.forEach(item => {
      totals[item.currency] += item.price * item.quantity;
    });
    return totals;
  }, [cartItems]);

  const renderContent = () => {
    if (selectedVendor) {
      return (
        <VendorProfileView 
          vendor={selectedVendor} 
          products={products}
          onBack={() => setSelectedVendor(null)} 
          onAddToCart={addToCart}
        />
      );
    }

    switch (currentView) {
      case 'Market':
        return (
          <div className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <StatCard 
                icon={<TrendingUp className="text-green-500" />} 
                label="XMR Vol (24h)" 
                value="14,205 XMR" 
                change="+12.5%" 
              />
              <StatCard 
                icon={<ShieldAlert className="text-purple-500" />} 
                label="Nodes Online" 
                value="32,840" 
                change="+2.1k" 
              />
              <StatCard 
                icon={<Box className="text-blue-500" />} 
                label="Active Listings" 
                value="1,402" 
                change="+15 today" 
              />
              <StatCard 
                icon={<Lock className="text-yellow-500" />} 
                label="Escrow Active" 
                value="98.2%" 
                change="Secure" 
              />
            </div>
            <section className="bg-[#0a0a0a] border border-gray-800 rounded-3xl p-6 md:p-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-1">Marketplace Performance</h2>
                  <p className="text-gray-500 text-sm">Real-time volume analysis across major tunneling coins.</p>
                </div>
              </div>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="colorXmr" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#9333ea" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#9333ea" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 12 }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 12 }} />
                    <Tooltip contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid #374151', borderRadius: '12px' }} />
                    <Area type="monotone" dataKey="xmr" stroke="#9333ea" fillOpacity={1} fill="url(#colorXmr)" strokeWidth={3} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </section>

            <section className="bg-[#0a0a0a] border border-gray-800 rounded-3xl p-6 md:p-8">
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2 bg-purple-900/20 rounded-xl">
                  <TrendingUp className="text-purple-500" size={20} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">Market Depth / Order Book</h2>
                  <p className="text-gray-500 text-xs">Aggregated liquidity across major XMR/BTC pairs.</p>
                </div>
              </div>
              <MarketDepth data={MOCK_MARKET_DEPTH} />
            </section>
          </div>
        );
      case 'Messages':
        return (
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-bold text-white">Secure Communications</h2>
                <p className="text-gray-500 text-sm mt-1">Privacy-first messaging with end-to-end encryption.</p>
              </div>
              <span className="text-xs text-gray-500 flex items-center gap-2 bg-gray-900 px-3 py-1.5 rounded-full border border-gray-800">
                <Lock size={12} className="text-purple-500" /> E2EE Active
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6">
              {/* Message Requests Section */}
              {messages.some(m => m.status === 'pending') && (
                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                    <UserPlus size={14} className="text-purple-400" />
                    New Party Requests
                  </h3>
                  <div className="bg-[#0a0a0a] border border-purple-900/20 rounded-2xl overflow-hidden divide-y divide-gray-800">
                    {messages.filter(m => m.status === 'pending').map((msg) => (
                      <div key={msg.id} className="p-5 flex flex-col md:flex-row md:items-center gap-4 bg-purple-900/5">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-bold text-white">{msg.sender}</span>
                            <span className="text-[10px] bg-purple-900/30 text-purple-300 px-2 py-0.5 rounded uppercase font-bold border border-purple-500/20">
                              Unverified Party
                            </span>
                          </div>
                          <p className="text-sm text-gray-400 italic">
                            "Encrypted content hidden until party is accepted."
                          </p>
                          <p className="text-[10px] text-gray-600 mt-2 font-mono uppercase tracking-tighter">
                            Received: {msg.timestamp} • Request ID: {msg.id.toUpperCase()}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button 
                            onClick={() => handleRejectMessage(msg.id)}
                            className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-gray-900 text-gray-400 hover:text-red-400 hover:bg-red-900/10 border border-gray-800 rounded-xl text-xs font-bold transition-all"
                          >
                            <UserMinus size={14} /> Reject
                          </button>
                          <button 
                            onClick={() => handleAcceptMessage(msg.id)}
                            className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-purple-600 text-white hover:bg-purple-500 rounded-xl text-xs font-bold transition-all shadow-lg shadow-purple-600/20"
                          >
                            <Check size={14} /> Accept Party
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Accepted Messages Section */}
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                  <Mail size={14} className="text-gray-500" />
                  Verified Conversations
                </h3>
                <div className="bg-[#0a0a0a] border border-gray-800 rounded-2xl divide-y divide-gray-800">
                  {messages.filter(m => m.status === 'accepted').length === 0 ? (
                    <div className="p-12 text-center text-gray-600">
                      No active conversations.
                    </div>
                  ) : (
                    messages.filter(m => m.status === 'accepted').map((msg) => (
                      <div key={msg.id} className="p-4 flex items-center gap-4 hover:bg-gray-900/50 cursor-pointer transition-colors group">
                        <div className={`w-2 h-2 rounded-full shrink-0 ${msg.unread ? 'bg-purple-500 shadow-lg shadow-purple-500/50' : 'bg-transparent'}`} />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <div className="flex items-center gap-2">
                              <span className="font-bold text-white truncate">{msg.sender}</span>
                              <ShieldCheck size={12} className="text-green-500" />
                            </div>
                            <span className="text-[10px] text-gray-500 font-mono">{msg.timestamp}</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <p className="text-sm text-gray-400 font-bold truncate pr-4">
                              {msg.subject}
                            </p>
                            <ExternalLink size={14} className="text-gray-700 group-hover:text-purple-400 transition-colors shrink-0" />
                          </div>
                          <p className="text-xs text-gray-600 truncate mt-0.5">
                            {msg.content}
                          </p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Blocked/Rejected Section (Optional/Hidden by default) */}
              {messages.some(m => m.status === 'rejected') && (
                <div className="pt-4 opacity-40 hover:opacity-100 transition-opacity">
                  <button className="text-[10px] text-gray-600 uppercase font-bold tracking-widest flex items-center gap-2 hover:text-gray-400 transition-colors">
                    <ShieldX size={12} /> View Blocked Requests ({messages.filter(m => m.status === 'rejected').length})
                  </button>
                </div>
              )}
            </div>
          </div>
        );
      case 'Scraper':
        return (
          <div className="max-w-6xl mx-auto space-y-8">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl font-bold text-white">Scraper & Bot Dashboard</h2>
                <p className="text-gray-500 text-sm mt-1">Extract products from Shopify or eBay and broadcast to Telegram.</p>
              </div>
              <span className="text-xs text-gray-500 flex items-center gap-2 bg-gray-900 px-3 py-1.5 rounded-full border border-gray-800">
                <Activity size={12} className="text-green-500" /> Bot Online
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Controls */}
              <div className="lg:col-span-1 space-y-6">
                <div className="bg-[#0a0a0a] border border-gray-800 rounded-2xl p-6">
                  <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <Search size={18} className="text-purple-500" /> Target Source
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs text-gray-500 uppercase font-bold mb-2">Scrape URL or Search Term</label>
                      <input 
                        type="text" 
                        id="scrapeUrl"
                        placeholder="e.g. https://store.com or 'faraday bag'"
                        className="w-full bg-gray-900 border border-gray-800 rounded-xl py-2.5 px-4 text-sm text-white focus:outline-none focus:border-purple-600 transition-colors"
                        defaultValue="https://www.ebay.com/sch/i.html?_nkw=faraday+bag+privacy"
                      />
                    </div>
                    <div className="flex gap-2">
                      <button 
                        onClick={async () => {
                          const url = (document.getElementById('scrapeUrl') as HTMLInputElement).value;
                          setIsLoadingProducts(true);
                          try {
                            const res = await fetch(`/api/products?url=${encodeURIComponent(url)}`);
                            if (res.ok) {
                              const data = await res.json();
                              setProducts(data);
                            }
                          } catch (err) {
                            console.error(err);
                          } finally {
                            setIsLoadingProducts(false);
                          }
                        }}
                        className="flex-1 py-2.5 bg-purple-600 hover:bg-purple-500 text-white rounded-xl text-sm font-bold transition-colors shadow-lg shadow-purple-600/20"
                      >
                        {isLoadingProducts ? 'Scraping...' : 'Start Scraper'}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="bg-[#0a0a0a] border border-gray-800 rounded-2xl p-6">
                  <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <MessageSquare size={18} className="text-blue-500" /> Telegram Broadcast
                  </h3>
                  <div className="space-y-4">
                    <p className="text-xs text-gray-400">
                      Select products from the scraped results to broadcast them to your configured Telegram channels (including @railgun_privacy and @ghostcoinbymcafee).
                    </p>
                    <div className="space-y-3 pt-2 border-t border-gray-800">
                      <div>
                        <label className="block text-[10px] text-gray-500 uppercase font-bold mb-1">Bot Token</label>
                        <input 
                          type="password" 
                          id="botToken"
                          placeholder="123456:ABC-DEF1234ghIkl-zyx57W2v1u123ew11"
                          className="w-full bg-gray-900 border border-gray-800 rounded-lg py-2 px-3 text-xs text-white focus:outline-none focus:border-blue-600 transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-gray-500 uppercase font-bold mb-1">Channel / Chat ID</label>
                        <input 
                          type="text" 
                          id="channelId"
                          placeholder="-1001234567890"
                          className="w-full bg-gray-900 border border-gray-800 rounded-lg py-2 px-3 text-xs text-white focus:outline-none focus:border-blue-600 transition-colors"
                        />
                      </div>
                      <button 
                        onClick={async () => {
                          const token = (document.getElementById('botToken') as HTMLInputElement).value;
                          const channel = (document.getElementById('channelId') as HTMLInputElement).value;
                          if (!token && !channel) return alert('Please enter token or channel ID');
                          
                          try {
                            const res = await fetch('/api/bot/config', {
                              method: 'POST',
                              headers: { 'Content-Type': 'application/json' },
                              body: JSON.stringify({ token, channel })
                            });
                            if (res.ok) {
                              alert('Bot configuration updated successfully!');
                            }
                          } catch (e) {
                            alert('Failed to update bot configuration.');
                          }
                        }}
                        className="w-full py-2 bg-blue-600/20 text-blue-400 border border-blue-600/30 hover:bg-blue-600/30 rounded-lg text-xs font-bold transition-colors mt-2"
                      >
                        Save Configuration
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Results */}
              <div className="lg:col-span-2">
                <div className="bg-[#0a0a0a] border border-gray-800 rounded-2xl p-6 min-h-[500px]">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-bold text-white">Scraped Results</h3>
                    <span className="text-xs font-mono text-gray-500">{products.length} items found</span>
                  </div>
                  
                  {isLoadingProducts ? (
                    <div className="flex justify-center items-center h-64">
                      <div className="w-8 h-8 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
                    </div>
                  ) : products.length === 0 ? (
                    <div className="text-center py-20 text-gray-500">
                      <Box className="mx-auto mb-4 opacity-50" size={48} />
                      <p>No products scraped yet. Enter a URL to begin.</p>
                    </div>
                  ) : (
                    <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
                      {products.map((product) => (
                        <div key={product.id} className="flex gap-4 p-4 bg-gray-900/50 border border-gray-800 rounded-xl hover:border-purple-500/30 transition-colors">
                          <img src={product.image} alt={product.name} className="w-24 h-24 object-cover rounded-lg bg-black" />
                          <div className="flex-1 min-w-0">
                            <h4 className="font-bold text-white truncate mb-1">{product.name}</h4>
                            <p className="text-xs text-gray-400 line-clamp-2 mb-2">{product.description}</p>
                            <div className="flex items-center justify-between mt-auto">
                              <span className="text-sm font-mono font-bold text-purple-400">{product.price} {product.currency}</span>
                              <button 
                                onClick={async () => {
                                  try {
                                    const res = await fetch('/api/broadcast', {
                                      method: 'POST',
                                      headers: { 'Content-Type': 'application/json' },
                                      body: JSON.stringify({
                                        message: `${product.name}\nPrice: ${product.price} ${product.currency}\n\n${product.description}`
                                      })
                                    });
                                    if (res.ok) {
                                      alert('Broadcast sent to Telegram!');
                                    } else {
                                      alert('Failed to send broadcast. Check bot configuration.');
                                    }
                                  } catch (e) {
                                    alert('Error sending broadcast.');
                                  }
                                }}
                                className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-lg transition-colors"
                              >
                                <MessageSquare size={14} /> Send to Channel
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        );
      case 'Account':
        return (
          <div className="max-w-4xl mx-auto space-y-8">
            <h2 className="text-2xl font-bold text-white mb-8">Account Settings</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-[#0a0a0a] border border-gray-800 rounded-2xl p-6">
                <h3 className="text-lg font-bold text-white mb-4">Security Profile</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs text-gray-500 uppercase font-bold mb-1">PGP Public Key</label>
                    <div className="bg-gray-900 border border-gray-800 rounded-lg p-3 font-mono text-[10px] text-gray-400 break-all">
                      -----BEGIN PGP PUBLIC KEY BLOCK-----<br/>
                      mQENBF/h...<br/>
                      -----END PGP PUBLIC KEY BLOCK-----
                    </div>
                  </div>
                  <button className="w-full py-2 bg-purple-600/20 text-purple-400 border border-purple-600/30 rounded-lg text-sm font-bold">
                    Update Security Keys
                  </button>
                </div>
              </div>
              <div className="bg-[#0a0a0a] border border-gray-800 rounded-2xl p-6">
                <h3 className="text-lg font-bold text-white mb-4">Wallet Balance</h3>
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Monero (XMR)</span>
                    <span className="text-xl font-bold text-white">4.205 XMR</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Bitcoin (BTC)</span>
                    <span className="text-xl font-bold text-white">0.012 BTC</span>
                  </div>
                  <button className="w-full py-2 bg-gray-800 text-white rounded-lg text-sm font-bold">
                    Withdraw Funds
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      case 'Cart':
        return (
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="flex items-center gap-4 mb-8">
              <button onClick={() => setCurrentView('Products')} className="p-2 bg-gray-900 rounded-xl text-gray-400 hover:text-white transition-colors">
                <ArrowLeft size={20} />
              </button>
              <h2 className="text-2xl font-bold text-white">Your Shopping Cart</h2>
            </div>

            {cartItems.length === 0 ? (
              <div className="bg-[#0a0a0a] border border-gray-800 rounded-3xl p-12 text-center">
                <ShoppingBag className="mx-auto text-gray-700 mb-4" size={48} />
                <p className="text-gray-500">Your cart is currently empty.</p>
                <button 
                  onClick={() => setCurrentView('Products')}
                  className="mt-6 text-purple-400 font-bold hover:underline"
                >
                  Browse Marketplace
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-4">
                  {cartItems.map(item => (
                    <div key={item.id} className="bg-[#0a0a0a] border border-gray-800 rounded-2xl p-4 flex gap-4">
                      <img src={item.image} className="w-20 h-20 rounded-lg object-cover" alt="" />
                      <div className="flex-1">
                        <h4 className="font-bold text-white">{item.name}</h4>
                        <p className="text-xs text-gray-500">Vendor: {item.vendor}</p>
                        <div className="mt-2 flex items-center justify-between">
                          <span className="text-purple-400 font-mono font-bold">
                            {item.price} {item.currency} x {item.quantity}
                          </span>
                          <button onClick={() => removeFromCart(item.id)} className="text-gray-600 hover:text-red-500 transition-colors">
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="bg-[#0a0a0a] border border-gray-800 rounded-2xl p-6 h-fit sticky top-24">
                  <h3 className="text-lg font-bold text-white mb-6">Order Summary</h3>
                  <div className="space-y-4 mb-8">
                    {(Object.entries(cartTotal) as [string, number][]).map(([curr, total]) => total > 0 && (
                      <div key={curr} className="flex items-center justify-between">
                        <span className="text-gray-500">Total {curr}</span>
                        <span className="text-xl font-bold text-white font-mono">{total.toFixed(4)} {curr}</span>
                      </div>
                    ))}
                  </div>
                  <button className="w-full py-4 bg-purple-600 hover:bg-purple-500 text-white rounded-xl font-bold transition-colors shadow-lg shadow-purple-600/20">
                    Secure Checkout
                  </button>
                  <p className="mt-4 text-[10px] text-gray-600 text-center uppercase tracking-widest">
                    Encrypted Escrow Active
                  </p>
                </div>
              </div>
            )}
          </div>
        );
      default:
        return (
          <div className="space-y-12">
            {/* Featured Products */}
            <section>
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                  <Cpu className="text-purple-500" />
                  {activeCategory === 'All' ? 'Featured Cryptogoods' : `${activeCategory}`}
                </h2>
                <div className="text-sm text-gray-500 hover:text-purple-400 cursor-pointer transition-colors">
                  {filteredProducts.length} results found
                </div>
              </div>

              {isLoadingProducts ? (
                <div className="flex justify-center items-center py-20">
                  <div className="w-8 h-8 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
                </div>
              ) : filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {filteredProducts.map((product) => (
                    <ProductCard 
                      key={product.id} 
                      product={product} 
                      onAdd={() => addToCart(product)}
                      onVendorClick={(name) => {
                        const vendor = MOCK_VENDORS.find(v => v.name === name);
                        if (vendor) setSelectedVendor(vendor);
                      }}
                    />
                  ))}
                </div>
              ) : (
                <div className="bg-[#0a0a0a] border border-gray-800 rounded-3xl p-12 text-center">
                  <Search className="mx-auto text-gray-700 mb-4" size={48} />
                  <p className="text-gray-500">No products match your search criteria.</p>
                </div>
              )}
            </section>

            {/* Trust Info */}
            <section className="bg-gradient-to-r from-purple-900/10 to-blue-900/10 border border-gray-800 rounded-3xl p-8 text-center">
              <ShieldAlert className="mx-auto text-purple-500 mb-4" size={48} />
              <h2 className="text-2xl font-bold text-white mb-4">Zero-Knowledge Marketplace</h2>
              <p className="max-w-2xl mx-auto text-gray-400 leading-relaxed mb-6">
                Our infrastructure runs entirely on I2P nodes with multiple levels of onion encryption. 
                All payments are handled via multisig escrow. Our user-based verification system, 
                powered by Gemini analysis of community feedback, ensures you're dealing with 
                legitimate actors in the network.
              </p>
              <button className="bg-gray-800 hover:bg-gray-700 text-white font-semibold px-8 py-3 rounded-2xl transition-all">
                Read Security Protocol
              </button>
            </section>
          </div>
        );
    }
  };

  return (
    <Layout 
      activeCategory={activeCategory} 
      setActiveCategory={(cat) => {
        setActiveCategory(cat);
        setCurrentView('Products');
        setSelectedVendor(null);
      }}
      cartCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)}
      currentView={currentView}
      setCurrentView={(view) => {
        setCurrentView(view);
        setSelectedVendor(null);
      }}
      searchQuery={searchQuery}
      setSearchQuery={setSearchQuery}
      cartPreviewOpen={cartPreviewOpen}
      setCartPreviewOpen={setCartPreviewOpen}
    >
      <div className="max-w-7xl mx-auto relative">
        {renderContent()}

        <MiniCartPreview 
          isOpen={cartPreviewOpen}
          onClose={() => setCartPreviewOpen(false)}
          items={cartItems}
          total={cartTotal}
          onViewCart={() => {
            setCurrentView('Cart');
            setCartPreviewOpen(false);
          }}
        />
      </div>

      <GeminiAssistant />
    </Layout>
  );
};

const VendorProfileView = ({ vendor, products, onBack, onAddToCart }: { vendor: Vendor, products: Product[], onBack: () => void, onAddToCart: (p: Product) => void }) => {
  const vendorProducts = products.filter(p => p.vendor === vendor.name);
  const [showPgp, setShowPgp] = useState(false);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-4 mb-8">
        <button onClick={onBack} className="p-2 bg-gray-900 rounded-xl text-gray-400 hover:text-white transition-colors">
          <ArrowLeft size={20} />
        </button>
        <h2 className="text-2xl font-bold text-white">Vendor Profile</h2>
      </div>

      <div className="bg-[#0a0a0a] border border-gray-800 rounded-3xl p-8">
        <div className="flex flex-col md:flex-row gap-8 items-start">
          <img src={vendor.avatar} className="w-32 h-32 rounded-2xl object-cover border-2 border-purple-600/20" alt="" />
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <h1 className="text-3xl font-bold text-white">{vendor.name}</h1>
              <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase ${vendor.status === 'Online' ? 'bg-green-500/10 text-green-500 border border-green-500/20' : 'bg-gray-800 text-gray-500'}`}>
                {vendor.status}
              </span>
            </div>
            
            {vendor.gpgFingerprint && (
              <div className="flex items-center gap-2 mb-4 text-[10px] font-mono text-gray-500 bg-gray-900/50 w-fit px-3 py-1 rounded-lg border border-gray-800">
                <Fingerprint size={12} className="text-purple-500" />
                <span className="uppercase tracking-tighter">{vendor.gpgFingerprint}</span>
              </div>
            )}

            <p className="text-gray-400 mb-6 max-w-2xl">{vendor.description}</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-gray-900/50 p-3 rounded-xl border border-gray-800">
                <p className="text-[10px] text-gray-500 uppercase font-bold mb-1">Rating</p>
                <div className="flex items-center gap-1 text-yellow-500">
                  <Star size={14} fill="currentColor" />
                  <span className="font-bold">{vendor.rating}</span>
                </div>
              </div>
              <div className="bg-gray-900/50 p-3 rounded-xl border border-gray-800">
                <p className="text-[10px] text-gray-500 uppercase font-bold mb-1">Sales</p>
                <p className="text-white font-bold">{vendor.sales}+</p>
              </div>
              <div className="bg-gray-900/50 p-3 rounded-xl border border-gray-800">
                <p className="text-[10px] text-gray-500 uppercase font-bold mb-1">Joined</p>
                <p className="text-white font-bold">{new Date(vendor.joined).getFullYear()}</p>
              </div>
              <div className="bg-gray-900/50 p-3 rounded-xl border border-gray-800">
                <p className="text-[10px] text-gray-500 uppercase font-bold mb-1">Community Trust</p>
                <p className="text-purple-400 font-bold">98%</p>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-3 w-full md:w-auto">
            <button className="flex items-center justify-center gap-2 px-6 py-3 bg-purple-600 text-white rounded-xl font-bold hover:bg-purple-500 transition-colors">
              <Mail size={18} /> Message Vendor
            </button>
            <button 
              onClick={() => setShowPgp(!showPgp)}
              className={`flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${showPgp ? 'bg-purple-600/20 text-purple-400 border border-purple-500/30' : 'bg-gray-800 text-white hover:bg-gray-700'}`}
            >
              <Key size={18} /> {showPgp ? 'Hide PGP Key' : 'View PGP Key'}
            </button>
          </div>
        </div>

        {showPgp && (
          <div className="mt-8 animate-in slide-in-from-top-2 duration-300">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest">Vendor Public PGP Key</h4>
              <button 
                onClick={() => {
                  navigator.clipboard.writeText(vendor.pgpKey);
                  // Optional: Add toast notification here
                }}
                className="text-[10px] text-purple-400 hover:text-purple-300 font-bold uppercase"
              >
                Copy to Clipboard
              </button>
            </div>
            <pre className="bg-gray-900 border border-gray-800 rounded-2xl p-6 font-mono text-[10px] text-gray-400 overflow-x-auto whitespace-pre-wrap leading-relaxed">
              {vendor.pgpKey}
            </pre>
          </div>
        )}
      </div>

      <section>
        <h3 className="text-xl font-bold text-white mb-6">Listings by {vendor.name}</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {vendorProducts.map((product) => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onAdd={() => onAddToCart(product)}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

const StatCard = ({ icon, label, value, change }: { icon: React.ReactNode, label: string, value: string, change: string }) => (
  <div className="bg-[#0a0a0a] border border-gray-800 p-5 rounded-2xl flex flex-col justify-between">
    <div className="flex items-center justify-between mb-4">
      <div className="p-2 bg-gray-900 rounded-xl">
        {icon}
      </div>
      <span className="text-xs font-mono text-green-500">{change}</span>
    </div>
    <div>
      <p className="text-xs text-gray-500 mb-1 font-semibold uppercase">{label}</p>
      <p className="text-xl font-bold text-white">{value}</p>
    </div>
  </div>
);

// Fix: Explicitly using React.FC defines standard props including 'key', resolving the assignment error
const ProductCard: React.FC<{ product: Product; onAdd: () => void; onVendorClick?: (name: string) => void }> = ({ product, onAdd, onVendorClick }) => (
  <div className="group bg-[#0a0a0a] border border-gray-800 rounded-2xl overflow-hidden hover:border-purple-500/50 hover:shadow-[0_0_25px_rgba(168,85,247,0.15)] hover:scale-[1.02] transition-all duration-300 flex flex-col cursor-pointer">
    <div className="relative aspect-[4/3] overflow-hidden">
      <img 
        src={product.image} 
        alt={product.name}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div className="absolute top-3 left-3 flex gap-1">
        {product.tags.slice(0, 2).map(tag => (
          <span key={tag} className="bg-black/60 backdrop-blur-md text-[10px] font-bold text-white px-2 py-0.5 rounded-full uppercase">
            {tag}
          </span>
        ))}
      </div>
    </div>
    <div className="p-5 flex-1 flex flex-col">
      <div className="flex items-center justify-between mb-2">
        <button 
          onClick={() => onVendorClick?.(product.vendor)}
          className="text-xs text-gray-500 font-mono hover:text-purple-400 transition-colors"
        >
          By {product.vendor}
        </button>
        <div className="flex items-center gap-1.5">
          <div className="flex items-center gap-1 text-yellow-500">
            <Star size={12} fill="currentColor" />
            <span className="text-xs font-bold">{product.rating}</span>
          </div>
          <span className="text-[10px] text-gray-600">({product.reviewsCount})</span>
        </div>
      </div>
      
      {/* Community Trust Score */}
      <div className="mb-4 p-2 bg-purple-900/10 border border-purple-900/20 rounded-lg">
        <div className="flex items-center justify-between mb-1.5">
          <div className="flex items-center gap-1.5 text-purple-400">
            <UserPlus size={12} />
            <span className="text-[10px] font-bold uppercase tracking-wider">Community Trust Score</span>
          </div>
          <span className="text-[10px] font-mono font-bold text-purple-300">{product.communityTrustScore}%</span>
        </div>
        <div className="h-1 w-full bg-gray-800 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-purple-600 to-blue-500 transition-all duration-1000" 
            style={{ width: `${product.communityTrustScore}%` }}
          />
        </div>
      </div>

      <h3 className="font-bold text-white mb-2 line-clamp-1">{product.name}</h3>
      <p className="text-xs text-gray-400 mb-4 line-clamp-2 leading-relaxed">
        {product.description}
      </p>
      <div className="mt-auto pt-4 border-t border-gray-800 flex items-center justify-between">
        <div>
          <span className="block text-[10px] text-gray-500 font-bold uppercase">Price</span>
          <span className="text-lg font-bold text-purple-400 font-mono">
            {product.price} {product.currency}
          </span>
        </div>
        <button 
          onClick={onAdd}
          className="p-2.5 bg-gray-900 rounded-xl text-white hover:bg-purple-600 transition-colors shadow-lg"
        >
          <ShoppingBag size={18} />
        </button>
      </div>
    </div>
  </div>
);

export default App;

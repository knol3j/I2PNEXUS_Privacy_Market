
import { Product, Vendor, MarketMessage, MarketDepthData } from './types';

export const MOCK_MARKET_DEPTH: MarketDepthData = {
  buys: [
    { price: 0.145, amount: 120, total: 120, type: 'buy' },
    { price: 0.140, amount: 250, total: 370, type: 'buy' },
    { price: 0.135, amount: 400, total: 770, type: 'buy' },
    { price: 0.130, amount: 600, total: 1370, type: 'buy' },
    { price: 0.125, amount: 800, total: 2170, type: 'buy' },
    { price: 0.120, amount: 1200, total: 3370, type: 'buy' },
  ],
  sells: [
    { price: 0.155, amount: 100, total: 100, type: 'sell' },
    { price: 0.160, amount: 220, total: 320, type: 'sell' },
    { price: 0.165, amount: 350, total: 670, type: 'sell' },
    { price: 0.170, amount: 500, total: 1170, type: 'sell' },
    { price: 0.175, amount: 750, total: 1920, type: 'sell' },
    { price: 0.180, amount: 1100, total: 3020, type: 'sell' },
  ]
};

export const CATEGORIES = [
  'Privacy Gear',
  'Hardware',
  'Software',
  'Digital Goods',
  'Services',
  'Network Tools'
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Stealth Pi-Router V4',
    description: 'Pre-configured I2P outproxy with custom hardening scripts and physical killswitch.',
    price: 0.15,
    currency: 'XMR',
    category: 'Hardware',
    vendor: 'ZeroDayHard',
    rating: 4.9,
    reviewsCount: 124,
    communityTrustScore: 98,
    image: 'https://picsum.photos/seed/router/400/300',
    tags: ['i2p', 'hardware', 'security']
  },
  {
    id: '2',
    name: 'Encrypted USB Vault (2TB)',
    description: 'Self-destructing NAND flash memory with biometric and PIN authentication.',
    price: 0.08,
    currency: 'XMR',
    category: 'Privacy Gear',
    vendor: 'BitVaultSec',
    rating: 4.7,
    reviewsCount: 89,
    communityTrustScore: 92,
    image: 'https://picsum.photos/seed/usb/400/300',
    tags: ['storage', 'encryption']
  },
  {
    id: '3',
    name: 'Custom Hardened Kernel OS',
    description: 'A custom Gentoo-based distribution optimized specifically for I2P/Tor tunneling.',
    price: 0.02,
    currency: 'BTC',
    category: 'Software',
    vendor: 'KernelWizard',
    rating: 4.8,
    reviewsCount: 250,
    communityTrustScore: 95,
    image: 'https://picsum.photos/seed/software/400/300',
    tags: ['os', 'linux', 'privacy']
  },
  {
    id: '4',
    name: 'Anonymous VPN Bridge (1 Year)',
    description: 'Layer-2 obfuscated bridge access for high-latency resistant I2P browsing.',
    price: 0.005,
    currency: 'BTC',
    category: 'Services',
    vendor: 'BridgeMaster',
    rating: 4.5,
    reviewsCount: 67,
    communityTrustScore: 88,
    image: 'https://picsum.photos/seed/bridge/400/300',
    tags: ['vpn', 'bridge', 'subscription']
  },
  {
    id: '5',
    name: 'Faraday Signal Blocking Bag',
    description: 'Military-grade signal isolation for mobile devices and key fobs. Blocks all RF signals.',
    price: 0.012,
    currency: 'XMR',
    category: 'Privacy Gear',
    vendor: 'ZeroDayHard',
    rating: 4.9,
    reviewsCount: 45,
    communityTrustScore: 99,
    image: 'https://picsum.photos/seed/faraday/400/300',
    tags: ['faraday', 'rfid', 'security']
  },
  {
    id: '6',
    name: 'Encrypted Communication Guide',
    description: 'Comprehensive 500-page digital manual on operational security and encrypted protocols.',
    price: 0.001,
    currency: 'BTC',
    category: 'Digital Goods',
    vendor: 'OpSecPro',
    rating: 4.6,
    reviewsCount: 312,
    communityTrustScore: 94,
    image: 'https://picsum.photos/seed/book/400/300',
    tags: ['guide', 'opsec', 'education']
  },
  {
    id: '7',
    name: 'I2P Node Monitor Pro',
    description: 'Real-time dashboard for monitoring your I2P node health, peer connections, and bandwidth.',
    price: 0.008,
    currency: 'XMR',
    category: 'Network Tools',
    vendor: 'NetSpecter',
    rating: 4.7,
    reviewsCount: 56,
    communityTrustScore: 91,
    image: 'https://picsum.photos/seed/monitor/400/300',
    tags: ['network', 'monitoring', 'i2p']
  },
  {
    id: '8',
    name: 'Offshore Server Hosting',
    description: 'Fully anonymous VPS hosting in privacy-friendly jurisdictions. No logs, XMR only.',
    price: 0.045,
    currency: 'XMR',
    category: 'Services',
    vendor: 'HostHaven',
    rating: 4.8,
    reviewsCount: 128,
    communityTrustScore: 96,
    image: 'https://picsum.photos/seed/server/400/300',
    tags: ['hosting', 'vps', 'privacy']
  },
  {
    id: '9',
    name: 'Packet Obfuscator Toolkit',
    description: 'Advanced scripts for masking network traffic patterns to bypass deep packet inspection.',
    price: 0.015,
    currency: 'BTC',
    category: 'Network Tools',
    vendor: 'KernelWizard',
    rating: 4.9,
    reviewsCount: 84,
    communityTrustScore: 97,
    image: 'https://picsum.photos/seed/packets/400/300',
    tags: ['network', 'obfuscation', 'security']
  },
  {
    id: '10',
    name: 'Zero-Knowledge DB Schema',
    description: 'Pre-designed database schemas for building privacy-first applications with E2EE.',
    price: 0.003,
    currency: 'BTC',
    category: 'Digital Goods',
    vendor: 'DevSafe',
    rating: 4.4,
    reviewsCount: 22,
    communityTrustScore: 85,
    image: 'https://picsum.photos/seed/database/400/300',
    tags: ['dev', 'database', 'privacy']
  }
];

export const MOCK_VENDORS: Vendor[] = [
  {
    id: 'v1',
    name: 'ZeroDayHard',
    pgpKey: '-----BEGIN PGP PUBLIC KEY BLOCK-----\nVersion: GnuPG v2\n\nmQENBF/h... [TRUNCATED FOR BREVITY] ...\n-----END PGP PUBLIC KEY BLOCK-----',
    gpgFingerprint: '8F2A 9B3C 4D5E 6F7A 8B9C 0D1E 2F3A 4B5C 6D7E 8F9A',
    joined: '2021-05-12',
    rating: 4.9,
    sales: 1205,
    status: 'Online',
    description: 'Specializing in hardened hardware and physical security tools for the I2P network.',
    avatar: 'https://picsum.photos/seed/v1/100/100'
  },
  {
    id: 'v2',
    name: 'BitVaultSec',
    pgpKey: '-----BEGIN PGP PUBLIC KEY BLOCK-----\nVersion: GnuPG v2\n\nmQENBF/h... [TRUNCATED FOR BREVITY] ...\n-----END PGP PUBLIC KEY BLOCK-----',
    gpgFingerprint: '1A2B 3C4D 5E6F 7A8B 9C0D 1E2F 3A4B 5C6D 7E8F 9A0B',
    joined: '2022-01-15',
    rating: 4.7,
    sales: 842,
    status: 'Online',
    description: 'Premium encrypted storage solutions and biometric security hardware.',
    avatar: 'https://picsum.photos/seed/v2/100/100'
  },
  {
    id: 'v3',
    name: 'KernelWizard',
    pgpKey: '-----BEGIN PGP PUBLIC KEY BLOCK-----\nVersion: GnuPG v2\n\nmQENBF/h... [TRUNCATED FOR BREVITY] ...\n-----END PGP PUBLIC KEY BLOCK-----',
    gpgFingerprint: 'C1D2 E3F4 A5B6 C7D8 E9F0 1A2B 3C4D 5E6F 7A8B 9C0D',
    joined: '2020-11-30',
    rating: 4.8,
    sales: 3102,
    status: 'Online',
    description: 'Custom OS hardening and network obfuscation toolkits.',
    avatar: 'https://picsum.photos/seed/v3/100/100'
  },
  {
    id: 'v4',
    name: 'NetSpecter',
    pgpKey: '-----BEGIN PGP PUBLIC KEY BLOCK-----\nVersion: GnuPG v2\n\nmQENBF/h... [TRUNCATED FOR BREVITY] ...\n-----END PGP PUBLIC KEY BLOCK-----',
    gpgFingerprint: 'F5E4 D3C2 B1A0 9F8E 7D6C 5B4A 3F2E 1D0C 9B8A 7F6E',
    joined: '2023-03-10',
    rating: 4.7,
    sales: 450,
    status: 'Offline',
    description: 'Network monitoring and diagnostic tools for darknet nodes.',
    avatar: 'https://picsum.photos/seed/v4/100/100'
  }
];

export const MOCK_MESSAGES: MarketMessage[] = [
  {
    id: 'm1',
    sender: 'KernelWizard',
    subject: 'Order #8829 Status',
    content: 'Your order has been processed and is ready for dispatch via the secure drop point.',
    timestamp: '2h ago',
    unread: true,
    status: 'accepted'
  },
  {
    id: 'm2',
    sender: 'Nexus Support',
    subject: 'Security Update: Node 42',
    content: 'Please update your node configuration to version 2.4.1 to maintain optimal encryption levels.',
    timestamp: '5h ago',
    unread: false,
    status: 'accepted'
  },
  {
    id: 'm3',
    sender: 'ZeroDayHard',
    subject: 'New Stock Alert: Stealth Pi',
    content: 'The new batch of Stealth Pi-Router V4 is now available in the marketplace.',
    timestamp: '1d ago',
    unread: false,
    status: 'accepted'
  },
  {
    id: 'm4',
    sender: 'Unknown_User_99',
    subject: 'Inquiry about bulk discount',
    content: 'Hello, I am interested in purchasing 50 units of the Faraday Signal Blocking Bag. Do you offer bulk discounts?',
    timestamp: '2d ago',
    unread: false,
    status: 'pending'
  },
  {
    id: 'm5',
    sender: 'Shadow_Broker',
    subject: 'Partnership Proposal',
    content: 'I have a high-volume supply of custom hardened kernels. Interested in a partnership?',
    timestamp: '3d ago',
    unread: true,
    status: 'pending'
  }
];


export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: 'XMR' | 'BTC';
  category: string;
  vendor: string;
  rating: number;
  reviewsCount: number;
  communityTrustScore: number; // 0-100 (Verified by user analysis)
  image: string;
  tags: string[];
}

export interface MarketDepthEntry {
  price: number;
  amount: number;
  total: number;
  type: 'buy' | 'sell';
}

export interface MarketDepthData {
  buys: MarketDepthEntry[];
  sells: MarketDepthEntry[];
}

export interface Vendor {
  id: string;
  name: string;
  pgpKey: string;
  gpgFingerprint?: string;
  joined: string;
  rating: number;
  sales: number;
  status: 'Online' | 'Offline';
  description?: string;
  avatar?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export type MessageStatus = 'pending' | 'accepted' | 'rejected';

export interface MarketMessage {
  id: string;
  sender: string;
  subject: string;
  content: string;
  timestamp: string;
  unread: boolean;
  status: MessageStatus;
}

export interface ChatMessage {
  id: string;
  sender: string;
  content: string;
  timestamp: string;
  isAi?: boolean;
}

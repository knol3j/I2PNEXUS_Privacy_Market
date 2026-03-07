
import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Search, 
  ShoppingBag, 
  User, 
  MessageSquare, 
  Cpu, 
  Activity, 
  Settings,
  Menu,
  X
} from 'lucide-react';
import { CATEGORIES } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  activeCategory: string;
  setActiveCategory: (cat: string) => void;
  cartCount: number;
  currentView: string;
  setCurrentView: (view: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  cartPreviewOpen: boolean;
  setCartPreviewOpen: (open: boolean) => void;
}

const Layout: React.FC<LayoutProps> = ({ 
  children, 
  activeCategory, 
  setActiveCategory, 
  cartCount,
  currentView,
  setCurrentView,
  searchQuery,
  setSearchQuery,
  cartPreviewOpen,
  setCartPreviewOpen
}) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#050505] text-gray-200">
      {/* Mobile Header */}
      <header className="md:hidden flex items-center justify-between p-4 border-b border-gray-800 bg-[#0a0a0a] sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <ShieldCheck className="text-purple-500" size={24} />
          <span className="font-bold tracking-tight text-white">NEXUS</span>
        </div>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
          {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {/* Sidebar */}
      <aside className={`
        fixed md:sticky top-0 left-0 z-40 h-screen w-64 bg-[#0a0a0a] border-r border-gray-800 
        transition-transform duration-300 ease-in-out
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="p-6">
          <div className="hidden md:flex items-center gap-2 mb-10">
            <ShieldCheck className="text-purple-500" size={32} />
            <span className="font-bold text-2xl tracking-tight text-white">NEXUS</span>
          </div>

          <nav className="space-y-1">
            <p className="text-xs font-semibold text-gray-500 uppercase mb-2 px-3">Navigation</p>
            <NavItem 
              icon={<Activity size={18} />} 
              label="Market Feed" 
              active={currentView === 'Market'} 
              onClick={() => {
                setCurrentView('Market');
                setIsSidebarOpen(false);
              }}
            />
            <NavItem 
              icon={<ShoppingBag size={18} />} 
              label="Products" 
              active={currentView === 'Products'} 
              onClick={() => {
                setCurrentView('Products');
                setIsSidebarOpen(false);
              }}
            />
            <NavItem 
              icon={<MessageSquare size={18} />} 
              label="Messages" 
              active={currentView === 'Messages'} 
              onClick={() => {
                setCurrentView('Messages');
                setIsSidebarOpen(false);
              }}
            />
            <NavItem 
              icon={<Activity size={18} />} 
              label="Scraper Dashboard" 
              active={currentView === 'Scraper'} 
              onClick={() => {
                setCurrentView('Scraper');
                setIsSidebarOpen(false);
              }}
            />
            <NavItem 
              icon={<User size={18} />} 
              label="Account" 
              active={currentView === 'Account'} 
              onClick={() => {
                setCurrentView('Account');
                setIsSidebarOpen(false);
              }}
            />
            
            <p className="text-xs font-semibold text-gray-500 uppercase mt-8 mb-2 px-3">Categories</p>
            {['All', ...CATEGORIES].map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setActiveCategory(cat);
                  setIsSidebarOpen(false);
                }}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                  activeCategory === cat 
                    ? 'bg-purple-600/20 text-purple-400 border border-purple-600/30' 
                    : 'text-gray-400 hover:bg-gray-800 hover:text-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </nav>
        </div>

        <div className="absolute bottom-0 left-0 w-full p-4 border-t border-gray-800 bg-[#0a0a0a]/50">
          <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
            <span>I2P Status:</span>
            <span className="text-green-500 font-mono">ENCRYPTED</span>
          </div>
          <div className="w-full bg-gray-800 rounded-full h-1">
            <div className="bg-purple-500 h-1 rounded-full w-3/4 animate-pulse"></div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        {/* Top Navbar */}
        <header className="hidden md:flex items-center justify-between h-16 px-8 border-b border-gray-800 bg-[#0a0a0a]/50 backdrop-blur-md sticky top-0 z-30">
          <div className="flex-1 max-w-xl">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input 
                type="text" 
                placeholder="Search encrypted listings..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-gray-900/50 border border-gray-800 rounded-xl py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-purple-600 transition-colors"
              />
            </div>
          </div>
          
          <div className="flex items-center gap-4 ml-8">
            <button 
              onClick={() => setCartPreviewOpen(!cartPreviewOpen)}
              className="relative p-2 text-gray-400 hover:text-white transition-colors"
            >
              <ShoppingBag size={22} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-purple-600 text-white text-[10px] font-bold px-1.5 rounded-full ring-2 ring-[#050505]">
                  {cartCount}
                </span>
              )}
            </button>
            <button className="p-2 text-gray-400 hover:text-white transition-colors">
              <Settings size={22} />
            </button>
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600"></div>
          </div>
        </header>

        <div className="p-4 md:p-8">
          {children}
        </div>
      </main>
    </div>
  );
};

const NavItem = ({ icon, label, active = false, onClick }: { icon: React.ReactNode, label: string, active?: boolean, onClick?: () => void }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
      active ? 'bg-purple-600/20 text-purple-400 border border-purple-600/30' : 'text-gray-400 hover:bg-gray-800 hover:text-gray-200'
    }`}
  >
    {icon}
    {label}
  </button>
);

export default Layout;

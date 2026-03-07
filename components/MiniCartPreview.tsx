
import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingBag, ArrowRight } from 'lucide-react';
import { CartItem } from '../types';

interface MiniCartPreviewProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  total: Record<string, number>;
  onViewCart: () => void;
}

const MiniCartPreview: React.FC<MiniCartPreviewProps> = ({
  isOpen,
  onClose,
  items,
  total,
  onViewCart
}) => {
  // Auto-close after 5 seconds
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        onClose();
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [isOpen, items, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          className="fixed top-20 right-4 md:right-8 w-80 bg-[#0a0a0a] border border-gray-800 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-50 overflow-hidden"
        >
          <div className="p-4 border-b border-gray-800 flex items-center justify-between bg-gradient-to-r from-purple-900/10 to-transparent">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-purple-600/20 rounded-lg">
                <ShoppingBag size={14} className="text-purple-400" />
              </div>
              <h3 className="font-bold text-sm text-white">Added to Cart</h3>
            </div>
            <button 
              onClick={onClose} 
              className="p-1 text-gray-500 hover:text-white hover:bg-gray-800 rounded-md transition-colors"
            >
              <X size={16} />
            </button>
          </div>

          <div className="max-h-60 overflow-y-auto p-4 space-y-4">
            {items.length === 0 ? (
              <p className="text-xs text-gray-500 text-center py-4">Your cart is empty</p>
            ) : (
              items.slice(-3).reverse().map(item => (
                <div key={item.id} className="flex gap-3 group">
                  <div className="relative shrink-0">
                    <img src={item.image} className="w-12 h-12 rounded-lg object-cover border border-gray-800" alt="" />
                    <span className="absolute -top-1 -right-1 bg-purple-600 text-[10px] font-bold px-1 rounded-full border border-[#0a0a0a]">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-white truncate group-hover:text-purple-400 transition-colors">
                      {item.name}
                    </p>
                    <p className="text-[10px] text-gray-500 font-mono mt-0.5">
                      {item.price} {item.currency}
                    </p>
                  </div>
                </div>
              ))
            )}
            {items.length > 3 && (
              <p className="text-[10px] text-gray-500 text-center italic">
                + {items.length - 3} more items
              </p>
            )}
          </div>

          <div className="p-4 bg-gray-900/30 border-t border-gray-800">
            <div className="space-y-1.5 mb-4">
              {(Object.entries(total) as [string, number][]).map(([curr, val]) => val > 0 && (
                <div key={curr} className="flex justify-between items-center">
                  <span className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">Subtotal {curr}</span>
                  <span className="text-xs text-white font-bold font-mono">{val.toFixed(4)}</span>
                </div>
              ))}
            </div>
            <button 
              onClick={onViewCart}
              className="w-full py-2.5 bg-purple-600 text-white rounded-xl text-xs font-bold hover:bg-purple-500 transition-all flex items-center justify-center gap-2 group shadow-lg shadow-purple-600/20"
            >
              Checkout Now
              <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MiniCartPreview;

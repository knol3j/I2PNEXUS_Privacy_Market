import React from 'react';
import { MarketDepthData } from '../types';

interface MarketDepthProps {
  data: MarketDepthData;
}

const MarketDepth: React.FC<MarketDepthProps> = ({ data }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* Sells (Asks) - Top of the book */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-red-400 uppercase tracking-widest flex items-center justify-between">
          <span>Sells (Asks)</span>
          <span className="text-[10px] text-gray-500 font-mono">Price (XMR)</span>
        </h3>
        <div className="space-y-1">
          {[...data.sells].reverse().map((entry, i) => (
            <div key={`sell-${i}`} className="relative group flex items-center justify-between p-2 rounded-lg hover:bg-red-500/5 transition-colors overflow-hidden">
              <div 
                className="absolute right-0 top-0 bottom-0 bg-red-500/10 transition-all duration-500"
                style={{ width: `${(entry.amount / 1500) * 100}%` }}
              />
              <span className="relative z-10 text-red-400 font-mono font-bold">{entry.price.toFixed(3)}</span>
              <div className="relative z-10 text-right">
                <span className="text-white font-mono text-xs">{entry.amount}</span>
                <span className="text-gray-600 font-mono text-[10px] ml-2">Total: {entry.total}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Buys (Bids) - Bottom of the book */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-green-400 uppercase tracking-widest flex items-center justify-between">
          <span>Buys (Bids)</span>
          <span className="text-[10px] text-gray-500 font-mono">Price (XMR)</span>
        </h3>
        <div className="space-y-1">
          {data.buys.map((entry, i) => (
            <div key={`buy-${i}`} className="relative group flex items-center justify-between p-2 rounded-lg hover:bg-green-500/5 transition-colors overflow-hidden">
              <div 
                className="absolute left-0 top-0 bottom-0 bg-green-500/10 transition-all duration-500"
                style={{ width: `${(entry.amount / 1500) * 100}%` }}
              />
              <span className="relative z-10 text-green-400 font-mono font-bold">{entry.price.toFixed(3)}</span>
              <div className="relative z-10 text-right">
                <span className="text-white font-mono text-xs">{entry.amount}</span>
                <span className="text-gray-600 font-mono text-[10px] ml-2">Total: {entry.total}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MarketDepth;

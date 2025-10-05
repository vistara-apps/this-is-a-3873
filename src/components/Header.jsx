import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Bell, Settings } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-surface border-b border-border p-4 lg:p-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl lg:text-2xl font-semibold text-text-primary">
            X Layer DeFi Automator
          </h1>
          <p className="text-sm text-text-secondary mt-1">
            Automate your DeFi strategies for optimized yields
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <button className="p-2 hover:bg-border rounded-md transition-colors">
            <Bell className="w-5 h-5 text-text-secondary" />
          </button>
          <button className="p-2 hover:bg-border rounded-md transition-colors">
            <Settings className="w-5 h-5 text-text-secondary" />
          </button>
          <ConnectButton />
        </div>
      </div>
    </header>
  );
};

export default Header;
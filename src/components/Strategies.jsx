import React, { useState } from 'react';
import { 
  Play, 
  Pause, 
  Settings, 
  TrendingUp, 
  DollarSign,
  Clock,
  AlertCircle,
  Plus
} from 'lucide-react';

const Strategies = () => {
  const [strategies, setStrategies] = useState([
    {
      id: 1,
      name: 'Aerodrome LP Optimizer',
      type: 'LP Optimization',
      status: 'active',
      apy: 15.2,
      totalValue: 4500,
      pnl: 342.50,
      gasSpent: 0.012,
      lastRebalance: '2 hours ago',
      rebalanceCount: 8
    },
    {
      id: 2,
      name: 'Dynamic Lending Strategy',
      type: 'Lending/Borrowing',
      status: 'active',
      apy: 11.8,
      totalValue: 6200,
      pnl: 578.20,
      gasSpent: 0.008,
      lastRebalance: '6 hours ago',
      rebalanceCount: 12
    },
    {
      id: 3,
      name: 'Cross-Protocol Arbitrage',
      type: 'Arbitrage',
      status: 'paused',
      apy: 8.5,
      totalValue: 2800,
      pnl: -45.30,
      gasSpent: 0.015,
      lastRebalance: '1 day ago',
      rebalanceCount: 5
    }
  ]);

  const [showCreateModal, setShowCreateModal] = useState(false);

  const toggleStrategy = (id) => {
    setStrategies(strategies.map(strategy => 
      strategy.id === id 
        ? { ...strategy, status: strategy.status === 'active' ? 'paused' : 'active' }
        : strategy
    ));
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-green-400';
      case 'paused': return 'text-yellow-400';
      case 'error': return 'text-red-400';
      default: return 'text-text-secondary';
    }
  };

  const getStatusBg = (status) => {
    switch (status) {
      case 'active': return 'bg-green-400/10 border-green-400/20';
      case 'paused': return 'bg-yellow-400/10 border-yellow-400/20';
      case 'error': return 'bg-red-400/10 border-red-400/20';
      default: return 'bg-text-secondary/10 border-text-secondary/20';
    }
  };

  const CreateStrategyModal = () => (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-surface border border-border rounded-lg p-6 w-full max-w-md">
        <h3 className="text-lg font-semibold mb-4">Create New Strategy</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              Strategy Template
            </label>
            <select className="w-full bg-bg border border-border rounded-md px-3 py-2 text-text-primary">
              <option>Dynamic Lending Rebalancer</option>
              <option>LP Optimizer</option>
              <option>Yield Farming Automation</option>
              <option>Cross-Protocol Arbitrage</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              Initial Capital (OKB)
            </label>
            <input 
              type="number" 
              placeholder="1000"
              className="w-full bg-bg border border-border rounded-md px-3 py-2 text-text-primary"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">
              Rebalance Threshold (%)
            </label>
            <input 
              type="number" 
              placeholder="5"
              className="w-full bg-bg border border-border rounded-md px-3 py-2 text-text-primary"
            />
          </div>
        </div>
        <div className="flex gap-3 mt-6">
          <button 
            onClick={() => setShowCreateModal(false)}
            className="flex-1 bg-border hover:bg-border/80 text-text-primary px-4 py-2 rounded-md transition-colors"
          >
            Cancel
          </button>
          <button 
            onClick={() => setShowCreateModal(false)}
            className="flex-1 bg-primary hover:bg-primary/80 text-white px-4 py-2 rounded-md transition-colors"
          >
            Deploy Strategy
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold">My Strategies</h2>
          <p className="text-text-secondary">Monitor and manage your automated DeFi strategies</p>
        </div>
        <button 
          onClick={() => setShowCreateModal(true)}
          className="bg-primary hover:bg-primary/80 text-white px-4 py-2 rounded-md flex items-center gap-2 transition-colors"
        >
          <Plus className="w-4 h-4" />
          New Strategy
        </button>
      </div>

      {/* Strategy Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {strategies.map((strategy) => (
          <div key={strategy.id} className="bg-surface border border-border rounded-lg p-6">
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-semibold text-text-primary">{strategy.name}</h3>
                <p className="text-sm text-text-secondary">{strategy.type}</p>
              </div>
              <div className={`px-2 py-1 rounded-md text-xs font-medium border ${getStatusBg(strategy.status)}`}>
                <span className={getStatusColor(strategy.status)}>
                  {strategy.status.charAt(0).toUpperCase() + strategy.status.slice(1)}
                </span>
              </div>
            </div>

            {/* Metrics */}
            <div className="space-y-3 mb-4">
              <div className="flex justify-between items-center">
                <span className="text-text-secondary text-sm">APY</span>
                <span className="text-green-400 font-medium">{strategy.apy}%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-text-secondary text-sm">Total Value</span>
                <span className="text-text-primary font-medium">${strategy.totalValue.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-text-secondary text-sm">P&L</span>
                <span className={`font-medium ${strategy.pnl >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {strategy.pnl >= 0 ? '+' : ''}${strategy.pnl.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-text-secondary text-sm">Gas Spent</span>
                <span className="text-text-primary text-sm">{strategy.gasSpent} OKB</span>
              </div>
            </div>

            {/* Status Info */}
            <div className="bg-bg rounded-md p-3 mb-4">
              <div className="flex items-center gap-2 text-sm text-text-secondary">
                <Clock className="w-4 h-4" />
                <span>Last rebalance: {strategy.lastRebalance}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-text-secondary mt-1">
                <TrendingUp className="w-4 h-4" />
                <span>{strategy.rebalanceCount} rebalances executed</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              <button
                onClick={() => toggleStrategy(strategy.id)}
                className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  strategy.status === 'active'
                    ? 'bg-yellow-400/10 text-yellow-400 border border-yellow-400/20 hover:bg-yellow-400/20'
                    : 'bg-green-400/10 text-green-400 border border-green-400/20 hover:bg-green-400/20'
                }`}
              >
                {strategy.status === 'active' ? (
                  <>
                    <Pause className="w-4 h-4" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    Resume
                  </>
                )}
              </button>
              <button className="p-2 bg-border hover:bg-border/80 rounded-md transition-colors">
                <Settings className="w-4 h-4 text-text-secondary" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {strategies.length === 0 && (
        <div className="text-center py-12">
          <AlertCircle className="w-12 h-12 text-text-muted mx-auto mb-4" />
          <h3 className="text-lg font-medium text-text-primary mb-2">No strategies deployed</h3>
          <p className="text-text-secondary mb-4">Create your first automated strategy to get started</p>
          <button 
            onClick={() => setShowCreateModal(true)}
            className="bg-primary hover:bg-primary/80 text-white px-4 py-2 rounded-md transition-colors"
          >
            Create Strategy
          </button>
        </div>
      )}

      {/* Create Strategy Modal */}
      {showCreateModal && <CreateStrategyModal />}
    </div>
  );
};

export default Strategies;
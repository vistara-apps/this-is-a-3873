import React, { useState } from 'react';
import { 
  TrendingUp, 
  Filter, 
  ArrowUpDown,
  ExternalLink,
  Star
} from 'lucide-react';

const YieldAggregator = () => {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [sortBy, setSortBy] = useState('apy');

  const protocols = [
    {
      id: 1,
      name: 'Aerodrome Finance',
      type: 'DEX',
      apy: 15.2,
      tvl: 2400000,
      risk: 'medium',
      token1: 'USDC',
      token2: 'OKB',
      liquidity: 1200000,
      volume24h: 450000,
      fees24h: 1350,
      featured: true
    },
    {
      id: 2,
      name: 'SushiSwap',
      type: 'DEX',
      apy: 12.8,
      tvl: 1800000,
      risk: 'low',
      token1: 'ETH',
      token2: 'USDC',
      liquidity: 950000,
      volume24h: 320000,
      fees24h: 960,
      featured: false
    },
    {
      id: 3,
      name: 'Compound Protocol',
      type: 'Lending',
      apy: 8.9,
      tvl: 5100000,
      risk: 'low',
      token1: 'USDC',
      token2: null,
      liquidity: 3200000,
      volume24h: 180000,
      fees24h: 540,
      featured: true
    },
    {
      id: 4,
      name: 'Uniswap V3',
      type: 'DEX',
      apy: 10.5,
      tvl: 3200000,
      risk: 'medium',
      token1: 'OKB',
      token2: 'ETH',
      liquidity: 1800000,
      volume24h: 280000,
      fees24h: 840,
      featured: false
    },
    {
      id: 5,
      name: 'Aave Protocol',
      type: 'Lending',
      apy: 6.7,
      tvl: 4800000,
      risk: 'low',
      token1: 'ETH',
      token2: null,
      liquidity: 2900000,
      volume24h: 150000,
      fees24h: 450,
      featured: false
    }
  ];

  const filteredProtocols = protocols
    .filter(protocol => selectedFilter === 'all' || protocol.type.toLowerCase() === selectedFilter)
    .sort((a, b) => {
      switch (sortBy) {
        case 'apy':
          return b.apy - a.apy;
        case 'tvl':
          return b.tvl - a.tvl;
        case 'volume':
          return b.volume24h - a.volume24h;
        default:
          return 0;
      }
    });

  const getRiskColor = (risk) => {
    switch (risk) {
      case 'low': return 'text-green-400 bg-green-400/10 border-green-400/20';
      case 'medium': return 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20';
      case 'high': return 'text-red-400 bg-red-400/10 border-red-400/20';
      default: return 'text-text-secondary bg-text-secondary/10 border-text-secondary/20';
    }
  };

  const formatValue = (value) => {
    if (value >= 1000000) {
      return `$${(value / 1000000).toFixed(1)}M`;
    } else if (value >= 1000) {
      return `$${(value / 1000).toFixed(0)}K`;
    }
    return `$${value.toLocaleString()}`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-semibold">Yield Aggregator</h2>
        <p className="text-text-secondary">
          Compare and discover the best yield opportunities across X Layer protocols
        </p>
      </div>

      {/* Filters and Controls */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex flex-wrap gap-2">
          {['all', 'dex', 'lending', 'staking'].map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                selectedFilter === filter
                  ? 'bg-primary text-white'
                  : 'bg-surface border border-border text-text-secondary hover:text-text-primary'
              }`}
            >
              {filter.charAt(0).toUpperCase() + filter.slice(1)}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-text-secondary" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-surface border border-border rounded-md px-3 py-1 text-sm text-text-primary"
          >
            <option value="apy">Sort by APY</option>
            <option value="tvl">Sort by TVL</option>
            <option value="volume">Sort by Volume</option>
          </select>
        </div>
      </div>

      {/* Featured Opportunities */}
      <div className="bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-lg p-6">
        <div className="flex items-center gap-2 mb-4">
          <Star className="w-5 h-5 text-accent" />
          <h3 className="text-lg font-semibold">Featured Opportunities</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {protocols.filter(p => p.featured).map((protocol) => (
            <div key={protocol.id} className="bg-surface/50 border border-border rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-text-primary">{protocol.name}</h4>
                <span className="text-accent font-semibold">{protocol.apy}% APY</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-text-secondary">
                  {protocol.token2 ? `${protocol.token1}/${protocol.token2}` : protocol.token1}
                </span>
                <span className="text-text-secondary">TVL: {formatValue(protocol.tvl)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Protocols Table */}
      <div className="bg-surface border border-border rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-bg/50">
                <th className="text-left py-4 px-6 text-text-secondary font-medium">Protocol</th>
                <th className="text-left py-4 px-6 text-text-secondary font-medium">
                  <button 
                    onClick={() => setSortBy('apy')}
                    className="flex items-center gap-1 hover:text-text-primary"
                  >
                    APY <ArrowUpDown className="w-3 h-3" />
                  </button>
                </th>
                <th className="text-left py-4 px-6 text-text-secondary font-medium">
                  <button 
                    onClick={() => setSortBy('tvl')}
                    className="flex items-center gap-1 hover:text-text-primary"
                  >
                    TVL <ArrowUpDown className="w-3 h-3" />
                  </button>
                </th>
                <th className="text-left py-4 px-6 text-text-secondary font-medium">24h Volume</th>
                <th className="text-left py-4 px-6 text-text-secondary font-medium">Risk</th>
                <th className="text-left py-4 px-6 text-text-secondary font-medium">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredProtocols.map((protocol, index) => (
                <tr key={protocol.id} className="border-b border-border/50 hover:bg-bg/30 transition-colors">
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                        <span className="text-white text-xs font-bold">
                          {protocol.name.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <div className="font-medium text-text-primary flex items-center gap-2">
                          {protocol.name}
                          {protocol.featured && <Star className="w-3 h-3 text-accent" />}
                        </div>
                        <div className="text-sm text-text-secondary">
                          {protocol.token2 ? `${protocol.token1}/${protocol.token2}` : protocol.token1}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className="text-green-400 font-semibold">{protocol.apy}%</span>
                  </td>
                  <td className="py-4 px-6 text-text-primary">{formatValue(protocol.tvl)}</td>
                  <td className="py-4 px-6 text-text-secondary">{formatValue(protocol.volume24h)}</td>
                  <td className="py-4 px-6">
                    <span className={`px-2 py-1 rounded-md text-xs font-medium border ${getRiskColor(protocol.risk)}`}>
                      {protocol.risk.charAt(0).toUpperCase() + protocol.risk.slice(1)}
                    </span>
                  </td>
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-2">
                      <button className="bg-primary hover:bg-primary/80 text-white px-3 py-1 rounded-md text-sm transition-colors">
                        Deploy
                      </button>
                      <button className="p-1 text-text-secondary hover:text-text-primary transition-colors">
                        <ExternalLink className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-surface border border-border rounded-lg p-4">
          <div className="text-text-secondary text-sm mb-1">Total Protocols</div>
          <div className="text-2xl font-semibold text-text-primary">{protocols.length}</div>
        </div>
        <div className="bg-surface border border-border rounded-lg p-4">
          <div className="text-text-secondary text-sm mb-1">Average APY</div>
          <div className="text-2xl font-semibold text-green-400">
            {(protocols.reduce((sum, p) => sum + p.apy, 0) / protocols.length).toFixed(1)}%
          </div>
        </div>
        <div className="bg-surface border border-border rounded-lg p-4">
          <div className="text-text-secondary text-sm mb-1">Total TVL</div>
          <div className="text-2xl font-semibold text-text-primary">
            {formatValue(protocols.reduce((sum, p) => sum + p.tvl, 0))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default YieldAggregator;
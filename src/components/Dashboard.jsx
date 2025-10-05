import React from 'react';
import { 
  TrendingUp, 
  DollarSign, 
  Zap, 
  Activity,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';

const Dashboard = () => {
  // Mock data for charts
  const portfolioData = [
    { month: 'Jan', value: 10000, yield: 8.5 },
    { month: 'Feb', value: 10850, yield: 9.2 },
    { month: 'Mar', value: 11200, yield: 8.8 },
    { month: 'Apr', value: 12100, yield: 10.1 },
    { month: 'May', value: 12800, yield: 11.5 },
    { month: 'Jun', value: 13500, yield: 12.2 },
  ];

  const yieldData = [
    { protocol: 'Aerodrome', apy: 15.2, tvl: '2.4M' },
    { protocol: 'SushiSwap', apy: 12.8, tvl: '1.8M' },
    { protocol: 'Uniswap V3', apy: 10.5, tvl: '3.2M' },
    { protocol: 'Curve', apy: 8.9, tvl: '5.1M' },
  ];

  const StatCard = ({ title, value, change, icon: Icon, trend = 'up' }) => (
    <div className="bg-surface border border-border rounded-lg p-4 lg:p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="p-2 bg-primary/10 rounded-lg">
          <Icon className="w-5 h-5 text-primary" />
        </div>
        <div className={`flex items-center gap-1 text-sm ${
          trend === 'up' ? 'text-green-400' : 'text-red-400'
        }`}>
          {trend === 'up' ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
          <span>{change}</span>
        </div>
      </div>
      <h3 className="text-text-secondary text-sm font-medium mb-1">{title}</h3>
      <p className="text-2xl font-semibold text-text-primary">{value}</p>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-2">Welcome to X Layer DeFi Automator</h2>
        <p className="text-text-secondary">
          Monitor your automated strategies and explore new yield opportunities on X Layer
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        <StatCard
          title="Total Portfolio Value"
          value="$13,542"
          change="+5.7%"
          icon={DollarSign}
          trend="up"
        />
        <StatCard
          title="Active Strategies"
          value="3"
          change="+1"
          icon={Zap}
          trend="up"
        />
        <StatCard
          title="Average APY"
          value="12.2%"
          change="+2.3%"
          icon={TrendingUp}
          trend="up"
        />
        <StatCard
          title="Gas Saved (OKB)"
          value="0.045"
          change="-12%"
          icon={Activity}
          trend="down"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Portfolio Performance */}
        <div className="bg-surface border border-border rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4">Portfolio Performance</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={portfolioData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(240, 10%, 12%)" />
                <XAxis dataKey="month" stroke="hsl(0, 0%, 45%)" />
                <YAxis stroke="hsl(0, 0%, 45%)" />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="hsl(262, 83%, 58%)"
                  fill="hsl(262, 83%, 58%)"
                  fillOpacity={0.1}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Yield Trends */}
        <div className="bg-surface border border-border rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4">Yield Trends</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={portfolioData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(240, 10%, 12%)" />
                <XAxis dataKey="month" stroke="hsl(0, 0%, 45%)" />
                <YAxis stroke="hsl(0, 0%, 45%)" />
                <Line
                  type="monotone"
                  dataKey="yield"
                  stroke="hsl(24, 95%, 53%)"
                  strokeWidth={2}
                  dot={{ fill: 'hsl(24, 95%, 53%)', strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Top Protocols */}
      <div className="bg-surface border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold mb-4">Top Yield Opportunities</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 text-text-secondary font-medium">Protocol</th>
                <th className="text-left py-3 text-text-secondary font-medium">APY</th>
                <th className="text-left py-3 text-text-secondary font-medium">TVL</th>
                <th className="text-left py-3 text-text-secondary font-medium">Action</th>
              </tr>
            </thead>
            <tbody>
              {yieldData.map((protocol, index) => (
                <tr key={index} className="border-b border-border/50">
                  <td className="py-3 font-medium text-text-primary">{protocol.protocol}</td>
                  <td className="py-3 text-green-400 font-medium">{protocol.apy}%</td>
                  <td className="py-3 text-text-secondary">{protocol.tvl}</td>
                  <td className="py-3">
                    <button className="bg-primary hover:bg-primary/80 text-white px-3 py-1 rounded-md text-sm transition-colors">
                      Deploy
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
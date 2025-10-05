import React, { useState } from 'react';
import { 
  Play, 
  BarChart3, 
  Calendar, 
  DollarSign,
  TrendingUp,
  AlertTriangle
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip
} from 'recharts';

const Backtesting = () => {
  const [backtestParams, setBacktestParams] = useState({
    strategy: 'dynamic-lending',
    capital: 10000,
    timeframe: '6m',
    rebalanceThreshold: 5,
    gasPrice: 0.1
  });

  const [backtestResults, setBacktestResults] = useState(null);
  const [isRunning, setIsRunning] = useState(false);

  // Mock backtest data
  const mockResults = {
    finalValue: 12750,
    totalReturn: 27.5,
    apy: 15.2,
    maxDrawdown: -8.3,
    sharpeRatio: 1.42,
    totalGasCost: 0.045,
    rebalanceCount: 24,
    performance: [
      { date: '2024-01', value: 10000, benchmark: 10000 },
      { date: '2024-02', value: 10350, benchmark: 10150 },
      { date: '2024-03', value: 10100, benchmark: 10080 },
      { date: '2024-04', value: 11200, benchmark: 10420 },
      { date: '2024-05', value: 12100, benchmark: 10850 },
      { date: '2024-06', value: 12750, benchmark: 11200 },
    ]
  };

  const runBacktest = async () => {
    setIsRunning(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 3000));
    setBacktestResults(mockResults);
    setIsRunning(false);
  };

  const MetricCard = ({ title, value, subtitle, icon: Icon, positive = true }) => (
    <div className="bg-surface border border-border rounded-lg p-4">
      <div className="flex items-center gap-3 mb-2">
        <div className="p-2 bg-primary/10 rounded-lg">
          <Icon className="w-4 h-4 text-primary" />
        </div>
        <span className="text-text-secondary text-sm">{title}</span>
      </div>
      <div className="space-y-1">
        <p className={`text-xl font-semibold ${positive ? 'text-green-400' : 'text-red-400'}`}>
          {value}
        </p>
        {subtitle && <p className="text-text-muted text-xs">{subtitle}</p>}
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-semibold">Strategy Backtesting</h2>
        <p className="text-text-secondary">
          Test your strategies against historical X Layer data
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Parameters Panel */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-surface border border-border rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-4">Backtest Parameters</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Strategy Template
                </label>
                <select 
                  value={backtestParams.strategy}
                  onChange={(e) => setBacktestParams({...backtestParams, strategy: e.target.value})}
                  className="w-full bg-bg border border-border rounded-md px-3 py-2 text-text-primary"
                >
                  <option value="dynamic-lending">Dynamic Lending Rebalancer</option>
                  <option value="lp-optimizer">LP Optimizer</option>
                  <option value="yield-farming">Yield Farming Automation</option>
                  <option value="arbitrage">Cross-Protocol Arbitrage</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Initial Capital (OKB)
                </label>
                <input 
                  type="number"
                  value={backtestParams.capital}
                  onChange={(e) => setBacktestParams({...backtestParams, capital: Number(e.target.value)})}
                  className="w-full bg-bg border border-border rounded-md px-3 py-2 text-text-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Timeframe
                </label>
                <select 
                  value={backtestParams.timeframe}
                  onChange={(e) => setBacktestParams({...backtestParams, timeframe: e.target.value})}
                  className="w-full bg-bg border border-border rounded-md px-3 py-2 text-text-primary"
                >
                  <option value="1m">1 Month</option>
                  <option value="3m">3 Months</option>
                  <option value="6m">6 Months</option>
                  <option value="1y">1 Year</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Rebalance Threshold (%)
                </label>
                <input 
                  type="number"
                  value={backtestParams.rebalanceThreshold}
                  onChange={(e) => setBacktestParams({...backtestParams, rebalanceThreshold: Number(e.target.value)})}
                  className="w-full bg-bg border border-border rounded-md px-3 py-2 text-text-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Gas Price (Gwei)
                </label>
                <input 
                  type="number"
                  step="0.01"
                  value={backtestParams.gasPrice}
                  onChange={(e) => setBacktestParams({...backtestParams, gasPrice: Number(e.target.value)})}
                  className="w-full bg-bg border border-border rounded-md px-3 py-2 text-text-primary"
                />
              </div>
            </div>

            <button
              onClick={runBacktest}
              disabled={isRunning}
              className="w-full mt-6 bg-primary hover:bg-primary/80 disabled:bg-primary/50 text-white px-4 py-3 rounded-md flex items-center justify-center gap-2 transition-colors"
            >
              {isRunning ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                  Running Backtest...
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" />
                  Run Backtest
                </>
              )}
            </button>
          </div>
        </div>

        {/* Results Panel */}
        <div className="lg:col-span-2 space-y-6">
          {backtestResults ? (
            <>
              {/* Performance Metrics */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <MetricCard
                  title="Total Return"
                  value={`${backtestResults.totalReturn}%`}
                  subtitle="vs 12% benchmark"
                  icon={TrendingUp}
                  positive={backtestResults.totalReturn > 0}
                />
                <MetricCard
                  title="Annual APY"
                  value={`${backtestResults.apy}%`}
                  icon={BarChart3}
                />
                <MetricCard
                  title="Max Drawdown"
                  value={`${backtestResults.maxDrawdown}%`}
                  icon={AlertTriangle}
                  positive={false}
                />
                <MetricCard
                  title="Gas Cost"
                  value={`${backtestResults.totalGasCost} OKB`}
                  subtitle={`${backtestResults.rebalanceCount} rebalances`}
                  icon={DollarSign}
                />
              </div>

              {/* Performance Chart */}
              <div className="bg-surface border border-border rounded-lg p-6">
                <h3 className="text-lg font-semibold mb-4">Performance vs Benchmark</h3>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={backtestResults.performance}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(240, 10%, 12%)" />
                      <XAxis dataKey="date" stroke="hsl(0, 0%, 45%)" />
                      <YAxis stroke="hsl(0, 0%, 45%)" />
                      <Tooltip 
                        contentStyle={{
                          backgroundColor: 'hsl(240, 10%, 8%)',
                          border: '1px solid hsl(240, 10%, 12%)',
                          borderRadius: '8px'
                        }}
                      />
                      <Line
                        type="monotone"
                        dataKey="value"
                        stroke="hsl(262, 83%, 58%)"
                        strokeWidth={2}
                        name="Strategy"
                      />
                      <Line
                        type="monotone"
                        dataKey="benchmark"
                        stroke="hsl(0, 0%, 45%)"
                        strokeWidth={2}
                        strokeDasharray="5 5"
                        name="Benchmark"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Strategy Analysis */}
              <div className="bg-surface border border-border rounded-lg p-6">
                <h3 className="text-lg font-semibold mb-4">Strategy Analysis</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Final Portfolio Value:</span>
                    <span className="text-text-primary font-medium">${backtestResults.finalValue.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Sharpe Ratio:</span>
                    <span className="text-text-primary font-medium">{backtestResults.sharpeRatio}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Average Gas per Rebalance:</span>
                    <span className="text-text-primary font-medium">
                      {(backtestResults.totalGasCost / backtestResults.rebalanceCount).toFixed(4)} OKB
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Total Transactions:</span>
                    <span className="text-text-primary font-medium">{backtestResults.rebalanceCount}</span>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="bg-surface border border-border rounded-lg p-12 text-center">
              <Calendar className="w-12 h-12 text-text-muted mx-auto mb-4" />
              <h3 className="text-lg font-medium text-text-primary mb-2">No Backtest Results</h3>
              <p className="text-text-secondary">
                Configure your parameters and run a backtest to see strategy performance
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Backtesting;
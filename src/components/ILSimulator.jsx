import React, { useState } from 'react';
import { 
  Calculator, 
  TrendingDown, 
  AlertTriangle,
  Info,
  Play
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  Area,
  AreaChart
} from 'recharts';

const ILSimulator = () => {
  const [simulationParams, setSimulationParams] = useState({
    token1: 'OKB',
    token2: 'ETH',
    initialPrice1: 45,
    initialPrice2: 2400,
    liquidityAmount: 10000,
    priceChange1: 20,
    priceChange2: -10,
    timeframe: 30
  });

  const [simulationResults, setSimulationResults] = useState(null);
  const [isRunning, setIsRunning] = useState(false);

  // Calculate IL simulation
  const calculateIL = () => {
    const { initialPrice1, initialPrice2, priceChange1, priceChange2, liquidityAmount } = simulationParams;
    
    const finalPrice1 = initialPrice1 * (1 + priceChange1 / 100);
    const finalPrice2 = initialPrice2 * (1 + priceChange2 / 100);
    
    const priceRatio = (finalPrice1 / initialPrice1) / (finalPrice2 / initialPrice2);
    const sqrt = Math.sqrt(priceRatio);
    
    const il = (2 * sqrt) / (1 + priceRatio) - 1;
    const ilPercent = il * 100;
    
    const holdValue = liquidityAmount * (1 + (priceChange1 + priceChange2) / 200);
    const lpValue = liquidityAmount * (1 + il);
    const ilDollar = holdValue - lpValue;
    
    return {
      ilPercent: ilPercent,
      ilDollar: ilDollar,
      holdValue: holdValue,
      lpValue: lpValue,
      finalPrice1: finalPrice1,
      finalPrice2: finalPrice2
    };
  };

  const runSimulation = async () => {
    setIsRunning(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const results = calculateIL();
    
    // Generate simulation data over time
    const simulationData = [];
    for (let i = 0; i <= simulationParams.timeframe; i++) {
      const progress = i / simulationParams.timeframe;
      const currentChange1 = simulationParams.priceChange1 * progress;
      const currentChange2 = simulationParams.priceChange2 * progress;
      
      const currentPrice1 = simulationParams.initialPrice1 * (1 + currentChange1 / 100);
      const currentPrice2 = simulationParams.initialPrice2 * (1 + currentChange2 / 100);
      
      const currentRatio = (currentPrice1 / simulationParams.initialPrice1) / (currentPrice2 / simulationParams.initialPrice2);
      const currentSqrt = Math.sqrt(currentRatio);
      const currentIL = ((2 * currentSqrt) / (1 + currentRatio) - 1) * 100;
      
      const currentHoldValue = simulationParams.liquidityAmount * (1 + (currentChange1 + currentChange2) / 200);
      const currentLPValue = simulationParams.liquidityAmount * (1 + (currentIL / 100));
      
      simulationData.push({
        day: i,
        il: currentIL,
        holdValue: currentHoldValue,
        lpValue: currentLPValue,
        price1: currentPrice1,
        price2: currentPrice2
      });
    }
    
    setSimulationResults({
      ...results,
      data: simulationData
    });
    setIsRunning(false);
  };

  const getRiskLevel = (il) => {
    if (Math.abs(il) < 2) return { level: 'Low', color: 'text-green-400' };
    if (Math.abs(il) < 5) return { level: 'Medium', color: 'text-yellow-400' };
    return { level: 'High', color: 'text-red-400' };
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-semibold">Impermanent Loss Simulator</h2>
        <p className="text-text-secondary">
          Simulate and understand impermanent loss for your liquidity positions
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Parameters Panel */}
        <div className="lg:col-span-1">
          <div className="bg-surface border border-border rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-4">Simulation Parameters</h3>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">
                    Token 1
                  </label>
                  <select 
                    value={simulationParams.token1}
                    onChange={(e) => setSimulationParams({...simulationParams, token1: e.target.value})}
                    className="w-full bg-bg border border-border rounded-md px-3 py-2 text-text-primary"
                  >
                    <option value="OKB">OKB</option>
                    <option value="ETH">ETH</option>
                    <option value="USDC">USDC</option>
                    <option value="BTC">BTC</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">
                    Token 2
                  </label>
                  <select 
                    value={simulationParams.token2}
                    onChange={(e) => setSimulationParams({...simulationParams, token2: e.target.value})}
                    className="w-full bg-bg border border-border rounded-md px-3 py-2 text-text-primary"
                  >
                    <option value="ETH">ETH</option>
                    <option value="USDC">USDC</option>
                    <option value="OKB">OKB</option>
                    <option value="BTC">BTC</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">
                    Initial {simulationParams.token1} Price ($)
                  </label>
                  <input 
                    type="number"
                    value={simulationParams.initialPrice1}
                    onChange={(e) => setSimulationParams({...simulationParams, initialPrice1: Number(e.target.value)})}
                    className="w-full bg-bg border border-border rounded-md px-3 py-2 text-text-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">
                    Initial {simulationParams.token2} Price ($)
                  </label>
                  <input 
                    type="number"
                    value={simulationParams.initialPrice2}
                    onChange={(e) => setSimulationParams({...simulationParams, initialPrice2: Number(e.target.value)})}
                    className="w-full bg-bg border border-border rounded-md px-3 py-2 text-text-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Liquidity Amount ($)
                </label>
                <input 
                  type="number"
                  value={simulationParams.liquidityAmount}
                  onChange={(e) => setSimulationParams({...simulationParams, liquidityAmount: Number(e.target.value)})}
                  className="w-full bg-bg border border-border rounded-md px-3 py-2 text-text-primary"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">
                    {simulationParams.token1} Price Change (%)
                  </label>
                  <input 
                    type="number"
                    value={simulationParams.priceChange1}
                    onChange={(e) => setSimulationParams({...simulationParams, priceChange1: Number(e.target.value)})}
                    className="w-full bg-bg border border-border rounded-md px-3 py-2 text-text-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">
                    {simulationParams.token2} Price Change (%)
                  </label>
                  <input 
                    type="number"
                    value={simulationParams.priceChange2}
                    onChange={(e) => setSimulationParams({...simulationParams, priceChange2: Number(e.target.value)})}
                    className="w-full bg-bg border border-border rounded-md px-3 py-2 text-text-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">
                  Simulation Period (days)
                </label>
                <input 
                  type="number"
                  value={simulationParams.timeframe}
                  onChange={(e) => setSimulationParams({...simulationParams, timeframe: Number(e.target.value)})}
                  className="w-full bg-bg border border-border rounded-md px-3 py-2 text-text-primary"
                />
              </div>
            </div>

            <button
              onClick={runSimulation}
              disabled={isRunning}
              className="w-full mt-6 bg-primary hover:bg-primary/80 disabled:bg-primary/50 text-white px-4 py-3 rounded-md flex items-center justify-center gap-2 transition-colors"
            >
              {isRunning ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                  Running Simulation...
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" />
                  Run Simulation
                </>
              )}
            </button>
          </div>

          {/* IL Info */}
          <div className="bg-surface border border-border rounded-lg p-6 mt-6">
            <div className="flex items-center gap-2 mb-3">
              <Info className="w-5 h-5 text-primary" />
              <h4 className="font-medium">About Impermanent Loss</h4>
            </div>
            <p className="text-text-secondary text-sm leading-relaxed">
              Impermanent loss occurs when token prices in your liquidity pool change compared to when you deposited them. 
              The loss is "impermanent" because it only becomes permanent when you withdraw your liquidity.
            </p>
          </div>
        </div>

        {/* Results Panel */}
        <div className="lg:col-span-2 space-y-6">
          {simulationResults ? (
            <>
              {/* Key Metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-surface border border-border rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <TrendingDown className="w-4 h-4 text-red-400" />
                    <span className="text-text-secondary text-sm">Impermanent Loss</span>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xl font-semibold text-red-400">
                      {simulationResults.ilPercent.toFixed(2)}%
                    </p>
                    <p className="text-text-muted text-xs">
                      ${Math.abs(simulationResults.ilDollar).toFixed(2)}
                    </p>
                  </div>
                </div>

                <div className="bg-surface border border-border rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Calculator className="w-4 h-4 text-primary" />
                    <span className="text-text-secondary text-sm">LP Value</span>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xl font-semibold text-text-primary">
                      ${simulationResults.lpValue.toFixed(2)}
                    </p>
                    <p className="text-text-muted text-xs">
                      vs ${simulationResults.holdValue.toFixed(2)} holding
                    </p>
                  </div>
                </div>

                <div className="bg-surface border border-border rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle className="w-4 h-4 text-yellow-400" />
                    <span className="text-text-secondary text-sm">Risk Level</span>
                  </div>
                  <div className="space-y-1">
                    <p className={`text-xl font-semibold ${getRiskLevel(simulationResults.ilPercent).color}`}>
                      {getRiskLevel(simulationResults.ilPercent).level}
                    </p>
                    <p className="text-text-muted text-xs">
                      Based on IL magnitude
                    </p>
                  </div>
                </div>
              </div>

              {/* IL Chart */}
              <div className="bg-surface border border-border rounded-lg p-6">
                <h3 className="text-lg font-semibold mb-4">Impermanent Loss Over Time</h3>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={simulationResults.data}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(240, 10%, 12%)" />
                      <XAxis dataKey="day" stroke="hsl(0, 0%, 45%)" />
                      <YAxis stroke="hsl(0, 0%, 45%)" />
                      <Tooltip 
                        contentStyle={{
                          backgroundColor: 'hsl(240, 10%, 8%)',
                          border: '1px solid hsl(240, 10%, 12%)',
                          borderRadius: '8px'
                        }}
                        formatter={(value, name) => [
                          `${value.toFixed(2)}${name === 'il' ? '%' : ''}`,
                          name === 'il' ? 'Impermanent Loss' : 'Value'
                        ]}
                      />
                      <Line
                        type="monotone"
                        dataKey="il"
                        stroke="hsl(24, 95%, 53%)"
                        strokeWidth={2}
                        dot={{ fill: 'hsl(24, 95%, 53%)', strokeWidth: 2 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Value Comparison */}
              <div className="bg-surface border border-border rounded-lg p-6">
                <h3 className="text-lg font-semibold mb-4">Value Comparison: LP vs Hold</h3>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={simulationResults.data}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(240, 10%, 12%)" />
                      <XAxis dataKey="day" stroke="hsl(0, 0%, 45%)" />
                      <YAxis stroke="hsl(0, 0%, 45%)" />
                      <Tooltip 
                        contentStyle={{
                          backgroundColor: 'hsl(240, 10%, 8%)',
                          border: '1px solid hsl(240, 10%, 12%)',
                          borderRadius: '8px'
                        }}
                        formatter={(value) => [`$${value.toFixed(2)}`, '']}
                      />
                      <Area
                        type="monotone"
                        dataKey="holdValue"
                        stackId="1"
                        stroke="hsl(262, 83%, 58%)"
                        fill="hsl(262, 83%, 58%)"
                        fillOpacity={0.1}
                        name="Hold Value"
                      />
                      <Area
                        type="monotone"
                        dataKey="lpValue"
                        stackId="2"
                        stroke="hsl(24, 95%, 53%)"
                        fill="hsl(24, 95%, 53%)"
                        fillOpacity={0.1}
                        name="LP Value"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Summary */}
              <div className="bg-surface border border-border rounded-lg p-6">
                <h3 className="text-lg font-semibold mb-4">Simulation Summary</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Final {simulationParams.token1} Price:</span>
                    <span className="text-text-primary font-medium">${simulationResults.finalPrice1.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Final {simulationParams.token2} Price:</span>
                    <span className="text-text-primary font-medium">${simulationResults.finalPrice2.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Price Ratio Change:</span>
                    <span className="text-text-primary font-medium">
                      {(((simulationResults.finalPrice1 / simulationParams.initialPrice1) / (simulationResults.finalPrice2 / simulationParams.initialPrice2) - 1) * 100).toFixed(2)}%
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Opportunity Cost:</span>
                    <span className="text-red-400 font-medium">${simulationResults.ilDollar.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="bg-surface border border-border rounded-lg p-12 text-center">
              <Calculator className="w-12 h-12 text-text-muted mx-auto mb-4" />
              <h3 className="text-lg font-medium text-text-primary mb-2">No Simulation Results</h3>
              <p className="text-text-secondary">
                Configure your parameters and run a simulation to see impermanent loss analysis
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ILSimulator;
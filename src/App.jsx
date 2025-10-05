import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Strategies from './components/Strategies';
import Backtesting from './components/Backtesting';
import YieldAggregator from './components/YieldAggregator';
import ILSimulator from './components/ILSimulator';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'strategies':
        return <Strategies />;
      case 'backtesting':
        return <Backtesting />;
      case 'yield':
        return <YieldAggregator />;
      case 'il-simulator':
        return <ILSimulator />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-bg text-text-primary">
      <div className="flex flex-col lg:flex-row">
        {/* Sidebar */}
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        
        {/* Main Content */}
        <div className="flex-1 lg:ml-64">
          <Header />
          <main className="p-4 lg:p-6">
            {renderContent()}
          </main>
        </div>
      </div>
    </div>
  );
}

export default App;
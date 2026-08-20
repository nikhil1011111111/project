import React from 'react';
import {
  TrendingUp,
  RefreshCw,
  SlidersHorizontal,
  Database,
  Radio,
  Globe,
  DollarSign
} from 'lucide-react';
import { useData } from '../context/DataContext';
import { DateRangePicker } from './DateRangePicker';

export const Header = () => {
  const {
    data,
    selectedRegion,
    setSelectedRegion,
    currency,
    setCurrency,
    setIsSyncOpen,
    isLiveStreaming,
    setIsLiveStreaming,
    addToast
  } = useData();

  const handleManualRefresh = () => {
    addToast('Refreshing analytics dataset...', 'info');
  };

  return (
    <header className="dashboard-header glass-panel">
      <div className="header-brand">
        <div className="brand-icon-wrapper">
          <TrendingUp className="brand-icon" size={24} />
        </div>
        <div>
          <div className="brand-title-row">
            <h1 className="brand-title">ApexAnalytics</h1>
            <span className="badge badge-blue">Sales Intelligence v2.4</span>
            <div className="live-status-pill">
              <span className="live-indicator"></span>
              <span className="text-xs text-emerald-400 font-medium">LIVE</span>
            </div>
          </div>
          <p className="brand-subtitle">
            Real-time Enterprise Revenue, Customer Acquisition & Regional Metrics
          </p>
        </div>
      </div>

      <div className="header-controls">
        {/* Region Filter */}
        <div className="control-group">
          <Globe size={14} className="control-icon" />
          <select
            value={selectedRegion}
            onChange={(e) => setSelectedRegion(e.target.value)}
            className="select-input"
          >
            <option value="All">All Regions</option>
            <option value="North America">North America</option>
            <option value="Europe & UK">Europe & UK</option>
            <option value="Asia-Pacific">Asia-Pacific</option>
            <option value="Latin America">Latin America</option>
            <option value="Middle East & Africa">Middle East & Africa</option>
          </select>
        </div>

        {/* Currency Switcher */}
        <div className="control-group">
          <DollarSign size={14} className="control-icon" />
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="select-input mono-num font-semibold"
          >
            <option value="USD">USD ($)</option>
            <option value="EUR">EUR (€)</option>
            <option value="GBP">GBP (£)</option>
            <option value="INR">INR (₹)</option>
          </select>
        </div>

        {/* Calendar Date Picker */}
        <DateRangePicker />

        {/* Live Stream Simulation Toggle */}
        <button
          onClick={() => {
            setIsLiveStreaming(!isLiveStreaming);
            addToast(
              !isLiveStreaming ? 'Live transaction stream active' : 'Live stream paused',
              !isLiveStreaming ? 'success' : 'warning'
            );
          }}
          className={`btn-secondary stream-toggle ${isLiveStreaming ? 'active-stream' : ''}`}
          title="Simulate Real-time Incoming Orders"
        >
          <Radio size={16} className={isLiveStreaming ? 'text-emerald-400 animate-pulse' : ''} />
          <span className="text-xs">{isLiveStreaming ? 'Streaming...' : 'Simulate Stream'}</span>
        </button>

        {/* Sync Data Button */}
        <button
          onClick={() => setIsSyncOpen(true)}
          className="btn-primary"
        >
          <Database size={16} />
          <span>Sync Data</span>
        </button>
      </div>
    </header>
  );
};

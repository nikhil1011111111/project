import React from 'react';
import { DataProvider, useData } from './context/DataContext';
import { Header } from './components/Header';
import { KpiMetrics } from './components/KpiMetrics';
import { RevenueChart } from './components/RevenueChart';
import { CustomerAcquisitionChart } from './components/CustomerAcquisitionChart';
import { RegionalPerformance } from './components/RegionalPerformance';
import { ProductPerformance } from './components/ProductPerformance';
import { FloatingOverlays } from './components/FloatingOverlays';
import { DataSyncModal } from './components/DataSyncModal';
import { ToastAlerts } from './components/ToastAlerts';

const DashboardContent = () => {
  const { loading, error } = useData();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen text-slate-300">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-sky-400 border-t-transparent rounded-full animate-spin"></div>
          <span className="font-mono text-sm">Initializing Enterprise Sales Intelligence...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen text-rose-400">
        <div className="glass-panel p-6 max-w-md text-center">
          <h3 className="text-lg font-bold mb-2">Failed to load dataset</h3>
          <p className="text-xs text-slate-400 mb-4">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-layout">
      {/* Header Navigation Bar */}
      <Header />

      {/* Main Body Layout */}
      <main className="dashboard-main">
        <div className="main-content-area">
          {/* Top KPI Metrics Cards */}
          <KpiMetrics />

          {/* Primary Charts Row 1 */}
          <div className="charts-grid-row-1">
            <RevenueChart />
            <CustomerAcquisitionChart />
          </div>

          {/* Primary Charts Row 2 */}
          <div className="charts-grid-row-2">
            <RegionalPerformance />
            <ProductPerformance />
          </div>
        </div>

        {/* Floating Right Side Overlays (Top Leaders, Top Regions, Live Stream) */}
        <FloatingOverlays />
      </main>

      {/* Data Sync Modal */}
      <DataSyncModal />

      {/* Real-time Toast Notifications */}
      <ToastAlerts />
    </div>
  );
};

export function App() {
  return (
    <DataProvider>
      <DashboardContent />
    </DataProvider>
  );
}

export default App;

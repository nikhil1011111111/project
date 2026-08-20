import React, { useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { Users, Filter, Compass } from 'lucide-react';
import { useData } from '../context/DataContext';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export const CustomerAcquisitionChart = () => {
  const { data, formatCurrency } = useData();
  const [viewMode, setViewMode] = useState('monthly'); // 'monthly' or 'channels'

  if (!data || !data.customerAcquisition) return null;
  const { monthlyBreakdown, channels } = data.customerAcquisition;

  // Bar chart for monthly new vs returning
  const barChartData = {
    labels: monthlyBreakdown.map((m) => m.month),
    datasets: [
      {
        label: 'New Customers',
        data: monthlyBreakdown.map((m) => m.newCustomers),
        backgroundColor: '#38bdf8',
        borderRadius: 6
      },
      {
        label: 'Returning Customers',
        data: monthlyBreakdown.map((m) => m.returningCustomers),
        backgroundColor: '#334155',
        borderRadius: 6
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        align: 'end',
        labels: {
          color: '#cbd5e1',
          font: { family: 'Inter', size: 12 },
          usePointStyle: true,
          pointStyle: 'circle'
        }
      },
      tooltip: {
        backgroundColor: '#0f172a',
        borderColor: '#334155',
        borderWidth: 1,
        titleColor: '#f8fafc',
        bodyColor: '#38bdf8',
        padding: 10
      }
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: '#64748b', font: { family: 'JetBrains Mono', size: 11 } }
      },
      y: {
        grid: { color: 'rgba(255, 255, 255, 0.05)' },
        ticks: { color: '#64748b', font: { family: 'JetBrains Mono', size: 11 } }
      }
    }
  };

  return (
    <div className="chart-card glass-panel">
      <div className="chart-header">
        <div className="chart-title-box">
          <Users size={18} className="text-accent-cyan" />
          <div>
            <h3 className="chart-title">Customer Acquisition & Retention</h3>
            <p className="chart-subtitle">New vs. Returning cohorts & organic channel efficiency</p>
          </div>
        </div>

        <div className="segmented-control">
          <button
            onClick={() => setViewMode('monthly')}
            className={`segmented-btn ${viewMode === 'monthly' ? 'active' : ''}`}
          >
            Monthly Growth
          </button>
          <button
            onClick={() => setViewMode('channels')}
            className={`segmented-btn ${viewMode === 'channels' ? 'active' : ''}`}
          >
            Channel CAC
          </button>
        </div>
      </div>

      <div className="chart-body" style={{ height: '300px' }}>
        {viewMode === 'monthly' ? (
          <Bar data={barChartData} options={options} />
        ) : (
          <div className="channels-grid">
            {channels.map((ch) => (
              <div key={ch.name} className="channel-card glass-panel">
                <div className="channel-top">
                  <span className="channel-name">{ch.name}</span>
                  <span className="badge badge-blue">{ch.share}% Market Share</span>
                </div>
                <div className="channel-metrics">
                  <div>
                    <span className="text-muted text-xs block">Acquired Users</span>
                    <span className="mono-num text-base font-semibold text-slate-100">
                      {ch.customers.toLocaleString()}
                    </span>
                  </div>
                  <div>
                    <span className="text-muted text-xs block">Avg CAC</span>
                    <span className="mono-num text-base font-semibold text-accent-blue">
                      {formatCurrency(ch.cac)}
                    </span>
                  </div>
                </div>
                {/* Progress share bar */}
                <div className="progress-bar-bg">
                  <div
                    className="progress-bar-fill"
                    style={{ width: `${ch.share}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

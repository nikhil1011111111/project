import React, { useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { Maximize2, Download, BarChart2, Layers } from 'lucide-react';
import { useData } from '../context/DataContext';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export const RevenueChart = () => {
  const { data, currency, formatCurrency, addToast } = useData();
  const [resolution, setResolution] = useState('Daily'); // Daily, Weekly, Monthly
  const [metricMode, setMetricMode] = useState('both'); // 'both', 'gross', 'net'

  if (!data || !data.revenueTrends) return null;

  const labels = data.revenueTrends.map((item) => item.date);
  const grossValues = data.revenueTrends.map((item) => item.gross);
  const netValues = data.revenueTrends.map((item) => item.net);

  const chartData = {
    labels,
    datasets: [
      (metricMode === 'both' || metricMode === 'gross') && {
        label: 'Gross Revenue',
        data: grossValues,
        borderColor: '#38bdf8',
        backgroundColor: (context) => {
          const ctx = context.chart.ctx;
          const gradient = ctx.createLinearGradient(0, 0, 0, 300);
          gradient.addColorStop(0, 'rgba(56, 189, 248, 0.35)');
          gradient.addColorStop(1, 'rgba(56, 189, 248, 0.0)');
          return gradient;
        },
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#38bdf8',
        pointBorderColor: '#0f172a',
        pointRadius: 4,
        pointHoverRadius: 7
      },
      (metricMode === 'both' || metricMode === 'net') && {
        label: 'Net Profit',
        data: netValues,
        borderColor: '#6366f1',
        backgroundColor: (context) => {
          const ctx = context.chart.ctx;
          const gradient = ctx.createLinearGradient(0, 0, 0, 300);
          gradient.addColorStop(0, 'rgba(99, 102, 241, 0.35)');
          gradient.addColorStop(1, 'rgba(99, 102, 241, 0.0)');
          return gradient;
        },
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#6366f1',
        pointBorderColor: '#0f172a',
        pointRadius: 4,
        pointHoverRadius: 7
      }
    ].filter(Boolean)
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
          font: { family: 'Inter', size: 12, weight: '500' },
          usePointStyle: true,
          pointStyle: 'circle'
        }
      },
      tooltip: {
        backgroundColor: '#0f172a',
        titleColor: '#f8fafc',
        bodyColor: '#38bdf8',
        borderColor: '#334155',
        borderWidth: 1,
        padding: 12,
        boxPadding: 6,
        usePointStyle: true,
        callbacks: {
          label: (context) => `${context.dataset.label}: ${formatCurrency(context.raw)}`
        }
      }
    },
    scales: {
      x: {
        grid: { color: 'rgba(255, 255, 255, 0.05)' },
        ticks: { color: '#64748b', font: { family: 'JetBrains Mono', size: 11 } }
      },
      y: {
        grid: { color: 'rgba(255, 255, 255, 0.05)' },
        ticks: {
          color: '#64748b',
          font: { family: 'JetBrains Mono', size: 11 },
          callback: (value) => formatCurrency(value)
        }
      }
    }
  };

  return (
    <div className="chart-card glass-panel">
      <div className="chart-header">
        <div className="chart-title-box">
          <BarChart2 size={18} className="text-accent-blue" />
          <div>
            <h3 className="chart-title">Revenue & Net Profit Velocity</h3>
            <p className="chart-subtitle">Gross performance & margin trajectory over time</p>
          </div>
        </div>

        <div className="chart-actions">
          {/* Metric Mode Filter */}
          <div className="segmented-control">
            <button
              onClick={() => setMetricMode('both')}
              className={`segmented-btn ${metricMode === 'both' ? 'active' : ''}`}
            >
              Both
            </button>
            <button
              onClick={() => setMetricMode('gross')}
              className={`segmented-btn ${metricMode === 'gross' ? 'active' : ''}`}
            >
              Gross
            </button>
            <button
              onClick={() => setMetricMode('net')}
              className={`segmented-btn ${metricMode === 'net' ? 'active' : ''}`}
            >
              Net
            </button>
          </div>

          {/* Granularity Toggles */}
          <div className="segmented-control">
            {['Daily', 'Weekly', 'Monthly'].map((res) => (
              <button
                key={res}
                onClick={() => {
                  setResolution(res);
                  addToast(`Revenue resolution changed to ${res}`, 'info');
                }}
                className={`segmented-btn ${resolution === res ? 'active' : ''}`}
              >
                {res}
              </button>
            ))}
          </div>

          <button
            onClick={() => addToast('Exporting chart image...', 'success')}
            className="icon-btn-secondary"
            title="Download Graph Image"
          >
            <Download size={15} />
          </button>
        </div>
      </div>

      <div className="chart-body" style={{ height: '320px', position: 'relative' }}>
        <Line data={chartData} options={options} />
      </div>
    </div>
  );
};

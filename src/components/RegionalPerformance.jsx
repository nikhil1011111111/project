import React from 'react';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
import { Globe, MapPin, TrendingUp, Target } from 'lucide-react';
import { useData } from '../context/DataContext';

ChartJS.register(ArcElement, Tooltip, Legend);

export const RegionalPerformance = () => {
  const { data, formatCurrency, selectedRegion, setSelectedRegion } = useData();

  if (!data || !data.regionalPerformance) return null;
  const regions = data.regionalPerformance;

  const chartData = {
    labels: regions.map((r) => r.region),
    datasets: [
      {
        data: regions.map((r) => r.revenue),
        backgroundColor: [
          '#38bdf8', // North America
          '#6366f1', // Europe & UK
          '#06b6d4', // Asia Pacific
          '#f59e0b', // LATAM
          '#10b981'  // MEA
        ],
        borderColor: '#0f172a',
        borderWidth: 3,
        hoverOffset: 8
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '70%',
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: '#cbd5e1',
          font: { family: 'Inter', size: 11 },
          usePointStyle: true,
          padding: 14
        }
      },
      tooltip: {
        backgroundColor: '#0f172a',
        borderColor: '#334155',
        borderWidth: 1,
        titleColor: '#f8fafc',
        bodyColor: '#38bdf8',
        padding: 10,
        callbacks: {
          label: (context) => `Revenue: ${formatCurrency(context.raw)} (${regions[context.dataIndex].share}%)`
        }
      }
    }
  };

  return (
    <div className="chart-card glass-panel">
      <div className="chart-header">
        <div className="chart-title-box">
          <Globe size={18} className="text-accent-indigo" />
          <div>
            <h3 className="chart-title">Regional Performance Breakdown</h3>
            <p className="chart-subtitle">Revenue share & quota attainment by territory</p>
          </div>
        </div>
      </div>

      <div className="regional-content-grid">
        <div className="doughnut-container" style={{ height: '260px', position: 'relative' }}>
          <Doughnut data={chartData} options={options} />
          <div className="doughnut-center-info">
            <span className="text-muted text-xs block">Global Share</span>
            <span className="mono-num text-sm font-bold text-accent-blue">100%</span>
          </div>
        </div>

        <div className="regional-list">
          {regions.map((reg) => {
            const quotaPercent = Math.min(100, Math.round((reg.revenue / reg.target) * 100));
            const isSelected = selectedRegion === reg.region;

            return (
              <div
                key={reg.region}
                onClick={() => setSelectedRegion(isSelected ? 'All' : reg.region)}
                className={`regional-item-card ${isSelected ? 'active-region' : ''}`}
              >
                <div className="region-info-row">
                  <div className="region-name-box">
                    <span className="region-flag">{reg.flag}</span>
                    <span className="region-name">{reg.region}</span>
                  </div>
                  <div className="region-val-box text-right">
                    <span className="mono-num font-semibold text-slate-100 block">
                      {formatCurrency(reg.revenue)}
                    </span>
                    <span className="text-xs text-emerald-400 font-medium">
                      +{reg.growth}% YoY
                    </span>
                  </div>
                </div>

                <div className="target-progress-box">
                  <div className="flex justify-between text-xs text-slate-400 mb-1">
                    <span>Target Attainment</span>
                    <span className="mono-num text-accent-blue">{quotaPercent}%</span>
                  </div>
                  <div className="progress-bar-bg">
                    <div
                      className="progress-bar-fill"
                      style={{
                        width: `${quotaPercent}%`,
                        backgroundColor: quotaPercent >= 100 ? '#10b981' : '#38bdf8'
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

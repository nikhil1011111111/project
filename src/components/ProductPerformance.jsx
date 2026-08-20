import React from 'react';
import { Package, Award, ArrowUpRight, Percent } from 'lucide-react';
import { useData } from '../context/DataContext';

export const ProductPerformance = () => {
  const { data, formatCurrency } = useData();

  if (!data || !data.products) return null;
  const { products } = data;

  return (
    <div className="chart-card glass-panel">
      <div className="chart-header">
        <div className="chart-title-box">
          <Package size={18} className="text-accent-blue" />
          <div>
            <h3 className="chart-title">Product & Category Performance Matrix</h3>
            <p className="chart-subtitle">Units sold, revenue generation, and gross margin profit %</p>
          </div>
        </div>
      </div>

      <div className="table-responsive">
        <table className="analytical-table">
          <thead>
            <tr>
              <th>Product / Offering</th>
              <th>Category</th>
              <th>Units Sold</th>
              <th>Gross Revenue</th>
              <th>Gross Margin</th>
              <th>Profit Health</th>
            </tr>
          </thead>
          <tbody>
            {products.map((prod) => (
              <tr key={prod.id} className="table-row-hover">
                <td>
                  <div className="font-semibold text-slate-100">{prod.name}</div>
                  <span className="mono-num text-xs text-slate-500">{prod.id}</span>
                </td>
                <td>
                  <span className="badge badge-blue">{prod.category}</span>
                </td>
                <td className="mono-num text-slate-300 font-medium">
                  {prod.unitsSold.toLocaleString()}
                </td>
                <td className="mono-num font-bold text-accent-blue">
                  {formatCurrency(prod.revenue)}
                </td>
                <td className="mono-num font-semibold text-slate-200">
                  {prod.margin}%
                </td>
                <td>
                  <div className="margin-health-bar flex items-center gap-2">
                    <div className="progress-bar-bg flex-1" style={{ width: '80px' }}>
                      <div
                        className="progress-bar-fill"
                        style={{
                          width: `${prod.margin}%`,
                          backgroundColor: prod.margin > 80 ? '#10b981' : prod.margin > 60 ? '#38bdf8' : '#f59e0b'
                        }}
                      ></div>
                    </div>
                    <span className="text-xs text-slate-400 font-mono">{prod.margin > 80 ? 'High' : 'Normal'}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

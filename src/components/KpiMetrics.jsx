import React from 'react';
import {
  DollarSign,
  TrendingUp,
  Users,
  ShoppingBag,
  Target,
  ArrowUpRight,
  ArrowDownRight,
  Zap,
  Activity
} from 'lucide-react';
import { useData } from '../context/DataContext';

export const KpiMetrics = () => {
  const { data, formatCurrency } = useData();

  if (!data) return null;
  const { summary } = data;

  const kpis = [
    {
      id: 'revenue',
      title: 'Total Gross Revenue',
      value: formatCurrency(summary.totalRevenue),
      change: `+${summary.revenueGrowth}%`,
      isPositive: summary.revenueGrowth >= 0,
      subtext: 'vs. previous period',
      icon: DollarSign,
      color: 'blue'
    },
    {
      id: 'profit',
      title: 'Net Profit / Margin',
      value: formatCurrency(summary.netProfit),
      change: `${summary.profitMargin}% margin`,
      isPositive: true,
      subtext: 'Operating Income',
      icon: TrendingUp,
      color: 'indigo'
    },
    {
      id: 'cac-ltv',
      title: 'CAC vs. LTV Ratio',
      value: `${formatCurrency(summary.ltv)} / ${formatCurrency(summary.cac)}`,
      change: `${(summary.ltv / summary.cac).toFixed(1)}x LTV:CAC`,
      isPositive: true,
      subtext: 'Healthy Growth Benchmark >3.0x',
      icon: Target,
      color: 'cyan'
    },
    {
      id: 'orders',
      title: 'Total Orders / AOV',
      value: `${summary.totalOrders.toLocaleString()} deals`,
      change: `AOV: ${formatCurrency(summary.avgOrderValue)}`,
      isPositive: true,
      subtext: `+${summary.ordersGrowth}% Volume`,
      icon: ShoppingBag,
      color: 'emerald'
    },
    {
      id: 'users',
      title: 'Active Users & Conv. Rate',
      value: `${summary.activeUsers.toLocaleString()} active`,
      change: `${summary.conversionRate}% Conv Rate`,
      isPositive: true,
      subtext: `+${summary.usersGrowth}% Growth`,
      icon: Users,
      color: 'amber'
    }
  ];

  return (
    <div className="kpi-grid">
      {kpis.map((kpi) => {
        const Icon = kpi.icon;
        return (
          <div key={kpi.id} className="kpi-card glass-panel glass-panel-interactive">
            <div className="kpi-top">
              <div className={`kpi-icon-box icon-${kpi.color}`}>
                <Icon size={20} />
              </div>
              <div className={`kpi-badge ${kpi.isPositive ? 'badge-success' : 'badge-warning'}`}>
                {kpi.isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                <span>{kpi.change}</span>
              </div>
            </div>
            <div className="kpi-main">
              <span className="kpi-title">{kpi.title}</span>
              <h2 className="kpi-value mono-num">{kpi.value}</h2>
            </div>
            <div className="kpi-footer">
              <Activity size={12} className="text-slate-500" />
              <span className="kpi-subtext">{kpi.subtext}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

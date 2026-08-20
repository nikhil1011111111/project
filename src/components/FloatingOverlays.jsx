import React, { useState } from 'react';
import {
  Trophy,
  Users,
  Globe,
  Award,
  Zap,
  ChevronRight,
  ChevronDown,
  CheckCircle2,
  Minimize2,
  Maximize2,
  Clock
} from 'lucide-react';
import { useData } from '../context/DataContext';

export const FloatingOverlays = () => {
  const { data, formatCurrency } = useData();
  const [isUsersCollapsed, setIsUsersCollapsed] = useState(false);
  const [isRegionsCollapsed, setIsRegionsCollapsed] = useState(false);
  const [isOrdersCollapsed, setIsOrdersCollapsed] = useState(false);

  if (!data) return null;
  const { topUsers, regionalPerformance, recentOrders } = data;

  return (
    <div className="floating-panels-container">
      {/* Panel 1: Top Users / Key Sales Representatives */}
      <div className={`floating-panel glass-panel ${isUsersCollapsed ? 'collapsed' : ''}`}>
        <div className="panel-header">
          <div className="panel-title-box">
            <Trophy size={16} className="text-amber-400" />
            <h4 className="panel-title">Top Sales Leaders</h4>
          </div>
          <button
            onClick={() => setIsUsersCollapsed(!isUsersCollapsed)}
            className="icon-btn-ghost"
          >
            {isUsersCollapsed ? <Maximize2 size={14} /> : <Minimize2 size={14} />}
          </button>
        </div>

        {!isUsersCollapsed && (
          <div className="panel-body">
            <div className="users-list">
              {topUsers.map((user, rank) => (
                <div key={user.id} className="user-item">
                  <div className="rank-badge mono-num">#{rank + 1}</div>
                  <div className="avatar-wrapper">
                    <img src={user.avatar} alt={user.name} className="user-avatar" />
                    <span className={`status-dot ${user.status}`}></span>
                  </div>
                  <div className="user-details">
                    <div className="flex justify-between items-center">
                      <span className="user-name">{user.name}</span>
                      <span className="mono-num text-xs font-bold text-accent-blue">
                        {formatCurrency(user.revenue)}
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-xs text-slate-400 mt-0.5">
                      <span>{user.role}</span>
                      <span className="mono-num text-emerald-400">{user.completion}% Quota</span>
                    </div>

                    {/* Quota bar */}
                    <div className="progress-bar-bg mt-1">
                      <div
                        className="progress-bar-fill"
                        style={{
                          width: `${Math.min(100, user.completion)}%`,
                          backgroundColor: user.completion >= 100 ? '#10b981' : '#38bdf8'
                        }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Panel 2: Top Regions Leaderboard */}
      <div className={`floating-panel glass-panel ${isRegionsCollapsed ? 'collapsed' : ''}`}>
        <div className="panel-header">
          <div className="panel-title-box">
            <Globe size={16} className="text-accent-blue" />
            <h4 className="panel-title">Top Regional Markets</h4>
          </div>
          <button
            onClick={() => setIsRegionsCollapsed(!isRegionsCollapsed)}
            className="icon-btn-ghost"
          >
            {isRegionsCollapsed ? <Maximize2 size={14} /> : <Minimize2 size={14} />}
          </button>
        </div>

        {!isRegionsCollapsed && (
          <div className="panel-body">
            <div className="regions-floating-list">
              {regionalPerformance.map((reg, idx) => (
                <div key={reg.code} className="floating-region-row">
                  <div className="flex items-center gap-2">
                    <span className="text-base">{reg.flag}</span>
                    <div>
                      <span className="text-xs font-semibold text-slate-200 block">{reg.region}</span>
                      <span className="text-[10px] text-slate-400">{reg.reps} Account Execs</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="mono-num text-xs font-bold text-slate-100 block">
                      {formatCurrency(reg.revenue)}
                    </span>
                    <span className="mono-num text-[10px] text-emerald-400">+{reg.growth}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Panel 3: Live Transactions Stream Feed */}
      <div className={`floating-panel glass-panel ${isOrdersCollapsed ? 'collapsed' : ''}`}>
        <div className="panel-header">
          <div className="panel-title-box">
            <Zap size={16} className="text-emerald-400" />
            <h4 className="panel-title">Live Transactions Feed</h4>
          </div>
          <button
            onClick={() => setIsOrdersCollapsed(!isOrdersCollapsed)}
            className="icon-btn-ghost"
          >
            {isOrdersCollapsed ? <Maximize2 size={14} /> : <Minimize2 size={14} />}
          </button>
        </div>

        {!isOrdersCollapsed && (
          <div className="panel-body">
            <div className="recent-orders-list">
              {recentOrders.slice(0, 5).map((ord) => (
                <div key={ord.id} className="order-item-row">
                  <div className="order-icon-box">
                    <CheckCircle2 size={14} className="text-emerald-400" />
                  </div>
                  <div className="order-info">
                    <div className="flex justify-between text-xs">
                      <span className="font-medium text-slate-200">{ord.customer}</span>
                      <span className="mono-num font-bold text-accent-blue">
                        {formatCurrency(ord.amount)}
                      </span>
                    </div>
                    <div className="flex justify-between text-[11px] text-slate-400 mt-0.5">
                      <span>{ord.region}</span>
                      <span className="mono-num flex items-center gap-1">
                        <Clock size={10} /> {ord.date.split(' ')[1] || ord.date}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

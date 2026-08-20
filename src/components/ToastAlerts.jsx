import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { useData } from '../context/DataContext';

export const ToastAlerts = () => {
  const { toasts } = useData();

  if (!toasts || toasts.length === 0) return null;

  return (
    <div className="toast-container">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast-item toast-${toast.type} glass-panel`}>
          {toast.type === 'success' && <CheckCircle2 size={16} className="text-emerald-400" />}
          {toast.type === 'danger' && <AlertCircle size={16} className="text-rose-400" />}
          {toast.type === 'warning' && <AlertCircle size={16} className="text-amber-400" />}
          {toast.type === 'blue' && <Info size={16} className="text-accent-blue" />}
          {toast.type === 'info' && <Info size={16} className="text-accent-blue" />}
          <span className="toast-message">{toast.message}</span>
        </div>
      ))}
    </div>
  );
};

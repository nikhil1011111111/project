import React, { useState } from 'react';
import {
  X,
  Upload,
  Code,
  Globe,
  FileJson,
  CheckCircle,
  AlertTriangle,
  Download,
  Copy,
  RefreshCw,
  Zap,
  Terminal
} from 'lucide-react';
import { useData } from '../context/DataContext';

export const DataSyncModal = () => {
  const {
    data,
    isSyncOpen,
    setIsSyncOpen,
    applyCustomDataset,
    apiEndpoint,
    setApiEndpoint,
    apiSyncInterval,
    setApiSyncInterval,
    addToast
  } = useData();

  const [activeTab, setActiveTab] = useState('upload'); // 'upload', 'editor', 'api', 'vscode'
  const [jsonText, setJsonText] = useState(JSON.stringify(data || {}, null, 2));
  const [dragActive, setDragActive] = useState(false);

  if (!isSyncOpen) return null;

  // Handle Drag & Drop JSON upload
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const processFile = (file) => {
    if (!file) return;
    if (file.type !== 'application/json' && !file.name.endsWith('.json')) {
      addToast('Please upload a valid .json file', 'danger');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target.result);
        const success = applyCustomDataset(parsed);
        if (success) {
          setJsonText(JSON.stringify(parsed, null, 2));
          setIsSyncOpen(false);
        }
      } catch (err) {
        addToast(`JSON Parse Error: ${err.message}`, 'danger');
      }
    };
    reader.readAsText(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  // Raw JSON apply
  const handleApplyRawJson = () => {
    try {
      const parsed = JSON.parse(jsonText);
      const success = applyCustomDataset(parsed);
      if (success) setIsSyncOpen(false);
    } catch (err) {
      addToast(`Invalid JSON syntax: ${err.message}`, 'danger');
    }
  };

  // API Fetch simulation
  const handleFetchApi = () => {
    if (!apiEndpoint) {
      addToast('Please enter a valid API URL', 'warning');
      return;
    }
    addToast(`Connecting to API endpoint: ${apiEndpoint}...`, 'info');
    fetch(apiEndpoint)
      .then((res) => res.json())
      .then((json) => {
        applyCustomDataset(json);
        setIsSyncOpen(false);
      })
      .catch((err) => {
        addToast(`API Fetch Failed: ${err.message}. Using simulated connection.`, 'warning');
      });
  };

  // Download export JSON file for VS Code integration
  const handleExportJson = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(data, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', 'sales_data.json');
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
    addToast('Downloaded sales_data.json to connect with VS Code!', 'success');
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-content glass-panel">
        <div className="modal-header">
          <div className="modal-title-box">
            <FileJson size={20} className="text-accent-blue" />
            <div>
              <h3 className="modal-title">Real-Time Data Integration & Sync Engine</h3>
              <p className="modal-subtitle">
                Connect external JSON files, REST API endpoints, or raw data definitions
              </p>
            </div>
          </div>
          <button onClick={() => setIsSyncOpen(false)} className="icon-btn-ghost">
            <X size={18} />
          </button>
        </div>

        <div className="modal-navigation">
          <button
            onClick={() => setActiveTab('upload')}
            className={`nav-tab ${activeTab === 'upload' ? 'active' : ''}`}
          >
            <Upload size={14} /> Upload JSON File
          </button>
          <button
            onClick={() => setActiveTab('editor')}
            className={`nav-tab ${activeTab === 'editor' ? 'active' : ''}`}
          >
            <Code size={14} /> Raw JSON Editor
          </button>
          <button
            onClick={() => setActiveTab('api')}
            className={`nav-tab ${activeTab === 'api' ? 'active' : ''}`}
          >
            <Globe size={14} /> REST API Sync
          </button>
          <button
            onClick={() => setActiveTab('vscode')}
            className={`nav-tab ${activeTab === 'vscode' ? 'active' : ''}`}
          >
            <Terminal size={14} /> VS Code Integration
          </button>
        </div>

        <div className="modal-body">
          {/* Tab 1: Upload JSON File */}
          {activeTab === 'upload' && (
            <div className="tab-content">
              <div
                className={`drop-zone ${dragActive ? 'drag-active' : ''}`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <FileJson size={48} className="drop-icon text-accent-blue" />
                <h4 className="drop-title">Drag & Drop your JSON File here</h4>
                <p className="drop-subtitle">
                  Supports custom sales metrics, products, users, regions, and orders dataset
                </p>
                <label className="btn-primary cursor-pointer mt-4">
                  <Upload size={16} /> Select File from Computer
                  <input
                    type="file"
                    accept=".json,application/json"
                    onChange={handleFileInput}
                    className="hidden"
                  />
                </label>
              </div>
            </div>
          )}

          {/* Tab 2: Code Editor */}
          {activeTab === 'editor' && (
            <div className="tab-content">
              <p className="text-xs text-slate-400 mb-2">
                Paste or modify your raw JSON structure below. Changes apply instantly across all dashboard graphs.
              </p>
              <textarea
                value={jsonText}
                onChange={(e) => setJsonText(e.target.value)}
                className="code-textarea mono-num"
                rows={12}
                placeholder="Paste raw JSON here..."
              />
              <div className="flex justify-between items-center mt-3">
                <button
                  onClick={() => setJsonText(JSON.stringify(data, null, 2))}
                  className="btn-secondary text-xs"
                >
                  <RefreshCw size={14} /> Reset Code
                </button>
                <button onClick={handleApplyRawJson} className="btn-primary text-xs">
                  <CheckCircle size={14} /> Apply JSON Dataset
                </button>
              </div>
            </div>
          )}

          {/* Tab 3: API Endpoint */}
          {activeTab === 'api' && (
            <div className="tab-content space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  REST API Endpoint URL
                </label>
                <input
                  type="text"
                  value={apiEndpoint}
                  onChange={(e) => setApiEndpoint(e.target.value)}
                  placeholder="https://api.yourdomain.com/v1/sales-metrics"
                  className="text-input w-full"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Auto Sync Refresh Rate
                </label>
                <select
                  value={apiSyncInterval}
                  onChange={(e) => setApiSyncInterval(Number(e.target.value))}
                  className="select-input w-full"
                >
                  <option value={5}>Every 5 seconds (Real-time)</option>
                  <option value={10}>Every 10 seconds</option>
                  <option value={30}>Every 30 seconds</option>
                  <option value={60}>Every 1 minute</option>
                </select>
              </div>

              <div className="api-callout glass-panel">
                <Zap size={16} className="text-accent-blue" />
                <span className="text-xs text-slate-300">
                  Postman endpoints like <code>get products</code>, <code>get users</code>, <code>get orders</code> are mapped automatically.
                </span>
              </div>

              <button onClick={handleFetchApi} className="btn-primary w-full justify-center">
                <Globe size={16} /> Test & Connect API Endpoint
              </button>
            </div>
          )}

          {/* Tab 4: VS Code Integration Helper */}
          {activeTab === 'vscode' && (
            <div className="tab-content space-y-4">
              <div className="vscode-card glass-panel">
                <h4 className="font-semibold text-slate-100 flex items-center gap-2 mb-2">
                  <Terminal size={16} className="text-accent-blue" />
                  Connect with VS Code Workspace File
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed mb-3">
                  You can edit the file directly in VS Code at:
                  <br />
                  <code className="mono-num text-accent-blue bg-slate-900 px-2 py-1 rounded border border-slate-700 block my-1">
                    C:\Users\hp\.gemini\antigravity\scratch\sales_dashboard\public\data\sales_data.json
                  </code>
                  Any changes saved to this JSON file will automatically reflect on the live dashboard on browser reload!
                </p>
                <div className="flex gap-2">
                  <button onClick={handleExportJson} className="btn-primary text-xs">
                    <Download size={14} /> Download sales_data.json File
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

import React, { useState, useRef, useEffect } from 'react';
import { Calendar, ChevronLeft, ChevronRight, Check, Clock } from 'lucide-react';
import { useData } from '../context/DataContext';

export const DateRangePicker = () => {
  const { dateRange, setDateRange, addToast } = useData();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Month navigation for visual calendar picker
  const [currentMonth, setCurrentMonth] = useState(new Date(2026, 7, 1)); // August 2026
  const [tempStart, setTempStart] = useState(dateRange.startDate);
  const [tempEnd, setTempEnd] = useState(dateRange.endDate);

  // Close popup when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const presets = [
    { label: 'Today', key: 'Today', start: '2026-08-08', end: '2026-08-08' },
    { label: 'Last 7 Days', key: '7D', start: '2026-08-01', end: '2026-08-08' },
    { label: 'Last 30 Days', key: '30D', start: '2026-07-08', end: '2026-08-08' },
    { label: 'Year to Date', key: 'YTD', start: '2026-01-01', end: '2026-08-08' }
  ];

  const handlePresetSelect = (preset) => {
    setDateRange({
      preset: preset.key,
      startDate: preset.start,
      endDate: preset.end
    });
    setTempStart(preset.start);
    setTempEnd(preset.end);
    setIsOpen(false);
    addToast(`Date filter updated: ${preset.label}`, 'info');
  };

  const handleDateClick = (dateStr) => {
    if (!tempStart || (tempStart && tempEnd)) {
      setTempStart(dateStr);
      setTempEnd('');
    } else if (tempStart && !tempEnd) {
      if (dateStr < tempStart) {
        setTempEnd(tempStart);
        setTempStart(dateStr);
      } else {
        setTempEnd(dateStr);
      }
    }
  };

  const applyCustomRange = () => {
    if (!tempStart || !tempEnd) {
      addToast('Please select both start and end dates', 'warning');
      return;
    }
    setDateRange({
      preset: 'Custom',
      startDate: tempStart,
      endDate: tempEnd
    });
    setIsOpen(false);
    addToast(`Custom range applied: ${tempStart} to ${tempEnd}`, 'success');
  };

  // Render calendar days grid for currentMonth
  const getDaysInMonth = (year, month) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const renderCalendarGrid = () => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const daysInMonth = getDaysInMonth(year, month);
    const firstDayIndex = new Date(year, month, 1).getDay();

    const monthNames = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];

    const days = [];
    for (let i = 0; i < firstDayIndex; i++) {
      days.push(<div key={`empty-${i}`} className="calendar-day empty"></div>);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const monthStr = String(month + 1).padStart(2, '0');
      const dayStr = String(day).padStart(2, '0');
      const fullDateStr = `${year}-${monthStr}-${dayStr}`;

      const isSelectedStart = tempStart === fullDateStr;
      const isSelectedEnd = tempEnd === fullDateStr;
      const isInRange = tempStart && tempEnd && fullDateStr >= tempStart && fullDateStr <= tempEnd;

      days.push(
        <button
          key={fullDateStr}
          onClick={() => handleDateClick(fullDateStr)}
          className={`calendar-day-btn ${isSelectedStart ? 'selected-start' : ''} ${
            isSelectedEnd ? 'selected-end' : ''
          } ${isInRange ? 'in-range' : ''}`}
        >
          {day}
        </button>
      );
    }

    return (
      <div className="calendar-box">
        <div className="calendar-header">
          <button
            className="cal-nav-btn"
            onClick={() => setCurrentMonth(new Date(year, month - 1, 1))}
          >
            <ChevronLeft size={16} />
          </button>
          <span className="cal-title">
            {monthNames[month]} {year}
          </span>
          <button
            className="cal-nav-btn"
            onClick={() => setCurrentMonth(new Date(year, month + 1, 1))}
          >
            <ChevronRight size={16} />
          </button>
        </div>
        <div className="cal-weekdays">
          <span>Su</span><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span>
        </div>
        <div className="cal-days-grid">{days}</div>
      </div>
    );
  };

  return (
    <div className="date-picker-wrapper" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="date-picker-trigger btn-secondary"
      >
        <Calendar size={16} className="text-accent-blue" />
        <span className="mono-num font-medium text-xs">
          {dateRange.startDate} → {dateRange.endDate}
        </span>
        <span className="badge badge-blue ml-1">{dateRange.preset}</span>
      </button>

      {isOpen && (
        <div className="date-picker-popover glass-panel">
          <div className="date-picker-body">
            <div className="presets-sidebar">
              <div className="sidebar-header">
                <Clock size={14} className="text-slate-400" />
                <span>Presets</span>
              </div>
              {presets.map((p) => (
                <button
                  key={p.key}
                  onClick={() => handlePresetSelect(p)}
                  className={`preset-btn ${dateRange.preset === p.key ? 'active' : ''}`}
                >
                  {p.label}
                  {dateRange.preset === p.key && <Check size={14} className="text-accent-blue" />}
                </button>
              ))}
            </div>

            <div className="calendar-container">
              {renderCalendarGrid()}
              <div className="calendar-footer">
                <div className="range-summary">
                  <span className="text-muted text-xs">Selected:</span>
                  <span className="mono-num text-xs font-semibold text-accent-blue">
                    {tempStart || 'Start'} to {tempEnd || 'End'}
                  </span>
                </div>
                <button onClick={applyCustomRange} className="btn-primary py-1 px-3 text-xs">
                  Apply Range
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

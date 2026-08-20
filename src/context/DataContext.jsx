import React, { createContext, useContext, useState, useEffect } from 'react';

const DataContext = createContext(null);

const DEFAULT_DATA = {
  system: { version: "2.4.0", lastSync: "2026-08-08T00:45:00Z", status: "Healthy", activeCurrency: "USD" },
  summary: {
    totalRevenue: 1428500, revenueGrowth: 18.4, netProfit: 485200, profitMargin: 33.9,
    totalOrders: 14250, ordersGrowth: 12.1, avgOrderValue: 100.25, activeUsers: 8940,
    usersGrowth: 24.6, cac: 42.50, ltv: 380.00, conversionRate: 4.15
  },
  revenueTrends: [
    { date: "2026-07-01", gross: 38400, net: 13400, orders: 380 },
    { date: "2026-07-05", gross: 42100, net: 14800, orders: 415 },
    { date: "2026-07-10", gross: 39500, net: 13900, orders: 390 },
    { date: "2026-07-15", gross: 46800, net: 16200, orders: 460 },
    { date: "2026-07-20", gross: 51200, net: 18100, orders: 510 },
    { date: "2026-07-25", gross: 48900, net: 17200, orders: 485 },
    { date: "2026-07-30", gross: 54300, net: 19400, orders: 540 },
    { date: "2026-08-01", gross: 58100, net: 20800, orders: 575 },
    { date: "2026-08-04", gross: 62400, net: 22100, orders: 620 },
    { date: "2026-08-07", gross: 67900, net: 24500, orders: 670 }
  ],
  customerAcquisition: {
    channels: [
      { name: "Organic Search", customers: 3420, cac: 18.20, share: 38 },
      { name: "Paid Digital Ads", customers: 2520, cac: 64.50, share: 28 },
      { name: "Direct / Word of Mouth", customers: 1620, cac: 12.00, share: 18 },
      { name: "Social Media Campaigns", customers: 1380, cac: 48.00, share: 16 }
    ],
    monthlyBreakdown: [
      { month: "Mar", newCustomers: 620, returningCustomers: 410, churnRate: 2.1 },
      { month: "Apr", newCustomers: 740, returningCustomers: 480, churnRate: 1.9 },
      { month: "May", newCustomers: 890, returningCustomers: 560, churnRate: 1.8 },
      { month: "Jun", newCustomers: 1050, returningCustomers: 680, churnRate: 1.6 },
      { month: "Jul", newCustomers: 1280, returningCustomers: 820, churnRate: 1.4 },
      { month: "Aug", newCustomers: 1420, returningCustomers: 940, churnRate: 1.2 }
    ]
  },
  regionalPerformance: [
    { region: "North America", code: "NA", revenue: 585400, share: 41.0, growth: 21.4, reps: 18, target: 550000, flag: "🇺🇸" },
    { region: "Europe & UK", code: "EU", revenue: 414200, share: 29.0, growth: 16.8, reps: 14, target: 400000, flag: "🇪🇺" },
    { region: "Asia-Pacific", code: "APAC", revenue: 271400, share: 19.0, growth: 26.2, reps: 11, target: 250000, flag: "🇸🇬" },
    { region: "Latin America", code: "LATAM", revenue: 114300, share: 8.0, growth: 14.1, reps: 6, target: 120000, flag: "🇧🇷" },
    { region: "Middle East & Africa", code: "MEA", revenue: 43200, share: 3.0, growth: 9.5, reps: 4, target: 50000, flag: "🇦🇪" }
  ],
  topUsers: [
    { id: "USR-101", name: "Elena Rostova", role: "Senior Enterprise AE", region: "North America", deals: 42, revenue: 248500, targetQuota: 200000, completion: 124, avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80", status: "online" },
    { id: "USR-102", name: "Marcus Vance", role: "Global Account Director", region: "Europe & UK", deals: 36, revenue: 194200, targetQuota: 180000, completion: 108, avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&auto=format&fit=crop&q=80", status: "online" },
    { id: "USR-103", name: "Aisha Al-Mansoor", role: "APAC Sales Lead", region: "Asia-Pacific", deals: 29, revenue: 162800, targetQuota: 150000, completion: 109, avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80", status: "busy" },
    { id: "USR-104", name: "David Chen", role: "Strategic Accounts Lead", region: "North America", deals: 31, revenue: 151000, targetQuota: 150000, completion: 101, avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80", status: "online" },
    { id: "USR-105", name: "Sofia Thorne", role: "Commercial Sales Manager", region: "Europe & UK", deals: 27, revenue: 128400, targetQuota: 130000, completion: 98, avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80", status: "offline" }
  ],
  products: [
    { id: "PROD-01", name: "Enterprise Analytics Platform", category: "SaaS License", unitsSold: 412, revenue: 494400, margin: 84.5 },
    { id: "PROD-02", name: "AI Predictive Forecast Suite", category: "Add-on", unitsSold: 680, revenue: 340000, margin: 91.2 },
    { id: "PROD-03", name: "Real-Time Data Pipeline API", category: "Developer Tools", unitsSold: 1250, revenue: 287500, margin: 76.8 },
    { id: "PROD-04", name: "Custom Integration & Onboarding", category: "Professional Services", unitsSold: 88, revenue: 176000, margin: 45.0 },
    { id: "PROD-05", name: "24/7 Priority SLA Support", category: "Services", unitsSold: 310, revenue: 130600, margin: 62.4 }
  ],
  recentOrders: [
    { id: "ORD-9481", customer: "Acme Corp Global", amount: 14500, region: "North America", date: "2026-08-07 23:14", status: "Completed" },
    { id: "ORD-9480", customer: "FinTech Alliance Ltd", amount: 28900, region: "Europe & UK", date: "2026-08-07 21:40", status: "Completed" },
    { id: "ORD-9479", customer: "CyberDyne Systems", amount: 8200, region: "Asia-Pacific", date: "2026-08-07 19:25", status: "Processing" },
    { id: "ORD-9478", customer: "Nexus Cloud Services", amount: 12400, region: "North America", date: "2026-08-07 18:02", status: "Completed" },
    { id: "ORD-9477", customer: "Vanguard Logistics", amount: 6700, region: "Latin America", date: "2026-08-07 16:50", status: "Completed" }
  ]
};

const SEED_DATA_PATH = './data/sales_data.json';

export const DataProvider = ({ children }) => {
  const [data, setData] = useState(DEFAULT_DATA);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Filtering states
  const [dateRange, setDateRange] = useState({
    preset: '30D', // 'Today', '7D', '30D', 'YTD', 'Custom'
    startDate: '2026-07-01',
    endDate: '2026-08-08'
  });
  const [selectedRegion, setSelectedRegion] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [currency, setCurrency] = useState('USD'); // USD, EUR, GBP, INR

  // Modal & Sync states
  const [isSyncOpen, setIsSyncOpen] = useState(false);
  const [isLiveStreaming, setIsLiveStreaming] = useState(false);
  const [apiEndpoint, setApiEndpoint] = useState('');
  const [apiSyncInterval, setApiSyncInterval] = useState(10); // seconds
  const [toasts, setToasts] = useState([]);

  // Fetch initial seed data
  useEffect(() => {
    fetch(SEED_DATA_PATH)
      .then((res) => {
        if (!res.ok) return fetch('/data/sales_data.json');
        return res;
      })
      .then((res) => {
        if (!res.ok) throw new Error('Using fallback seed dataset');
        return res.json();
      })
      .then((json) => {
        setData(json);
        setLoading(false);
      })
      .catch((err) => {
        console.warn('Dataset fetch warning:', err.message, '- Using embedded default dataset');
        setLoading(false);
      });
  }, []);

  // Live streaming effect simulator
  useEffect(() => {
    if (!isLiveStreaming || !data) return;

    const interval = setInterval(() => {
      const randomAmount = Math.floor(Math.random() * 850) + 150;
      const sampleCustomers = ['Apex Global', 'Starlight Tech', 'Veritas Partners', 'Aura Cloud', 'Quantum Retail'];
      const sampleRegions = ['North America', 'Europe & UK', 'Asia-Pacific', 'Latin America'];
      const randomCust = sampleCustomers[Math.floor(Math.random() * sampleCustomers.length)];
      const randomReg = sampleRegions[Math.floor(Math.random() * sampleRegions.length)];
      const newOrderId = `ORD-${Math.floor(Math.random() * 9000) + 1000}`;

      setData((prev) => {
        if (!prev) return prev;
        const updatedRevenue = prev.summary.totalRevenue + randomAmount;
        const updatedOrders = prev.summary.totalOrders + 1;
        const newOrderObj = {
          id: newOrderId,
          customer: randomCust,
          amount: randomAmount,
          region: randomReg,
          date: new Date().toISOString().replace('T', ' ').substring(0, 16),
          status: 'Completed'
        };

        return {
          ...prev,
          system: { ...prev.system, lastSync: new Date().toISOString() },
          summary: {
            ...prev.summary,
            totalRevenue: updatedRevenue,
            totalOrders: updatedOrders
          },
          recentOrders: [newOrderObj, ...prev.recentOrders.slice(0, 9)]
        };
      });

      addToast(`⚡ New Order ${newOrderId} received from ${randomCust}: +$${randomAmount}`, 'blue');
    }, 4000);

    return () => clearInterval(interval);
  }, [isLiveStreaming, data]);

  // Toast notification helper
  const addToast = (message, type = 'info') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  };

  // Direct Data Sync Functions
  const applyCustomDataset = (newJsonData) => {
    try {
      if (!newJsonData || typeof newJsonData !== 'object') {
        throw new Error('Invalid JSON format');
      }
      setData({
        ...newJsonData,
        system: {
          ...newJsonData.system,
          lastSync: new Date().toISOString()
        }
      });
      addToast('Data successfully synced!', 'success');
      return true;
    } catch (err) {
      addToast(`Sync Error: ${err.message}`, 'danger');
      return false;
    }
  };

  const currencySymbols = {
    USD: '$',
    EUR: '€',
    GBP: '£',
    INR: '₹'
  };

  const currencyMultipliers = {
    USD: 1,
    EUR: 0.92,
    GBP: 0.78,
    INR: 83.5
  };

  const formatCurrency = (val) => {
    if (val === undefined || val === null) return '$0';
    const converted = val * (currencyMultipliers[currency] || 1);
    const symbol = currencySymbols[currency] || '$';
    return `${symbol}${converted.toLocaleString(undefined, { maximumFractionDigits: 0 })}`;
  };

  return (
    <DataContext.Provider
      value={{
        data,
        loading,
        error,
        dateRange,
        setDateRange,
        selectedRegion,
        setSelectedRegion,
        selectedCategory,
        setSelectedCategory,
        currency,
        setCurrency,
        formatCurrency,
        isSyncOpen,
        setIsSyncOpen,
        isLiveStreaming,
        setIsLiveStreaming,
        apiEndpoint,
        setApiEndpoint,
        apiSyncInterval,
        setApiSyncInterval,
        applyCustomDataset,
        toasts,
        addToast
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};

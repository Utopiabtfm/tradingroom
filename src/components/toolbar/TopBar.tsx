import { useState } from 'react';
import { Search, Bell, RotateCcw, Camera, ChevronDown, TrendingUp, BarChart3, Activity } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

// 상단 툴바 컴포넌트
export function TopBar() {
  const [showIndicators, setShowIndicators] = useState(false);
  const [showSearch, setShowSearch] = useState(false);

  const indicators = [
    { name: 'Moving Average', icon: TrendingUp },
    { name: 'RSI', icon: Activity },
    { name: 'MACD', icon: BarChart3 },
    { name: 'Bollinger Bands', icon: TrendingUp },
    { name: 'Volume', icon: BarChart3 },
  ];

  const handleScreenshot = () => {
    toast.success('Screenshot captured!');
  };

  const handleAlert = () => {
    toast.info('Alert feature - Set price alerts here');
  };

  const handleReplay = () => {
    toast.info('Replay mode activated');
  };

  return (
    <div className="h-12 bg-[#1c1e22] border-b border-[#2a2e39] flex items-center justify-between px-3 text-white">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <div className="relative">
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-[10px] flex items-center justify-center">
              1
            </div>
            <Bell className="w-4 h-4" />
          </div>
          <div className="relative">
            <button 
              onClick={() => setShowSearch(!showSearch)}
              className="flex items-center gap-2 bg-[#2a2e39] px-2 py-1 rounded hover:bg-[#3a3e49]"
            >
              <Search className="w-4 h-4" />
              <span className="text-sm">059270</span>
            </button>
            {showSearch && (
              <div className="absolute top-full left-0 mt-1 w-64 bg-[#1c1e22] border border-[#2a2e39] rounded shadow-lg p-2 z-50">
                <input
                  type="text"
                  placeholder="Search symbols..."
                  className="w-full bg-[#2a2e39] border border-[#3a3e49] rounded px-3 py-2 text-white text-sm focus:outline-none focus:border-[#2962ff]"
                  autoFocus
                />
                <div className="mt-2 text-xs text-[#787b86]">
                  <div className="py-1 px-2 hover:bg-[#2a2e39] rounded cursor-pointer">AAPL - Apple Inc.</div>
                  <div className="py-1 px-2 hover:bg-[#2a2e39] rounded cursor-pointer">TSLA - Tesla Inc.</div>
                  <div className="py-1 px-2 hover:bg-[#2a2e39] rounded cursor-pointer">NVDA - NVIDIA Corp.</div>
                </div>
              </div>
            )}
          </div>
        </div>
        
        <button className="p-1 hover:bg-[#2a2e39] rounded">
          <div className="w-5 h-5 border-2 border-white rounded-full flex items-center justify-center text-[10px]">
            D
          </div>
        </button>
        
        <button className="px-2 py-1 hover:bg-[#2a2e39] rounded text-sm">
          <svg className="w-4 h-4" viewBox="0 0 16 16" fill="currentColor">
            <rect x="2" y="2" width="4" height="12"/>
            <rect x="10" y="2" width="4" height="12"/>
          </svg>
        </button>
        
        <div className="relative">
          <button 
            onClick={() => setShowIndicators(!showIndicators)}
            className="px-2 py-1 hover:bg-[#2a2e39] rounded flex items-center gap-1 text-sm"
          >
            <svg className="w-4 h-4" viewBox="0 0 16 16" fill="currentColor">
              <path d="M2 4h12v1H2zM2 7h12v1H2zM2 10h12v1H2z"/>
            </svg>
            <span>Indicators</span>
            <ChevronDown className="w-3 h-3" />
          </button>
          {showIndicators && (
            <div className="absolute top-full left-0 mt-1 w-56 bg-[#1c1e22] border border-[#2a2e39] rounded shadow-lg p-2 z-50">
              <input
                type="text"
                placeholder="Search indicators..."
                className="w-full bg-[#2a2e39] border border-[#3a3e49] rounded px-3 py-2 text-white text-sm mb-2 focus:outline-none focus:border-[#2962ff]"
              />
              {indicators.map((indicator) => {
                const Icon = indicator.icon;
                return (
                  <button
                    key={indicator.name}
                    onClick={() => {
                      toast.success(`${indicator.name} added to chart`);
                      setShowIndicators(false);
                    }}
                    className="w-full flex items-center gap-2 py-2 px-2 hover:bg-[#2a2e39] rounded text-sm text-left"
                  >
                    <Icon className="w-4 h-4" />
                    <span>{indicator.name}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
        
        <button className="p-1 hover:bg-[#2a2e39] rounded">
          <svg className="w-4 h-4" viewBox="0 0 16 16" fill="currentColor">
            <rect x="2" y="2" width="5" height="5"/>
            <rect x="9" y="2" width="5" height="5"/>
            <rect x="2" y="9" width="5" height="5"/>
            <rect x="9" y="9" width="5" height="5"/>
          </svg>
        </button>
        
        <button 
          onClick={handleAlert}
          className="px-2 py-1 hover:bg-[#2a2e39] rounded flex items-center gap-1 text-sm"
        >
          <Bell className="w-4 h-4" />
          <span>Alert</span>
        </button>
        
        <button 
          onClick={handleReplay}
          className="px-2 py-1 hover:bg-[#2a2e39] rounded flex items-center gap-1 text-sm"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Replay</span>
        </button>
      </div>
      
      <div className="flex items-center gap-2">
        <button className="px-2 py-1 hover:bg-[#2a2e39] rounded flex items-center gap-1 text-sm border border-[#2a2e39]">
          <span>Unamed</span>
          <ChevronDown className="w-3 h-3" />
        </button>
        
        <button className="p-1 hover:bg-[#2a2e39] rounded">
          <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
            <path d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"/>
          </svg>
        </button>
        
        <button className="p-1 hover:bg-[#2a2e39] rounded">
          <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
            <circle cx="10" cy="10" r="1"/>
          </svg>
        </button>
        
        <button className="p-1 hover:bg-[#2a2e39] rounded">
          <svg className="w-5 h-5" viewBox="0 0 20 20" fill="currentColor">
            <circle cx="5" cy="10" r="1"/>
            <circle cx="10" cy="10" r="1"/>
            <circle cx="15" cy="10" r="1"/>
          </svg>
        </button>
        
        <button 
          onClick={handleScreenshot}
          className="p-1 hover:bg-[#2a2e39] rounded"
        >
          <Camera className="w-5 h-5" />
        </button>
        
        <button className="px-3 py-1 bg-[#2962ff] hover:bg-[#1e53e5] rounded text-sm">
          Publish
        </button>
      </div>
    </div>
  );
}


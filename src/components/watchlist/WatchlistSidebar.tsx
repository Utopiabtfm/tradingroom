import { useState } from 'react';
import { Plus, ChevronDown, Star, X, Search } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface MarketItem {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  category: string;
}

const DEFAULT_WATCHLIST: MarketItem[] = [
  { symbol: 'SPX', name: 'S&P 500', price: 6840.19, change: 17.84, changePercent: 0.26, category: 'INDICES' },
  { symbol: 'NDQ', name: 'NASDAQ', price: 25858.13, change: 123.31, changePercent: 0.48, category: 'INDICES' },
  { symbol: 'DJI', name: 'Dow Jones', price: 47562.87, change: 40.75, changePercent: 0.09, category: 'INDICES' },
  { symbol: 'AAPL', name: 'Apple', price: 270.37, change: -1.03, changePercent: -0.38, category: 'STOCKS' },
  { symbol: 'TSLA', name: 'Tesla', price: 456.56, change: 16.46, changePercent: 3.74, category: 'STOCKS' },
  { symbol: 'NFLX', name: 'Netflix', price: 1118.86, change: 29.86, changePercent: 2.74, category: 'STOCKS' },
  { symbol: 'USOIL', name: 'Crude Oil', price: 60.87, change: -0.59, changePercent: -0.96, category: 'FUTURES' },
  { symbol: 'GOLD', name: 'Gold', price: 4002.690, change: -21.615, changePercent: -0.54, category: 'FUTURES' },
  { symbol: 'EURUSD', name: 'EUR/USD', price: 1.15349, change: -0.00294, changePercent: -0.25, category: 'FOREX' },
  { symbol: 'GBPUSD', name: 'GBP/USD', price: 1.31485, change: 0.00005, changePercent: 0.00, category: 'FOREX' },
  { symbol: 'BTCUSD', name: 'Bitcoin', price: 109.709, change: 155, changePercent: 0.14, category: 'CRYPTO' },
  { symbol: 'ETHUSD', name: 'Ethereum', price: 3846.2, change: -0.2, changePercent: -0.01, category: 'CRYPTO' },
];

const AVAILABLE_SYMBOLS = [
  { symbol: 'NVDA', name: 'NVIDIA', category: 'STOCKS' },
  { symbol: 'MSFT', name: 'Microsoft', category: 'STOCKS' },
  { symbol: 'GOOGL', name: 'Google', category: 'STOCKS' },
  { symbol: 'AMZN', name: 'Amazon', category: 'STOCKS' },
  { symbol: 'META', name: 'Meta', category: 'STOCKS' },
  { symbol: 'VIX', name: 'Volatility Index', category: 'INDICES' },
  { symbol: 'USDJPY', name: 'USD/JPY', category: 'FOREX' },
  { symbol: 'SILVER', name: 'Silver', category: 'FUTURES' },
];

// 오른쪽 와치리스트 사이드바 컴포넌트
export function WatchlistSidebar() {
  const [watchlist, setWatchlist] = useState<MarketItem[]>(DEFAULT_WATCHLIST);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedCategories, setExpandedCategories] = useState<string[]>([
    'INDICES', 'STOCKS', 'FUTURES', 'FOREX', 'CRYPTO'
  ]);

  const toggleCategory = (category: string) => {
    setExpandedCategories(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const addToWatchlist = (symbolData: typeof AVAILABLE_SYMBOLS[0]) => {
    const exists = watchlist.find(item => item.symbol === symbolData.symbol);
    if (exists) {
      toast.error(`${symbolData.symbol} is already in your watchlist`);
      return;
    }

    const newItem: MarketItem = {
      symbol: symbolData.symbol,
      name: symbolData.name,
      price: Math.random() * 1000,
      change: (Math.random() - 0.5) * 50,
      changePercent: (Math.random() - 0.5) * 5,
      category: symbolData.category,
    };

    setWatchlist([...watchlist, newItem]);
    toast.success(`${symbolData.symbol} added to watchlist`);
    setShowAddDialog(false);
    setSearchQuery('');
  };

  const removeFromWatchlist = (symbol: string) => {
    setWatchlist(watchlist.filter(item => item.symbol !== symbol));
    toast.info(`${symbol} removed from watchlist`);
  };

  const categories = ['INDICES', 'STOCKS', 'FUTURES', 'FOREX', 'CRYPTO'];

  const renderSection = (category: string) => {
    const items = watchlist.filter(item => item.category === category);
    if (items.length === 0) return null;

    const isExpanded = expandedCategories.includes(category);

    return (
      <div key={category} className="mb-2">
        <div className="flex items-center justify-between px-3 py-1.5">
          <button 
            onClick={() => toggleCategory(category)}
            className="flex items-center gap-1 text-[#787b86] hover:text-white text-xs"
          >
            <ChevronDown className={`w-3 h-3 transition-transform ${isExpanded ? '' : '-rotate-90'}`} />
            <span>{category}</span>
          </button>
        </div>
        {isExpanded && items.map((item) => (
          <div
            key={item.symbol}
            className="group px-3 py-1.5 hover:bg-[#2a2e39] cursor-pointer flex items-center justify-between"
          >
            <div className="flex items-center gap-2 flex-1">
              <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
              <span className="text-white text-xs">{item.symbol}</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <div className={`text-xs ${
                  item.change >= 0 ? 'text-green-500' : 'text-red-500'
                }`}>
                  {item.price.toFixed(2)}
                </div>
                <div className={`text-[10px] ${
                  item.change >= 0 ? 'text-green-500' : 'text-red-500'
                }`}>
                  {item.change >= 0 ? '+' : ''}{item.change.toFixed(2)} {item.changePercent >= 0 ? '+' : ''}{item.changePercent.toFixed(2)}%
                </div>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  removeFromWatchlist(item.symbol);
                }}
                className="opacity-0 group-hover:opacity-100 p-1 hover:bg-[#3a3e49] rounded transition-opacity"
              >
                <X className="w-3 h-3 text-[#787b86]" />
              </button>
            </div>
          </div>
        ))}
      </div>
    );
  };

  const filteredSymbols = AVAILABLE_SYMBOLS.filter(
    s => s.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
         s.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-56 bg-[#1c1e22] border-l border-[#2a2e39] flex flex-col text-white overflow-y-auto">
      <div className="p-3 border-b border-[#2a2e39] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-sm">Watchlist</span>
          <ChevronDown className="w-3 h-3 text-[#787b86]" />
        </div>
        <button
          onClick={() => setShowAddDialog(true)}
          className="p-1 hover:bg-[#2a2e39] rounded transition-colors"
          title="Add to watchlist"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      {/* 컬럼 헤더 */}
      <div className="flex border-b border-[#2a2e39] text-[10px] text-[#787b86] px-3 py-2">
        <div className="flex-1">Symbol</div>
        <div className="w-16 text-right">Last</div>
        <div className="w-12 text-right">Chg</div>
        <div className="w-14 text-right">Chg%</div>
      </div>

      {/* 위시리스트 */}
      <div className="flex-1 overflow-y-auto py-2">
        {categories.map(category => renderSection(category))}
      </div>

      {/* 심볼 추가 다이얼로그 */}
      {showAddDialog && (
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-[#1c1e22] border border-[#2a2e39] rounded-lg w-80 max-h-96 flex flex-col">
            <div className="p-4 border-b border-[#2a2e39] flex items-center justify-between">
              <h3 className="text-sm">Add Symbol to Watchlist</h3>
              <button
                onClick={() => {
                  setShowAddDialog(false);
                  setSearchQuery('');
                }}
                className="p-1 hover:bg-[#2a2e39] rounded"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <div className="p-4">
              <div className="relative mb-3">
                <Search className="absolute left-3 top-2.5 w-4 h-4 text-[#787b86]" />
                <input
                  type="text"
                  placeholder="Search symbols..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-[#2a2e39] border border-[#3a3e49] rounded pl-10 pr-3 py-2 text-white text-sm focus:outline-none focus:border-[#2962ff]"
                  autoFocus
                />
              </div>

              <div className="max-h-64 overflow-y-auto">
                {filteredSymbols.map((symbol) => (
                  <button
                    key={symbol.symbol}
                    onClick={() => addToWatchlist(symbol)}
                    className="w-full flex items-center justify-between py-2 px-3 hover:bg-[#2a2e39] rounded text-left"
                  >
                    <div>
                      <div className="text-sm text-white">{symbol.symbol}</div>
                      <div className="text-xs text-[#787b86]">{symbol.name}</div>
                    </div>
                    <div className="text-[10px] text-[#787b86] bg-[#2a2e39] px-2 py-1 rounded">
                      {symbol.category}
                    </div>
                  </button>
                ))}
                {filteredSymbols.length === 0 && (
                  <div className="text-center text-[#787b86] text-sm py-8">
                    No symbols found
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


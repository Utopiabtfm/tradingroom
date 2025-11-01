import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export function TradingPanel() {
  const [orderType, setOrderType] = useState<'market' | 'limit' | 'stop'>('market');
  const [action, setAction] = useState<'buy' | 'sell'>('buy');
  const [amount, setAmount] = useState('1000');
  const [price, setPrice] = useState('9770');
  const [stopLoss, setStopLoss] = useState('');
  const [takeProfit, setTakeProfit] = useState('');

  return (
    <div className="w-80 bg-[#1c1e22] border-l border-[#2a2e39] flex flex-col text-white p-4">
      {/* 액션 버튼 */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setAction('buy')}
          className={`flex-1 py-2 rounded transition-colors ${
            action === 'buy' 
              ? 'bg-[#0f9d58] text-white' 
              : 'bg-[#2a2e39] text-[#787b86] hover:text-white'
          }`}
        >
          Buy
        </button>
        <button
          onClick={() => setAction('sell')}
          className={`flex-1 py-2 rounded transition-colors ${
            action === 'sell' 
              ? 'bg-[#f23645] text-white' 
              : 'bg-[#2a2e39] text-[#787b86] hover:text-white'
          }`}
        >
          Sell
        </button>
      </div>

      {/* 주문 타입 */}
      <div className="mb-4">
        <label className="text-xs text-[#787b86] mb-2 block">Order Type</label>
        <div className="flex gap-2">
          <button
            onClick={() => setOrderType('market')}
            className={`flex-1 py-1 px-2 rounded text-sm transition-colors ${
              orderType === 'market' 
                ? 'bg-[#2962ff] text-white' 
                : 'bg-[#2a2e39] text-[#787b86] hover:text-white'
            }`}
          >
            Market
          </button>
          <button
            onClick={() => setOrderType('limit')}
            className={`flex-1 py-1 px-2 rounded text-sm transition-colors ${
              orderType === 'limit' 
                ? 'bg-[#2962ff] text-white' 
                : 'bg-[#2a2e39] text-[#787b86] hover:text-white'
            }`}
          >
            Limit
          </button>
          <button
            onClick={() => setOrderType('stop')}
            className={`flex-1 py-1 px-2 rounded text-sm transition-colors ${
              orderType === 'stop' 
                ? 'bg-[#2962ff] text-white' 
                : 'bg-[#2a2e39] text-[#787b86] hover:text-white'
            }`}
          >
            Stop
          </button>
        </div>
      </div>

      {/* 가격 */}
      {orderType !== 'market' && (
        <div className="mb-4">
          <label className="text-xs text-[#787b86] mb-2 block">Price</label>
          <input
            type="text"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="w-full bg-[#2a2e39] border border-[#3a3e49] rounded px-3 py-2 text-white focus:outline-none focus:border-[#2962ff]"
          />
        </div>
      )}

      {/* 수량 */}
      <div className="mb-4">
        <label className="text-xs text-[#787b86] mb-2 block">Amount (KRW)</label>
        <input
          type="text"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-full bg-[#2a2e39] border border-[#3a3e49] rounded px-3 py-2 text-white focus:outline-none focus:border-[#2962ff]"
        />
        <div className="flex gap-1 mt-2">
          {['25%', '50%', '75%', '100%'].map((percent) => (
            <button
              key={percent}
              className="flex-1 py-1 bg-[#2a2e39] hover:bg-[#3a3e49] rounded text-xs"
            >
              {percent}
            </button>
          ))}
        </div>
      </div>

      {/* Stop Loss */}
      <div className="mb-4">
        <label className="text-xs text-[#787b86] mb-2 block">
          <input type="checkbox" className="mr-2" />
          Stop Loss
        </label>
        <input
          type="text"
          value={stopLoss}
          onChange={(e) => setStopLoss(e.target.value)}
          placeholder="Price"
          className="w-full bg-[#2a2e39] border border-[#3a3e49] rounded px-3 py-2 text-white placeholder-[#787b86] focus:outline-none focus:border-[#2962ff]"
        />
      </div>

      {/* Take Profit */}
      <div className="mb-4">
        <label className="text-xs text-[#787b86] mb-2 block">
          <input type="checkbox" className="mr-2" />
          Take Profit
        </label>
        <input
          type="text"
          value={takeProfit}
          onChange={(e) => setTakeProfit(e.target.value)}
          placeholder="Price"
          className="w-full bg-[#2a2e39] border border-[#3a3e49] rounded px-3 py-2 text-white placeholder-[#787b86] focus:outline-none focus:border-[#2962ff]"
        />
      </div>

      {/* 주문 버튼 */}
      <button
        className={`w-full py-3 rounded transition-colors ${
          action === 'buy'
            ? 'bg-[#0f9d58] hover:bg-[#0d8a4d]'
            : 'bg-[#f23645] hover:bg-[#d9303e]'
        } text-white`}
      >
        {action === 'buy' ? 'Buy' : 'Sell'} 059270
      </button>

      {/* 포지션 정보 */}
      <div className="mt-6 pt-4 border-t border-[#2a2e39]">
        <div className="flex justify-between text-xs mb-2">
          <span className="text-[#787b86]">Available Balance</span>
          <span>1,234,567 KRW</span>
        </div>
        <div className="flex justify-between text-xs mb-2">
          <span className="text-[#787b86]">Position</span>
          <span>0 shares</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-[#787b86]">Margin Required</span>
          <span>0 KRW</span>
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';

interface TimeframeSelectorProps {
  onTimeframeChange?: (timeframe: string) => void;
}

// 타임프레임 선택 컴포넌트
export function TimeframeSelector({ onTimeframeChange }: TimeframeSelectorProps) {
  const [timeframe, setTimeframe] = useState('1D');
  const timeframes = ['1D', '5D', '1M', '3M', '6M', 'YTD', '1Y', 'All'];

  const handleTimeframeChange = (tf: string) => {
    setTimeframe(tf);
    onTimeframeChange?.(tf);
  };

  return (
    <div className="h-12 border-t border-[#2a2e39] flex items-center justify-between px-3">
      <div className="flex items-center gap-1">
        {timeframes.map((tf) => (
          <button
            key={tf}
            onClick={() => handleTimeframeChange(tf)}
            className={`px-3 py-1 text-xs rounded transition-colors ${
              timeframe === tf 
                ? 'bg-[#2a2e39] text-white' 
                : 'text-[#787b86] hover:text-white hover:bg-[#2a2e39]'
            }`}
          >
            {tf}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-3 text-[#787b86] text-xs">
        <span>05:45:31 UTC</span>
        <span>ADJ</span>
      </div>
    </div>
  );
}


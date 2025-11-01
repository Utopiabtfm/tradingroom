import { useState } from 'react';
import { Play, ChevronDown, X } from 'lucide-react';

const examplePineScript = `// @version5
indicator("ADX and DI Trend Strategy", overlay=true, default_qty_type=strategy.percent_of_equity, default_qty_value=20)

// ==== Parameters ====
lengthsMA       = ta.sma(close, 250)
midTermsMA      = ta.sma(close, 130)
shortTermsMA    = ta.sma(close, 50)
exitSMA         = ta.sma(close, 16)

adxLength       = input(14, title="ADX Length")
adxSmoothing    = input(14, title="ADX Smoothing")
adxThreshold    = input(25, title="ADX Threshold")

stopLossPerc    = input(2, title="Stop Loss (%)") / 100  // Stop-loss in %
takeProfitPerc  = input(5, title="Take Profit (%)") / 100  // Take-profit in %
useTrailingStop = input(true, title="Use Trailing Stop")
trailingStopPerc = input(3, title="Trailing Stop (%)") / 100  // Trailing stop

// ==== ADX Calculation (fix) ====
[diplus, diminus, adx] = ta.dmi(adxLength, adxSmoothing)  // Now correct

// ==== Trend & Entry Conditions ====
uptrend         = longTermsMA > longTermsMA[1] and midTermsMA > midTermsMA[1]
adxCondition    = adx > adxThreshold  // Use the corrected ADX value

enterLong       = ta.crossover(close, shortTermsMA) and uptrend and adxCondition
exitLong        = ta.crossunder(close, exitSMA)

// ==== Risk Management ====
tradePrice      = strategy.position_size > 0 ? strategy.position_avg_price : close
stopLossPrice   = tradePrice * (1 - stopLossPerc)
takeProfitPrice = tradePrice * (1 + takeProfitPerc)
trailingStopPrice = useTrailingStop ? tradePrice * (1 - trailingStopPerc) : na

// ==== Execute Strategy ====
if enterLong
    strategy.entry("Long", strategy.long)
    strategy.exit("Exit", from_entry="Long", limit=takeProfitPrice, stop=stopLossPrice)

// ==== Exit Conditions ====
if exitLong
    strategy.close("Long")

// ==== Visualization ====
plotshape(enterLong, style=shape.triangleup, location=location.belowbar, color=color.new(color.green, 50), size=size.small)
plotshape(exitLong, style=shape.triangledown, location=location.abovebar, color=color.new(color.red, 50), size=size.small)
bgcolor(uptrend ? color.new(color.green, 90) : color.new(color.red, 90))`;

// Pine Script 에디터 컴포넌트
export function PineEditor({ onClose }: { onClose: () => void }) {
  const [code, setCode] = useState(examplePineScript);
  const [scriptName, setScriptName] = useState("based on MC stra 1");

  const highlightCode = (text: string) => {
    const lines = text.split('\n');
    return lines.map((line, idx) => {
      let highlightedLine = line;
      
      // 코멘트
      if (line.trim().startsWith('//')) {
        return (
          <div key={idx} className="text-green-600">
            <span className="text-[#787b86] select-none inline-block w-12 text-right pr-3">{idx + 1}</span>
            {line}
          </div>
        );
      }
      
      // 키워드 하이라이팅
      const keywords = ['if', 'indicator', 'input', 'strategy', 'ta', 'color', 'shape', 'location', 'size', 'true', 'false'];
      const numbers = /\b\d+\b/g;
      const strings = /"[^"]*"/g;
      
      return (
        <div key={idx} className="whitespace-pre">
          <span className="text-[#787b86] select-none inline-block w-12 text-right pr-3">{idx + 1}</span>
          <span dangerouslySetInnerHTML={{
            __html: line
              .replace(/&/g, '&')
              .replace(/</g, '<')
              .replace(/>/g, '>')
              .replace(strings, (match) => `<span style="color: #ce9178">${match}</span>`)
              .replace(numbers, (match) => `<span style="color: #b5cea8">${match}</span>`)
              .replace(/\b(if|indicator|input|strategy|true|false)\b/g, (match) => `<span style="color: #569cd6">${match}</span>`)
              .replace(/\b(ta|color|shape|location|size)\b/g, (match) => `<span style="color: #4ec9b0">${match}</span>`)
              .replace(/\b([a-zA-Z_][a-zA-Z0-9_]*)\s*=/g, (match, p1) => `<span style="color: #9cdcfe">${p1}</span>=`)
          }} />
        </div>
      );
    });
  };

  return (
    <div className="w-[500px] bg-[#1e1e1e] border-l border-[#2a2e39] flex flex-col text-white h-full">
      {/* 헤더 */}
      <div className="h-12 bg-[#252526] border-b border-[#2a2e39] flex items-center justify-between px-3">
        <div className="flex items-center gap-2">
          <svg className="w-4 h-4" viewBox="0 0 16 16" fill="currentColor">
            <path d="M4 2l8 6-8 6V2z"/>
          </svg>
          <button className="flex items-center gap-1 hover:bg-[#2a2e39] px-2 py-1 rounded">
            <span className="text-sm">{scriptName}</span>
            <ChevronDown className="w-3 h-3" />
          </button>
          <button className="ml-2 p-1 hover:bg-[#2a2e39] rounded">
            <Play className="w-4 h-4" />
          </button>
        </div>
        
        <div className="flex items-center gap-2">
          <button className="px-3 py-1 bg-transparent border border-[#2a2e39] hover:bg-[#2a2e39] rounded text-xs flex items-center gap-1">
            <svg className="w-3 h-3" viewBox="0 0 16 16" fill="currentColor">
              <path d="M12 3l-1.5 1.5L12 6V3zM8 2L3 7v6l5 1 5-1V7L8 2z"/>
            </svg>
            Publish script
          </button>
          <button className="p-1 hover:bg-[#2a2e39] rounded" onClick={onClose}>
            <svg className="w-4 h-4" viewBox="0 0 16 16" fill="currentColor">
              <circle cx="5" cy="8" r="1"/>
              <circle cx="8" cy="8" r="1"/>
              <circle cx="11" cy="8" r="1"/>
            </svg>
          </button>
          <button className="p-1 hover:bg-[#2a2e39] rounded" onClick={onClose}>
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 코드 에디터 */}
      <div className="flex-1 overflow-auto bg-[#1e1e1e] p-4 font-mono text-sm">
        <div className="text-[#d4d4d4]">
          {highlightCode(code)}
        </div>
      </div>

      {/* 하단 상태바 */}
      <div className="h-8 bg-[#252526] border-t border-[#2a2e39] flex items-center justify-between px-3 text-xs text-[#787b86]">
        <div className="flex items-center gap-4">
          <span>Line 48, Col 1</span>
          <span>Pine Script 5</span>
        </div>
        <div className="flex items-center gap-4">
          <span>UTF-8</span>
          <span>LF</span>
        </div>
      </div>
    </div>
  );
}


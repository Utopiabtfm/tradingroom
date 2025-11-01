// 차트 상단 심볼 정보 컴포넌트
export function SymbolInfo() {
  return (
    <div className="p-3 flex items-start justify-between">
      <div className="text-white">
        <div className="flex items-center gap-3 mb-1">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-orange-500 rounded-full" />
            <span className="text-sm">Daesung Aero-Robotics Co., Ltd.</span>
            <span className="text-xs text-[#787b86]">• 1D • KRX</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div>
            <div className="text-red-500 text-2xl">9,970</div>
            <div className="text-xs text-red-500">SELL</div>
          </div>
          <div>
            <div className="text-[#2962ff] text-2xl">9,830</div>
            <div className="text-xs text-[#2962ff]">BUY</div>
          </div>
        </div>
        <div className="text-xs mt-1">
          <span className="text-[#787b86]">Vol </span>
          <span className="text-red-500">-435.22K</span>
        </div>
        <div className="text-xs mt-1">
          <span className="text-[#787b86]">TIMA (tmvt) [24,12] </span>
          <span className="text-red-500">10,451 0,049</span>
        </div>
      </div>

      <div className="text-right">
        <div className="bg-red-500 px-2 py-1 rounded text-white text-xs mb-1">
          +3.7M
        </div>
        <div className="text-white text-xl">9,770</div>
        <div className="text-[10px] text-[#787b86]">01:09:20</div>
      </div>
    </div>
  );
}


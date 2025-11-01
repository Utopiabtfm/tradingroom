import { useMemo, useRef } from 'react';
import { generateChartData, getPriceRange } from './utils';
import { useDrawingHandler } from '../drawing/DrawingHandler';
import { SymbolInfo } from './SymbolInfo';
import { PriceChart } from './PriceChart';
import { VolumeChart } from './VolumeChart';
import { DrawingRenderer } from '../drawing/DrawingRenderer';
import { DrawingTooltip } from '../drawing/DrawingTooltip';
import { TimeframeSelector } from './TimeframeSelector';
import { PanelTabs } from './PanelTabs';

interface ChartAreaProps {
  activeTool: string;
  bottomPanel: 'none' | 'pine' | 'trading';
  onBottomPanelChange: (panel: 'none' | 'pine' | 'trading') => void;
}

// 메인 차트 영역 컴포넌트
export function ChartArea({ activeTool, bottomPanel, onBottomPanelChange }: ChartAreaProps) {
  const chartData = useMemo(() => generateChartData(), []);
  const priceRange = useMemo(() => getPriceRange(chartData), [chartData]);
  
  const {
    drawings,
    currentDrawing,
    canvasRef,
    handleChartClick,
    handleMouseMove
  } = useDrawingHandler(activeTool, chartData, priceRange);

  return (
    <div className="flex-1 bg-[#131722] flex flex-col">
      <SymbolInfo />

      <div 
        ref={canvasRef}
        className="flex-1 relative cursor-crosshair"
        onClick={handleChartClick}
        onMouseMove={handleMouseMove}
      >
        <PriceChart chartData={chartData} priceRange={priceRange} />
        <VolumeChart chartData={chartData} />

        {/* TradingView 로고 */}
        <div className="absolute bottom-24 left-4 flex items-center gap-2 text-white">
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="white">
            <path d="M4 4h16v3H4V4zm0 5h4v11H4V9zm6 0h4v11h-4V9zm6 0h4v11h-4V9z"/>
          </svg>
          <span className="text-sm">TradingView</span>
        </div>

        {/* 그리기 오버레이 */}
        {canvasRef.current && (
          <DrawingRenderer
            drawings={drawings}
            currentDrawing={currentDrawing}
            chartData={chartData}
            chartRect={canvasRef.current.getBoundingClientRect()}
            priceRange={priceRange}
          />
        )}

        {/* 도구 안내 */}
        <DrawingTooltip currentDrawing={currentDrawing} />
      </div>

      <TimeframeSelector />
      <PanelTabs activePanel={bottomPanel} onPanelChange={onBottomPanelChange} />
    </div>
  );
}


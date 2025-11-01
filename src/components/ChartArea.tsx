import { useState, useRef, useMemo } from 'react';
import { ComposedChart, Bar, Line, XAxis, YAxis, ResponsiveContainer, Cell } from 'recharts';
import { pixelToChartValue, chartValueToPixel, getPriceRange, ChartValue } from '../lib/chartCoordinates';

// 실제 차트 데이터 생성
const generateChartData = () => {
  const data = [];
  let price = 5970;
  
  for (let i = 0; i < 120; i++) {
    const change = (Math.random() - 0.5) * 200;
    const open = price;
    const close = price + change;
    const high = Math.max(open, close) + Math.random() * 100;
    const low = Math.min(open, close) - Math.random() * 100;
    const volume = Math.random() * 500000;
    
    data.push({
      date: `Jun ${i}`,
      open,
      high,
      low,
      close,
      volume,
      isGreen: close >= open
    });
    
    price = close;
  }
  
  return data;
};

interface DrawingShape {
  type: string;
  points: ChartValue[]; // 차트 값 기준 포인트들
  color: string;
  completed: boolean;
}

interface ChartAreaProps {
  activeTool: string;
  bottomPanel: 'none' | 'pine' | 'trading';
  onBottomPanelChange: (panel: 'none' | 'pine' | 'trading') => void;
}

export function ChartArea({ activeTool, bottomPanel, onBottomPanelChange }: ChartAreaProps) {
  const [timeframe, setTimeframe] = useState('1D');
  const chartData = useMemo(() => generateChartData(), []);
  const [drawings, setDrawings] = useState<DrawingShape[]>([]);
  const [currentDrawing, setCurrentDrawing] = useState<DrawingShape | null>(null);
  const canvasRef = useRef<HTMLDivElement>(null);

  const priceRange = useMemo(() => getPriceRange(chartData), [chartData]);
  const timeframes = ['1D', '5D', '1M', '3M', '6M', 'YTD', '1Y', 'All'];

  const handleChartClick = (e: React.MouseEvent) => {
    if (activeTool === 'cursor' || activeTool === 'text' || activeTool === 'measure' || activeTool === 'lock') return;
    
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    
    const pixelX = e.clientX - rect.left;
    const pixelY = e.clientY - rect.top;
    
    // 픽셀을 차트 값으로 변환
    const chartValue = pixelToChartValue(
      { x: pixelX, y: pixelY },
      chartData,
      rect,
      priceRange
    );

    // 도구별로 필요한 포인트 수가 다름
    const toolPointCounts: { [key: string]: number } = {
      'trend-line': 2,
      'trendline': 2,
      'horizontal-line': 1,
      'vertical-line': 1,
      'ray': 2,
      'arrow': 2,
      'rectangle': 2,
      'circle': 2,
      'triangle': 3,
      'fib-retracement': 2,
      'parallel-channel': 3,
    };

    const requiredPoints = toolPointCounts[activeTool] || 2;

    if (!currentDrawing) {
      // 새로운 그리기 시작
      setCurrentDrawing({
        type: activeTool,
        points: [chartValue],
        color: '#2962ff',
        completed: false
      });
    } else {
      // 기존 그리기에 포인트 추가
      const newPoints = [...currentDrawing.points, chartValue];
      
      if (newPoints.length >= requiredPoints) {
        // 그리기 완료
        setDrawings([...drawings, { ...currentDrawing, points: newPoints, completed: true }]);
        setCurrentDrawing(null);
      } else {
        // 더 많은 포인트 필요
        setCurrentDrawing({ ...currentDrawing, points: newPoints });
      }
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!currentDrawing || currentDrawing.completed) return;
    
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    
    const pixelX = e.clientX - rect.left;
    const pixelY = e.clientY - rect.top;
    
    const chartValue = pixelToChartValue(
      { x: pixelX, y: pixelY },
      chartData,
      rect,
      priceRange
    );

    // 마지막 포인트를 마우스 위치로 업데이트 (프리뷰)
    const previewPoints = [...currentDrawing.points, chartValue];
    setCurrentDrawing({ ...currentDrawing, points: previewPoints });
  };

  const renderDrawing = (drawing: DrawingShape, isPreview: boolean = false) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect || drawing.points.length === 0) return null;

    // 차트 값을 픽셀로 변환
    const pixels = drawing.points.map(point => 
      chartValueToPixel(point, chartData, rect, priceRange)
    );

    const opacity = isPreview ? 0.6 : 1;

    // Trend Line, Ray
    if ((drawing.type.includes('trend') || drawing.type === 'ray' || drawing.type === 'arrow') && pixels.length >= 2) {
      const [p1, p2] = pixels;
      return (
        <g key={isPreview ? 'preview' : drawing.points[0].index}>
          <line
            x1={p1.x}
            y1={p1.y}
            x2={p2.x}
            y2={p2.y}
            stroke={drawing.color}
            strokeWidth="2"
            opacity={opacity}
          />
          {drawing.type === 'arrow' && (
            <polygon
              points={`${p2.x},${p2.y} ${p2.x - 8},${p2.y - 4} ${p2.x - 8},${p2.y + 4}`}
              fill={drawing.color}
              opacity={opacity}
              transform={`rotate(${Math.atan2(p2.y - p1.y, p2.x - p1.x) * 180 / Math.PI} ${p2.x} ${p2.y})`}
            />
          )}
          <circle cx={p1.x} cy={p1.y} r="3" fill={drawing.color} opacity={opacity} />
          <circle cx={p2.x} cy={p2.y} r="3" fill={drawing.color} opacity={opacity} />
        </g>
      );
    }

    // Horizontal Line
    if (drawing.type.includes('horizontal') && pixels.length >= 1) {
      const p = pixels[0];
      return (
        <g key={isPreview ? 'preview' : drawing.points[0].index}>
          <line
            x1={0}
            y1={p.y}
            x2={rect.width}
            y2={p.y}
            stroke={drawing.color}
            strokeWidth="2"
            strokeDasharray="4 4"
            opacity={opacity}
          />
          <text x={rect.width - 60} y={p.y - 5} fill={drawing.color} fontSize="10" opacity={opacity}>
            {drawing.points[0].price.toFixed(2)}
          </text>
        </g>
      );
    }

    // Vertical Line
    if (drawing.type.includes('vertical') && pixels.length >= 1) {
      const p = pixels[0];
      return (
        <line
          key={isPreview ? 'preview' : drawing.points[0].index}
          x1={p.x}
          y1={0}
          x2={p.x}
          y2={rect.height * 0.7}
          stroke={drawing.color}
          strokeWidth="2"
          strokeDasharray="4 4"
          opacity={opacity}
        />
      );
    }

    // Rectangle
    if (drawing.type.includes('rectangle') && pixels.length >= 2) {
      const [p1, p2] = pixels;
      const x = Math.min(p1.x, p2.x);
      const y = Math.min(p1.y, p2.y);
      const width = Math.abs(p2.x - p1.x);
      const height = Math.abs(p2.y - p1.y);
      
      return (
        <g key={isPreview ? 'preview' : drawing.points[0].index}>
          <rect
            x={x}
            y={y}
            width={width}
            height={height}
            fill="transparent"
            stroke={drawing.color}
            strokeWidth="2"
            opacity={opacity}
          />
          <circle cx={p1.x} cy={p1.y} r="3" fill={drawing.color} opacity={opacity} />
          <circle cx={p2.x} cy={p2.y} r="3" fill={drawing.color} opacity={opacity} />
        </g>
      );
    }

    // Circle
    if (drawing.type.includes('circle') && pixels.length >= 2) {
      const [center, edge] = pixels;
      const radius = Math.sqrt(
        Math.pow(edge.x - center.x, 2) + Math.pow(edge.y - center.y, 2)
      );
      
      return (
        <g key={isPreview ? 'preview' : drawing.points[0].index}>
          <circle
            cx={center.x}
            cy={center.y}
            r={radius}
            fill="transparent"
            stroke={drawing.color}
            strokeWidth="2"
            opacity={opacity}
          />
          <circle cx={center.x} cy={center.y} r="3" fill={drawing.color} opacity={opacity} />
        </g>
      );
    }

    // Triangle
    if (drawing.type.includes('triangle') && pixels.length >= 3) {
      const [p1, p2, p3] = pixels;
      return (
        <g key={isPreview ? 'preview' : drawing.points[0].index}>
          <polygon
            points={`${p1.x},${p1.y} ${p2.x},${p2.y} ${p3.x},${p3.y}`}
            fill="transparent"
            stroke={drawing.color}
            strokeWidth="2"
            opacity={opacity}
          />
          <circle cx={p1.x} cy={p1.y} r="3" fill={drawing.color} opacity={opacity} />
          <circle cx={p2.x} cy={p2.y} r="3" fill={drawing.color} opacity={opacity} />
          <circle cx={p3.x} cy={p3.y} r="3" fill={drawing.color} opacity={opacity} />
        </g>
      );
    }

    // Fibonacci Retracement
    if (drawing.type.includes('fib') && pixels.length >= 2) {
      const [p1, p2] = pixels;
      const x1 = Math.min(p1.x, p2.x);
      const x2 = Math.max(p1.x, p2.x);
      const y1 = p1.y;
      const y2 = p2.y;
      const height = y2 - y1;

      const levels = [
        { ratio: 0, label: '0.0%', color: '#787b86' },
        { ratio: 0.236, label: '23.6%', color: '#f23645' },
        { ratio: 0.382, label: '38.2%', color: '#089981' },
        { ratio: 0.5, label: '50.0%', color: '#2962ff' },
        { ratio: 0.618, label: '61.8%', color: '#089981' },
        { ratio: 0.786, label: '78.6%', color: '#f23645' },
        { ratio: 1, label: '100.0%', color: '#787b86' },
      ];

      return (
        <g key={isPreview ? 'preview' : drawing.points[0].index}>
          <rect
            x={x1}
            y={Math.min(y1, y2)}
            width={x2 - x1}
            height={Math.abs(height)}
            fill="transparent"
            stroke={drawing.color}
            strokeWidth="2"
            opacity={opacity}
          />
          {levels.map((level, idx) => {
            const y = y1 + height * level.ratio;
            return (
              <g key={idx}>
                <line
                  x1={x1}
                  y1={y}
                  x2={x2}
                  y2={y}
                  stroke={level.color}
                  strokeWidth="1"
                  strokeDasharray="2 2"
                  opacity={opacity}
                />
                <text x={x2 + 5} y={y + 3} fill={level.color} fontSize="10" opacity={opacity}>
                  {level.label}
                </text>
              </g>
            );
          })}
          <circle cx={p1.x} cy={p1.y} r="3" fill={drawing.color} opacity={opacity} />
          <circle cx={p2.x} cy={p2.y} r="3" fill={drawing.color} opacity={opacity} />
        </g>
      );
    }

    // Parallel Channel
    if (drawing.type.includes('parallel') && pixels.length >= 3) {
      const [p1, p2, p3] = pixels;
      
      // 첫 번째 라인 벡터
      const dx = p2.x - p1.x;
      const dy = p2.y - p1.y;
      
      // 세 번째 점에서 평행선 그리기
      const p4x = p3.x + dx;
      const p4y = p3.y + dy;

      return (
        <g key={isPreview ? 'preview' : drawing.points[0].index}>
          <line x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} stroke={drawing.color} strokeWidth="2" opacity={opacity} />
          <line x1={p3.x} y1={p3.y} x2={p4x} y2={p4y} stroke={drawing.color} strokeWidth="2" opacity={opacity} />
          <circle cx={p1.x} cy={p1.y} r="3" fill={drawing.color} opacity={opacity} />
          <circle cx={p2.x} cy={p2.y} r="3" fill={drawing.color} opacity={opacity} />
          <circle cx={p3.x} cy={p3.y} r="3" fill={drawing.color} opacity={opacity} />
        </g>
      );
    }

    return null;
  };

  return (
    <div className="flex-1 bg-[#131722] flex flex-col">
      {/* 상단 심볼 정보 */}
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

      {/* 메인 차트 */}
      <div 
        ref={canvasRef}
        className="flex-1 relative cursor-crosshair"
        onClick={handleChartClick}
        onMouseMove={handleMouseMove}
      >
        <ResponsiveContainer width="100%" height="70%">
          <ComposedChart data={chartData} margin={{ top: 10, right: 50, left: 10, bottom: 0 }}>
            <XAxis 
              dataKey="date" 
              stroke="#787b86" 
              tick={{ fill: '#787b86', fontSize: 10 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis 
              stroke="#787b86" 
              tick={{ fill: '#787b86', fontSize: 10 }}
              orientation="right"
              domain={[priceRange.min, priceRange.max]}
              axisLine={false}
              tickLine={false}
            />
            <Line 
              type="monotone" 
              dataKey="close" 
              stroke="#f23645" 
              strokeWidth={2}
              dot={false}
            />
          </ComposedChart>
        </ResponsiveContainer>

        {/* 볼륨 차트 */}
        <ResponsiveContainer width="100%" height="30%">
          <ComposedChart data={chartData} margin={{ top: 0, right: 50, left: 10, bottom: 20 }}>
            <XAxis 
              dataKey="date" 
              stroke="#787b86" 
              tick={{ fill: '#787b86', fontSize: 10 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis 
              stroke="#787b86" 
              tick={{ fill: '#787b86', fontSize: 10 }}
              orientation="right"
              axisLine={false}
              tickLine={false}
            />
            <Bar dataKey="volume">
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.isGreen ? '#089981' : '#f23645'} />
              ))}
            </Bar>
          </ComposedChart>
        </ResponsiveContainer>

        {/* TradingView 로고 */}
        <div className="absolute bottom-24 left-4 flex items-center gap-2 text-white">
          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="white">
            <path d="M4 4h16v3H4V4zm0 5h4v11H4V9zm6 0h4v11h-4V9zm6 0h4v11h-4V9z"/>
          </svg>
          <span className="text-sm">TradingView</span>
        </div>

        {/* 그리기 오버레이 */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          {drawings.map((drawing, idx) => (
            <g key={idx}>{renderDrawing(drawing)}</g>
          ))}
          {currentDrawing && renderDrawing(currentDrawing, true)}
        </svg>

        {/* 도구 안내 */}
        {currentDrawing && !currentDrawing.completed && (
          <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-[#1c1e22] border border-[#2a2e39] rounded px-3 py-2 text-white text-sm">
            Click to add point {currentDrawing.points.length}/
            {currentDrawing.type === 'triangle' ? '3' : 
             currentDrawing.type.includes('parallel') ? '3' : '2'}
          </div>
        )}
      </div>

      {/* 하단 타임프레임 선택 */}
      <div className="h-12 border-t border-[#2a2e39] flex items-center justify-between px-3">
        <div className="flex items-center gap-1">
          {timeframes.map((tf) => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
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

      {/* Pine Editor / Trading Panel 탭 */}
      <div className="h-10 border-t border-[#2a2e39] flex items-center px-3 text-xs text-[#787b86]">
        <button 
          onClick={() => onBottomPanelChange(bottomPanel === 'pine' ? 'none' : 'pine')}
          className={`px-3 py-2 hover:text-white border-b-2 transition-colors ${
            bottomPanel === 'pine' 
              ? 'border-white text-white' 
              : 'border-transparent'
          }`}
        >
          Pine Editor
        </button>
        <button 
          onClick={() => onBottomPanelChange(bottomPanel === 'trading' ? 'none' : 'trading')}
          className={`px-3 py-2 hover:text-white border-b-2 transition-colors ${
            bottomPanel === 'trading' 
              ? 'border-white text-white' 
              : 'border-transparent'
          }`}
        >
          Trading Panel
        </button>
      </div>
    </div>
  );
}

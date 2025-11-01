import { DrawingShape } from '../chart/types';
import { chartValueToPixel, ChartDataPoint } from '../../lib/chartCoordinates';

interface DrawingRendererProps {
  drawings: DrawingShape[];
  currentDrawing: DrawingShape | null;
  chartData: ChartDataPoint[];
  chartRect: DOMRect;
  priceRange: { min: number; max: number };
}

// 그리기 도형 렌더러 컴포넌트
export function DrawingRenderer({ 
  drawings, 
  currentDrawing, 
  chartData, 
  chartRect, 
  priceRange 
}: DrawingRendererProps) {
  const renderDrawing = (drawing: DrawingShape, isPreview: boolean = false) => {
    if (drawing.points.length === 0) return null;

    const pixels = drawing.points.map(point => 
      chartValueToPixel(point, chartData, chartRect, priceRange)
    );

    const opacity = isPreview ? 0.6 : 1;

    // Trend Line, Ray, Arrow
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
            x2={chartRect.width}
            y2={p.y}
            stroke={drawing.color}
            strokeWidth="2"
            strokeDasharray="4 4"
            opacity={opacity}
          />
          <text x={chartRect.width - 60} y={p.y - 5} fill={drawing.color} fontSize="10" opacity={opacity}>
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
          y2={chartRect.height * 0.7}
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
      
      const dx = p2.x - p1.x;
      const dy = p2.y - p1.y;
      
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
    <svg className="absolute inset-0 w-full h-full pointer-events-none">
      {drawings.map((drawing, idx) => (
        <g key={idx}>{renderDrawing(drawing)}</g>
      ))}
      {currentDrawing && renderDrawing(currentDrawing, true)}
    </svg>
  );
}


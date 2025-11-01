import { useState, useRef } from 'react';
import { pixelToChartValue, ChartDataPoint, ChartValue } from '../../lib/chartCoordinates';
import { DrawingShape } from '../chart/types';

interface DrawingHandlerProps {
  activeTool: string;
  onDrawingComplete?: (drawing: DrawingShape) => void;
}

interface UseDrawingHandlerReturn {
  drawings: DrawingShape[];
  currentDrawing: DrawingShape | null;
  canvasRef: React.RefObject<HTMLDivElement>;
  handleChartClick: (e: React.MouseEvent) => void;
  handleMouseMove: (e: React.MouseEvent) => void;
}

// 그리기 핸들러 훅 (로직 분리)
export function useDrawingHandler(
  activeTool: string,
  chartData: ChartDataPoint[],
  priceRange: { min: number; max: number }
): UseDrawingHandlerReturn {
  const [drawings, setDrawings] = useState<DrawingShape[]>([]);
  const [currentDrawing, setCurrentDrawing] = useState<DrawingShape | null>(null);
  const canvasRef = useRef<HTMLDivElement>(null);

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

  const handleChartClick = (e: React.MouseEvent) => {
    if (activeTool === 'cursor' || activeTool === 'text' || activeTool === 'measure' || activeTool === 'lock') return;
    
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

    const requiredPoints = toolPointCounts[activeTool] || 2;

    if (!currentDrawing) {
      setCurrentDrawing({
        type: activeTool,
        points: [chartValue],
        color: '#2962ff',
        completed: false
      });
    } else {
      const newPoints = [...currentDrawing.points, chartValue];
      
      if (newPoints.length >= requiredPoints) {
        setDrawings([...drawings, { ...currentDrawing, points: newPoints, completed: true }]);
        setCurrentDrawing(null);
      } else {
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

    const previewPoints = [...currentDrawing.points, chartValue];
    setCurrentDrawing({ ...currentDrawing, points: previewPoints });
  };

  return {
    drawings,
    currentDrawing,
    canvasRef,
    handleChartClick,
    handleMouseMove
  };
}


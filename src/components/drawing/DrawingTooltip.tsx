import { DrawingShape } from '../chart/types';

interface DrawingTooltipProps {
  currentDrawing: DrawingShape | null;
}

// 그리기 도구 안내 툴팁 컴포넌트
export function DrawingTooltip({ currentDrawing }: DrawingTooltipProps) {
  if (!currentDrawing || currentDrawing.completed) return null;

  const getRequiredPoints = (type: string) => {
    if (type === 'triangle') return '3';
    if (type.includes('parallel')) return '3';
    return '2';
  };

  return (
    <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-[#1c1e22] border border-[#2a2e39] rounded px-3 py-2 text-white text-sm">
      Click to add point {currentDrawing.points.length}/{getRequiredPoints(currentDrawing.type)}
    </div>
  );
}


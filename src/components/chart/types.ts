import { ChartValue } from '../../lib/chartCoordinates';

// 그리기 도형 타입 정의
export interface DrawingShape {
  type: string;
  points: ChartValue[];
  color: string;
  completed: boolean;
}


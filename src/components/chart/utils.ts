import { ChartDataPoint, getPriceRange as getPriceRangeUtil } from '../../lib/chartCoordinates';

// 차트 데이터 생성 유틸리티
export function generateChartData(): ChartDataPoint[] {
  const data: ChartDataPoint[] = [];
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
}

// 가격 범위 계산
export function getPriceRange(chartData: ChartDataPoint[]): { min: number; max: number } {
  return getPriceRangeUtil(chartData);
}


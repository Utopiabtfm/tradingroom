// 차트 좌표와 가격/시간 축 간의 변환 유틸리티

export interface ChartDataPoint {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  isGreen: boolean;
}

export interface ChartCoordinate {
  x: number; // 픽셀 좌표
  y: number; // 픽셀 좌표
}

export interface ChartValue {
  index: number; // 데이터 인덱스
  price: number; // 가격
}

export function pixelToChartValue(
  pixel: ChartCoordinate,
  chartData: ChartDataPoint[],
  chartRect: DOMRect,
  priceRange: { min: number; max: number }
): ChartValue {
  // X축: 픽셀을 데이터 인덱스로 변환
  const chartWidth = chartRect.width;
  const dataPointWidth = chartWidth / chartData.length;
  const index = Math.floor(pixel.x / dataPointWidth);
  const clampedIndex = Math.max(0, Math.min(chartData.length - 1, index));

  // Y축: 픽셀을 가격으로 변환 (Y축은 반전됨)
  const chartHeight = chartRect.height * 0.7; // 차트의 70%가 가격 차트
  const pricePerPixel = (priceRange.max - priceRange.min) / chartHeight;
  const price = priceRange.max - (pixel.y * pricePerPixel);

  return {
    index: clampedIndex,
    price: price
  };
}

export function chartValueToPixel(
  value: ChartValue,
  chartData: ChartDataPoint[],
  chartRect: DOMRect,
  priceRange: { min: number; max: number }
): ChartCoordinate {
  // 데이터 인덱스를 X 픽셀로 변환
  const chartWidth = chartRect.width;
  const dataPointWidth = chartWidth / chartData.length;
  const x = value.index * dataPointWidth + dataPointWidth / 2;

  // 가격을 Y 픽셀로 변환 (Y축은 반전됨)
  const chartHeight = chartRect.height * 0.7;
  const pricePerPixel = (priceRange.max - priceRange.min) / chartHeight;
  const y = (priceRange.max - value.price) / pricePerPixel;

  return { x, y };
}

export function getPriceRange(chartData: ChartDataPoint[]): { min: number; max: number } {
  const prices = chartData.flatMap(d => [d.high, d.low]);
  const min = Math.min(...prices) * 0.95; // 5% 패딩
  const max = Math.max(...prices) * 1.05; // 5% 패딩
  return { min, max };
}

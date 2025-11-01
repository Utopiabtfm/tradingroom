import { ResponsiveContainer, ComposedChart, Line, XAxis, YAxis } from 'recharts';
import { ChartDataPoint } from '../../lib/chartCoordinates';

interface PriceChartProps {
  chartData: ChartDataPoint[];
  priceRange: { min: number; max: number };
}

// 메인 가격 차트 컴포넌트
export function PriceChart({ chartData, priceRange }: PriceChartProps) {
  return (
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
  );
}


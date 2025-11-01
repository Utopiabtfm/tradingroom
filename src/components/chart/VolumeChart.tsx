import { ResponsiveContainer, ComposedChart, Bar, XAxis, YAxis, Cell } from 'recharts';
import { ChartDataPoint } from '../../lib/chartCoordinates';

interface VolumeChartProps {
  chartData: ChartDataPoint[];
}

// 볼륨 차트 컴포넌트
export function VolumeChart({ chartData }: VolumeChartProps) {
  return (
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
  );
}


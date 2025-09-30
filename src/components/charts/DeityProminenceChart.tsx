'use client';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { useMemo } from 'react';
import type { DeityTrends } from '@/lib/types';
import { ChartTooltipContent, ChartContainer, ChartConfig } from '@/components/ui/chart';
import { useTheme } from 'next-themes';

type ChartDataPoint = {
  mandala: string;
  [deity: string]: number | string;
};

const colors = [
    'hsl(var(--chart-1))',
    'hsl(var(--chart-2))',
    'hsl(var(--chart-3))',
    'hsl(var(--chart-4))',
    'hsl(var(--chart-5))',
    'hsl(var(--primary))',
    'hsl(var(--accent))',
];

export default function DeityProminenceChart({ data }: { data: DeityTrends }) {
  const { theme } = useTheme();
  
  const { chartData, deities, chartConfig } = useMemo(() => {
    const deities = Object.keys(data);
    const chartData: ChartDataPoint[] = [];
    const chartConfig: ChartConfig = {};

    deities.forEach((deity, index) => {
      chartConfig[deity] = {
        label: deity,
        color: colors[index % colors.length],
      };
    });

    for (let i = 0; i < 10; i++) {
      const dataPoint: ChartDataPoint = { mandala: `M ${i + 1}` };
      deities.forEach(deity => {
        dataPoint[deity] = data[deity][i];
      });
      chartData.push(dataPoint);
    }
    return { chartData, deities, chartConfig };
  }, [data]);

  return (
    <div className="h-[400px] w-full">
      <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
        <LineChart
          data={chartData}
          margin={{
            top: 5,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border) / 0.5)" />
          <XAxis 
            dataKey="mandala"
            stroke="hsl(var(--foreground) / 0.7)"
            tickLine={false}
            axisLine={false}
           />
          <YAxis 
            stroke="hsl(var(--foreground) / 0.7)"
            tickLine={false}
            axisLine={false}
          />
          <Tooltip 
            content={<ChartTooltipContent />}
            cursor={{ stroke: 'hsl(var(--primary))', strokeWidth: 1, strokeDasharray: '3 3' }}
          />
          <Legend iconType="circle" />
          {deities.map((deity, index) => (
            <Line
              key={deity}
              type="monotone"
              dataKey={deity}
              stroke={colors[index % colors.length]}
              strokeWidth={2}
              dot={{
                r: 4,
                fill: colors[index % colors.length],
                strokeWidth: 2,
                stroke: theme === 'dark' ? 'hsl(var(--background))' : '#fff'
              }}
              activeDot={{ r: 6 }}
            />
          ))}
        </LineChart>
      </ChartContainer>
    </div>
  );
}

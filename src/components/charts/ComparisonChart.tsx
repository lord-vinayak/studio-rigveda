'use client';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import type { MandalaSummary } from '@/lib/types';
import { ChartTooltipContent, ChartContainer, ChartConfig } from '@/components/ui/chart';

type ComparisonChartProps = {
  data: MandalaSummary[];
  dataKey: keyof MandalaSummary;
};

const chartConfig = {
    value: {
        label: 'Value',
        color: 'hsl(var(--primary))',
    },
} satisfies ChartConfig;

export default function ComparisonChart({ data, dataKey }: ComparisonChartProps) {
    const chartData = data.map(m => ({
        name: `M ${m.id}`,
        value: m[dataKey]
    }));

  return (
    <div className="h-[300px] w-full">
      <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
        <BarChart 
            accessibilityLayer
            data={chartData}
            margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
            layout="vertical"
        >
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border) / 0.5)" />
          <XAxis 
            type="number"
            stroke="hsl(var(--foreground) / 0.7)"
            tickLine={false}
            axisLine={false}
          />
          <YAxis 
            type="category"
            dataKey="name"
            stroke="hsl(var(--foreground) / 0.7)"
            tickLine={false}
            axisLine={false}
            width={50}
          />
          <Tooltip
            cursor={{ fill: 'hsl(var(--muted))' }}
            content={<ChartTooltipContent 
                formatter={(value) => `${Number(value).toLocaleString()}`}
            />}
          />
          <Bar dataKey="value" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
        </BarChart>
      </ChartContainer>
    </div>
  );
}

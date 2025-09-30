'use client';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import type { MandalaSummary } from '@/lib/types';
import { ChartTooltipContent } from '@/components/ui/chart';

type ComparisonChartProps = {
  data: MandalaSummary[];
  dataKey: keyof MandalaSummary;
};

export default function ComparisonChart({ data, dataKey }: ComparisonChartProps) {
    const chartData = data.map(m => ({
        name: `M ${m.id}`,
        value: m[dataKey]
    }));

  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart 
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
      </ResponsiveContainer>
    </div>
  );
}

'use client';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useMemo } from 'react';
import { ChartTooltipContent } from '@/components/ui/chart';

type LemmaFrequencyChartProps = {
  data: Record<string, number>;
};

export default function LemmaFrequencyChart({ data }: LemmaFrequencyChartProps) {
  const chartData = useMemo(() => {
    return Object.entries(data).map(([mandalaId, frequency]) => ({
      name: `M ${mandalaId}`,
      frequency: frequency,
    })).sort((a,b) => parseInt(a.name.substring(2)) - parseInt(b.name.substring(2)));
  }, [data]);

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart 
        data={chartData}
        margin={{
            top: 5,
            right: 20,
            left: 0,
            bottom: 5,
        }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border) / 0.5)" />
        <XAxis 
            dataKey="name"
            stroke="hsl(var(--foreground) / 0.7)"
            tickLine={false}
            axisLine={false}
        />
        <YAxis 
            stroke="hsl(var(--foreground) / 0.7)"
            tickLine={false}
            axisLine={false}
            allowDecimals={false}
        />
        <Tooltip
          cursor={{ fill: 'hsl(var(--muted))' }}
          content={<ChartTooltipContent 
            formatter={(value) => `${value} mentions`}
            labelClassName="font-bold"
          />}
        />
        <Bar dataKey="frequency" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

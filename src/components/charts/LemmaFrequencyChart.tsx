'use client';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { useMemo } from 'react';
import { ChartTooltipContent, ChartContainer, ChartConfig } from '@/components/ui/chart';

type LemmaFrequencyChartProps = {
  data: Record<string, number>;
};

const chartConfig = {
  frequency: {
    label: "Frequency",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig;

export default function LemmaFrequencyChart({ data }: LemmaFrequencyChartProps) {
  const chartData = useMemo(() => {
    return Object.entries(data).map(([mandalaId, frequency]) => ({
      name: `M ${mandalaId}`,
      frequency: frequency,
    })).sort((a,b) => parseInt(a.name.substring(2)) - parseInt(b.name.substring(2)));
  }, [data]);

  return (
      <ChartContainer config={chartConfig} className="min-h-[200px] w-full h-full">
        <BarChart 
          accessibilityLayer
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
      </ChartContainer>
  );
}

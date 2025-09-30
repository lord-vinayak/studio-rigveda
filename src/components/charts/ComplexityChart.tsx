'use client';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import type { MandalaSummary } from '@/lib/types';
import { ChartTooltipContent, ChartContainer, ChartConfig } from '@/components/ui/chart';

const chartConfig = {
  "Avg Verses/Hymn": {
    label: "Avg Verses/Hymn",
    color: "hsl(var(--chart-1))",
  },
  "Avg Words/Verse": {
    label: "Avg Words/Verse",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig;


export default function ComplexityChart({ data }: { data: MandalaSummary[] }) {
    const chartData = data.map(m => ({
        name: `M ${m.id}`,
        "Avg Verses/Hymn": m.avg_verses_per_hymn.toFixed(1),
        "Avg Words/Verse": m.avg_words_per_verse.toFixed(1),
    }));

  return (
    <div className="h-[400px] w-full">
      <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
        <BarChart 
            accessibilityLayer
            data={chartData}
            margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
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
            content={<ChartTooltipContent />}
          />
          <Legend />
          <Bar dataKey="Avg Verses/Hymn" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} />
          <Bar dataKey="Avg Words/Verse" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ChartContainer>
    </div>
  );
}

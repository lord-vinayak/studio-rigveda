'use client';
import { Area, AreaChart, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';
import type { MandalaSummary } from '@/lib/types';
import { ChartTooltipContent, ChartContainer, ChartConfig } from '@/components/ui/chart';

type VocabularyChartProps = {
  data: MandalaSummary[];
};

const chartConfig = {
  vocabSize: {
    label: "Vocabulary Size",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig;

export default function VocabularyChart({ data }: VocabularyChartProps) {
  const chartData = data.map((mandala) => ({
    name: `M ${mandala.id}`,
    vocabSize: mandala.vocab_size,
  }));

  return (
    <div className="h-[350px] w-full">
      <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
        <AreaChart
          accessibilityLayer
          data={chartData}
          margin={{
            top: 5,
            right: 20,
            left: 10,
            bottom: 5,
          }}
        >
          <defs>
            <linearGradient id="colorVocab" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8} />
              <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
            </linearGradient>
          </defs>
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
            tickFormatter={(value) => `${Number(value) / 1000}k`}
          />
          <Tooltip
            cursor={{ stroke: 'hsl(var(--primary))', strokeWidth: 1, strokeDasharray: '3 3' }}
            content={<ChartTooltipContent
              formatter={(value) => [`${Number(value).toLocaleString()} unique words`, null]}
              labelClassName="font-bold"
            />}
          />
          <Area type="monotone" dataKey="vocabSize" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorVocab)" />
        </AreaChart>
      </ChartContainer>
    </div>
  );
}

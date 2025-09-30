'use client';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { useMemo, useState } from 'react';
import { GrammaticalTrends } from '@/lib/types';
import { ChartTooltipContent, ChartContainer, ChartConfig } from '@/components/ui/chart';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const chartConfig = {
  case: { label: "Case", color: "hsl(var(--chart-1))" },
  nominative: { label: "Nominative", color: "hsl(var(--chart-1))" },
  accusative: { label: "Accusative", color: "hsl(var(--chart-2))" },
  genitive: { label: "Genitive", color: "hsl(var(--chart-3))" },
  tense: { label: "Tense", color: "hsl(var(--chart-4))" },
  present: { label: "Present", color: "hsl(var(--chart-4))" },
  aorist: { label: "Aorist", color: "hsl(var(--chart-5))" },
  perfect: { label: "Perfect", color: "hsl(var(--primary))" },
} satisfies ChartConfig;

export default function GrammarChart({ data }: { data: GrammaticalTrends }) {
  const [feature, setFeature] = useState<'case' | 'tense'>('case');

  const { chartData, keys } = useMemo(() => {
    const keys = Object.keys(data['1']).filter(k => k.startsWith(feature));
    const chartData = Object.entries(data).map(([mandalaId, features]) => {
      const point: { [key: string]: number | string } = { name: `M ${mandalaId}` };
      keys.forEach(key => {
        point[key.split(':')[1]] = features[key];
      });
      return point;
    });
    return { chartData, keys: keys.map(k => k.split(':')[1]) };
  }, [data, feature]);

  return (
    <div className='space-y-4'>
        <div className='flex justify-end'>
            <Select value={feature} onValueChange={(value: 'case' | 'tense') => setFeature(value)}>
                <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Select a feature" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="case">Case</SelectItem>
                    <SelectItem value="tense">Tense</SelectItem>
                </SelectContent>
            </Select>
        </div>
        <div className="h-[400px] w-full">
        <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
            <BarChart
                accessibilityLayer
                data={chartData}
                margin={{ top: 5, right: 20, left: 0, bottom: 5, }}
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
            />
            <Tooltip
                content={<ChartTooltipContent />}
                cursor={{ fill: 'hsl(var(--muted))' }}
            />
            <Legend wrapperStyle={{ textTransform: 'capitalize' }} />
            {keys.map((key) => (
                <Bar 
                    key={key} 
                    dataKey={key} 
                    stackId="a" 
                    fill={`var(--color-${key})`}
                    radius={[4, 4, 0, 0]}
                />
            ))}
            </BarChart>
        </ChartContainer>
        </div>
    </div>
  );
}

'use client';
import { Area, AreaChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import type { MandalaSummary } from '@/lib/types';
import { ChartTooltipContent } from '@/components/ui/chart';

type VocabularyChartProps = {
  data: MandalaSummary[];
};

export default function VocabularyChart({ data }: VocabularyChartProps) {
  const chartData = data.map((mandala) => ({
    name: `M ${mandala.id}`,
    vocabSize: mandala.vocab_size,
  }));

  return (
    <div className="h-[350px] w-full">
        <ResponsiveContainer width="100%" height="100%">
            <AreaChart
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
                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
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
                    tickFormatter={(value) => `${value / 1000}k`}
                />
                <Tooltip
                    cursor={{ stroke: 'hsl(var(--primary))', strokeWidth: 1, strokeDasharray: '3 3' }}
                    content={<ChartTooltipContent 
                        formatter={(value, name) => [`${value.toLocaleString()} unique words`, null]}
                        labelClassName="font-bold"
                    />}
                    
                />
                <Area type="monotone" dataKey="vocabSize" stroke="hsl(var(--primary))" fillOpacity={1} fill="url(#colorVocab)" />
            </AreaChart>
        </ResponsiveContainer>
    </div>
  );
}

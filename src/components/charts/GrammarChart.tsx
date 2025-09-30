'use client';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import { useMemo, useState } from 'react';
import { GrammaticalTrends } from '@/lib/types';
import { ChartTooltipContent } from '@/components/ui/chart';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const colors = {
  case: ['hsl(var(--chart-1))', 'hsl(var(--chart-2))', 'hsl(var(--chart-3))'],
  tense: ['hsl(var(--chart-4))', 'hsl(var(--chart-5))', 'hsl(var(--primary))']
};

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
        <ResponsiveContainer width="100%" height="100%">
            <BarChart 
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
            {keys.map((key, index) => (
                <Bar 
                    key={key} 
                    dataKey={key} 
                    stackId="a" 
                    fill={colors[feature][index % colors[feature].length]} 
                    radius={[4, 4, 0, 0]}
                />
            ))}
            </BarChart>
        </ResponsiveContainer>
        </div>
    </div>
  );
}

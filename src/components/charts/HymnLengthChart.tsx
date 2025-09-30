'use client';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { useMemo, useState } from 'react';
import { HymnLengthDistribution } from '@/lib/types';
import { ChartTooltipContent, ChartContainer, ChartConfig } from '@/components/ui/chart';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';


const chartConfig = {
    count: {
        label: 'Hymns',
        color: 'hsl(var(--chart-4))',
    },
} satisfies ChartConfig;

export default function HymnLengthChart({ data }: { data: HymnLengthDistribution }) {
    const [selectedMandala, setSelectedMandala] = useState('1');

    const chartData = useMemo(() => {
        const lengths = data[selectedMandala] || [];
        const distribution = lengths.reduce((acc, length) => {
            acc[length] = (acc[length] || 0) + 1;
            return acc;
        }, {} as Record<number, number>);

        return Object.entries(distribution).map(([length, count]) => ({
            length: parseInt(length),
            count,
        })).sort((a,b) => a.length - b.length);
    }, [data, selectedMandala]);

  return (
    <div className="space-y-4">
        <div className='flex justify-end'>
            <Select value={selectedMandala} onValueChange={setSelectedMandala}>
                <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Select a Mandala" />
                </SelectTrigger>
                <SelectContent>
                    {Object.keys(data).map(id => (
                        <SelectItem key={id} value={id}>Mandala {id}</SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
        <div className="h-[400px] w-full">
            <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
                <BarChart 
                    accessibilityLayer
                    data={chartData}
                    margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
                >
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border) / 0.5)" />
                <XAxis 
                    dataKey="length"
                    name='Verse Count'
                    stroke="hsl(var(--foreground) / 0.7)"
                    tickLine={false}
                    axisLine={false}
                />
                <YAxis 
                    dataKey="count"
                    name='Number of Hymns'
                    stroke="hsl(var(--foreground) / 0.7)"
                    tickLine={false}
                    axisLine={false}
                    allowDecimals={false}
                />
                <Tooltip
                    cursor={{ fill: 'hsl(var(--muted))' }}
                    content={<ChartTooltipContent 
                        formatter={(value, name) => [value, name === 'count' ? 'Hymns' : 'Verses']}
                        labelFormatter={(label) => `${label} Verses`}
                    />}
                />
                <Bar dataKey="count" fill="hsl(var(--chart-4))" radius={[4, 4, 0, 0]} />
                </BarChart>
            </ChartContainer>
        </div>
    </div>
  );
}

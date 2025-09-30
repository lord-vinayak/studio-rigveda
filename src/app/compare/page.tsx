'use client';
import { useState, useEffect, useMemo } from 'react';
import { PageWrapper } from "@/components/layout/PageWrapper";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import ComparisonChart from '@/components/charts/ComparisonChart';
import { fetchClientMandalaSummary } from '@/lib/client-data';
import { MandalaSummary } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

export default function ComparePage() {
    const [allMandalas, setAllMandalas] = useState<MandalaSummary[]>([]);
    const [selectedMandalas, setSelectedMandalas] = useState<number[]>([1, 10]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadData() {
            setLoading(true);
            const data = await fetchClientMandalaSummary();
            setAllMandalas(data);
            setLoading(false);
        }
        loadData();
    }, []);

    const handleCheckboxChange = (mandalaId: number) => {
        setSelectedMandalas(prev =>
            prev.includes(mandalaId)
                ? prev.filter(id => id !== mandalaId)
                : [...prev, mandalaId]
        );
    };

    const comparisonData = useMemo(() => {
        return allMandalas.filter(m => selectedMandalas.includes(m.id))
                         .sort((a, b) => a.id - b.id);
    }, [allMandalas, selectedMandalas]);

    const metrics = [
        { key: 'verse_count', label: 'Verse Count' },
        { key: 'hymn_count', label: 'Hymn Count' },
        { key: 'vocab_size', label: 'Vocabulary Size' },
        { key: 'metrical_diversity', label: 'Metrical Diversity' }
    ];

    return (
        <PageWrapper>
            <div className="container mx-auto px-4 py-8">
                <section className="mb-8">
                    <h1 className="text-4xl md:text-5xl font-headline font-bold mb-2">Compare Mandalas</h1>
                    <p className="text-lg text-muted-foreground max-w-3xl">
                        Select two or more Mandalas to compare their statistical properties.
                    </p>
                </section>

                <div className="grid md:grid-cols-12 gap-8">
                    <div className="md:col-span-3">
                        <Card className="bg-card/50 backdrop-blur-sm sticky top-20">
                            <CardHeader>
                                <CardTitle>Select Mandalas</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                {loading ? (
                                    Array.from({ length: 10 }).map((_, i) => <Skeleton key={i} className="h-6 w-full" />)
                                ) : (
                                    allMandalas.map(mandala => (
                                        <div key={mandala.id} className="flex items-center space-x-2">
                                            <Checkbox
                                                id={`mandala-${mandala.id}`}
                                                checked={selectedMandalas.includes(mandala.id)}
                                                onCheckedChange={() => handleCheckboxChange(mandala.id)}
                                            />
                                            <label
                                                htmlFor={`mandala-${mandala.id}`}
                                                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                            >
                                                {mandala.title}
                                            </label>
                                        </div>
                                    ))
                                )}
                            </CardContent>
                        </Card>
                    </div>

                    <div className="md:col-span-9 space-y-8">
                        {comparisonData.length < 1 ? (
                            <Card className="flex items-center justify-center h-96 bg-card/50 backdrop-blur-sm">
                                <p className="text-muted-foreground">Please select at least one Mandala to see the comparison.</p>
                            </Card>
                        ) : metrics.map(metric => (
                            <Card key={metric.key} className="bg-card/50 backdrop-blur-sm">
                                <CardHeader>
                                    <CardTitle>{metric.label}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <ComparisonChart data={comparisonData} dataKey={metric.key as keyof MandalaSummary} />
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>
        </PageWrapper>
    );
}

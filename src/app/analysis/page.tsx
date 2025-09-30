import { PageWrapper } from "@/components/layout/PageWrapper";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { fetchDeityTrends, fetchGrammaticalTrends, fetchHymnLengthDistribution, fetchMandalaSummary, fetchCulturalData } from "@/lib/data";
import DeityProminenceChart from "@/components/charts/DeityProminenceChart";
import LemmaAnalyzer from "@/components/LemmaAnalyzer";
import GrammarChart from "@/components/charts/GrammarChart";
import HymnLengthChart from "@/components/charts/HymnLengthChart";
import ComplexityChart from "@/components/charts/ComplexityChart";
import CulturalReferences from "@/components/CulturalReferences";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";


export const dynamic = 'force-static';

export default async function AnalysisPage() {
    const [deityTrends, grammaticalTrends, hymnLengthDist, mandalaSummary, culturalData] = await Promise.all([
        fetchDeityTrends(),
        fetchGrammaticalTrends(),
        fetchHymnLengthDistribution(),
        fetchMandalaSummary(),
        fetchCulturalData()
    ]);

    const renderChartOrError = (data: any, ChartComponent: React.ComponentType<any>, props = {}) => {
        const isEmpty = !data || (Array.isArray(data) ? data.length === 0 : Object.keys(data).length === 0);
        if (isEmpty) {
            return (
                <Alert variant="destructive">
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>
                        Could not load chart data. The data source may be unavailable or empty.
                    </AlertDescription>
                </Alert>
            );
        }
        return <ChartComponent data={data} {...props} />;
    };

    return (
        <PageWrapper>
            <div className="container mx-auto px-4 py-8">
                <section className="mb-8">
                    <h1 className="text-4xl md:text-5xl font-headline font-bold mb-2">Analysis Dashboard</h1>
                    <p className="text-lg text-muted-foreground max-w-3xl">
                        Visualize trends and patterns across the Rig Veda's ten Mandalas.
                    </p>
                </section>

                <Tabs defaultValue="deities" className="w-full">
                    <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 lg:grid-cols-6 mb-6">
                        <TabsTrigger value="deities">Deities</TabsTrigger>
                        <TabsTrigger value="lemma">Lemma</TabsTrigger>
                        <TabsTrigger value="grammar">Grammar</TabsTrigger>
                        <TabsTrigger value="structure">Structure</TabsTrigger>
                        <TabsTrigger value="hymn-length">Hymn Length</TabsTrigger>
                         <TabsTrigger value="cultural">Culture</TabsTrigger>
                    </TabsList>
                    
                    <TabsContent value="deities">
                        <Card className="bg-card/50 backdrop-blur-sm">
                            <CardHeader>
                                <CardTitle>Deity Prominence Over Time</CardTitle>
                                <CardDescription>Frequency of major deities mentioned across the Mandalas.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                {renderChartOrError(deityTrends, DeityProminenceChart)}
                            </CardContent>
                        </Card>
                    </TabsContent>
                    <TabsContent value="lemma">
                        <Card className="bg-card/50 backdrop-blur-sm">
                            <CardHeader>
                                <CardTitle>Lemma Frequency Analyzer</CardTitle>
                                <CardDescription>Analyze the frequency of any lemma (word) across the Mandalas using AI.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <LemmaAnalyzer />
                            </CardContent>
                        </Card>
                    </TabsContent>
                    <TabsContent value="grammar">
                        <Card className="bg-card/50 backdrop-blur-sm">
                            <CardHeader>
                                <CardTitle>Grammatical Feature Trends</CardTitle>
                                <CardDescription>Distribution of grammatical features like cases and tenses.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                {renderChartOrError(grammaticalTrends, GrammarChart)}
                            </CardContent>
                        </Card>
                    </TabsContent>
                    <TabsContent value="structure">
                        <Card className="bg-card/50 backdrop-blur-sm">
                            <CardHeader>
                                <CardTitle>Structural Complexity</CardTitle>
                                <CardDescription>Comparison of average verses per hymn and words per verse.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                {renderChartOrError(mandalaSummary, ComplexityChart)}
                            </CardContent>
                        </Card>
                    </TabsContent>
                     <TabsContent value="hymn-length">
                        <Card className="bg-card/50 backdrop-blur-sm">
                            <CardHeader>
                                <CardTitle>Hymn Length Distribution</CardTitle>
                                <CardDescription>Shows the distribution of hymn lengths (number of verses) for each Mandala.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                {renderChartOrError(hymnLengthDist, HymnLengthChart)}
                            </CardContent>
                        </Card>
                    </TabsContent>
                    <TabsContent value="cultural">
                        <Card className="bg-card/50 backdrop-blur-sm">
                            <CardHeader>
                                <CardTitle>Cultural References</CardTitle>
                                <CardDescription>Mentions of tribes, rivers, and places within the Rig Veda.</CardDescription>
                            </CardHeader>
                            <CardContent>
                                {renderChartOrError(culturalData, CulturalReferences)}
                            </CardContent>
                        </Card>
                    </TabsContent>
                </Tabs>
            </div>
        </PageWrapper>
    );
}
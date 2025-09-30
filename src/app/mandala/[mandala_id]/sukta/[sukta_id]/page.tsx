import { fetchVerseDetail, fetchSuktaSummary } from "@/lib/data";
import { PageWrapper } from "@/components/layout/PageWrapper";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

type VerseViewParams = {
  params: {
    mandala_id: string;
    sukta_id: string;
  };
};

// This page will be dynamically rendered as we don't have all verse files.
// export const dynamic = 'force-dynamic';

export default async function VerseView({ params }: VerseViewParams) {
  const { mandala_id, sukta_id } = params;
  const [verseData, suktaSummaryData] = await Promise.all([
      fetchVerseDetail(mandala_id, sukta_id),
      fetchSuktaSummary(mandala_id)
  ]);
  
  const currentSukta = suktaSummaryData.find(s => s.id.toString() === sukta_id);

  if (!currentSukta) {
    return (
      <PageWrapper>
        <div className="container mx-auto px-4 py-8 text-center">
          <h1 className="text-4xl font-bold">Hymn not found.</h1>
          <Link href={`/mandala/${mandala_id}`}>
            <Button className="mt-4">Back to Mandala {mandala_id}</Button>
          </Link>
        </div>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
            <Link href={`/mandala/${mandala_id}`} className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors mb-4">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Mandala {mandala_id}
            </Link>
            <h1 className="text-4xl md:text-5xl font-headline font-bold mb-2">
                {currentSukta.title}
            </h1>
            <p className="text-lg text-muted-foreground">
                To {currentSukta.main_deity} &bull; {currentSukta.verse_count} verses
            </p>
        </div>

        {verseData.length > 0 ? (
             <Card className="bg-card/50 backdrop-blur-sm">
                <CardContent className="p-6">
                    {verseData.map((verse, index) => (
                        <div key={verse.id}>
                            <div className="grid md:grid-cols-12 gap-6 items-start">
                                <div className="md:col-span-1 text-3xl font-headline text-primary/70">{verse.id}</div>
                                <div className="md:col-span-11">
                                <Tabs defaultValue="translation" className="w-full">
                                    <TabsList className="grid w-full grid-cols-3 mb-4">
                                        <TabsTrigger value="translation">Translation</TabsTrigger>
                                        <TabsTrigger value="sanskrit">Sanskrit</TabsTrigger>
                                        <TabsTrigger value="grammar">Grammar</TabsTrigger>
                                    </TabsList>
                                    <TabsContent value="translation">
                                        <p className="text-lg leading-relaxed italic">"{verse.translation}"</p>
                                    </TabsContent>
                                    <TabsContent value="sanskrit">
                                        <p className="text-lg leading-relaxed font-body">{verse.sanskrit_text}</p>
                                    </TabsContent>
                                    <TabsContent value="grammar">
                                        <p className="text-sm text-muted-foreground">Meter: {verse.meter}</p>
                                        {/* A full grammar analysis would go here */}
                                    </TabsContent>
                                </Tabs>
                                </div>
                            </div>
                            {index < verseData.length - 1 && <Separator className="my-8" />}
                        </div>
                    ))}
                </CardContent>
             </Card>
        ) : (
            <Card>
                <CardContent className="p-8 text-center">
                    <p className="text-muted-foreground">Verse data for this hymn is not yet available.</p>
                </CardContent>
            </Card>
        )}
      </div>
    </PageWrapper>
  );
}

import { fetchSuktaSummary, fetchMandalaSummary } from "@/lib/data";
import { SuktaSummary, MandalaSummary } from "@/lib/types";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { SuktaCard } from "@/components/SuktaCard";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

type SuktaViewParams = {
  params: {
    id: string;
  };
};

export async function generateStaticParams() {
  const mandalas = await fetchMandalaSummary();
  return mandalas.map((mandala) => ({
    id: mandala.id.toString(),
  }));
}

export default async function SuktaView({ params }: SuktaViewParams) {
  const mandalaId = params.id;
  const [suktaData, allMandalaData] = await Promise.all([
    fetchSuktaSummary(mandalaId),
    fetchMandalaSummary()
  ]);

  const currentMandala = allMandalaData.find(m => m.id.toString() === mandalaId);
  
  if (!currentMandala) {
    return (
      <PageWrapper>
        <div className="container mx-auto px-4 py-8 text-center">
          <h1 className="text-4xl font-bold">Mandala not found.</h1>
          <Link href="/">
            <Button className="mt-4">Back to Home</Button>
          </Link>
        </div>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
            <Link href="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors mb-4">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to All Mandalas
            </Link>
            <h1 className="text-4xl md:text-5xl font-headline font-bold mb-2">
                {currentMandala.title}
            </h1>
            <p className="text-lg text-muted-foreground">
                Discover the {currentMandala.hymn_count} hymns (Suktas) within this book.
            </p>
        </div>

        {suktaData.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {suktaData.map((sukta) => (
              <SuktaCard key={sukta.id} sukta={sukta} mandalaId={mandalaId} />
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="p-8 text-center">
                <p className="text-muted-foreground">Hymn data for this Mandala is not yet available.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </PageWrapper>
  );
}

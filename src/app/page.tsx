import { PageWrapper } from "@/components/layout/PageWrapper";
import { MandalaCard } from "@/components/MandalaCard";
import VocabularyChart from "@/components/charts/VocabularyChart";
import { fetchMandalaSummary } from "@/lib/data";
import type { MandalaSummary } from "@/lib/types";

export default async function Home() {
  const mandalaData: MandalaSummary[] = await fetchMandalaSummary();

  return (
    <PageWrapper>
      <div className="container mx-auto px-4 py-8">
        <section className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-headline font-bold mb-2">The Ten Mandalas</h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Explore the foundational books of the Rig Veda. Each Mandala is a collection of hymns with its own unique characteristics. Click a card to dive deeper.
          </p>
        </section>
        
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 mb-16">
          {mandalaData.map((mandala) => (
            <MandalaCard key={mandala.id} mandala={mandala} />
          ))}
        </section>

        <section className="mb-12">
           <h2 className="text-3xl font-headline font-bold text-center mb-8">Vocabulary Growth Across Mandalas</h2>
           <div className="bg-card/80 backdrop-blur-sm rounded-lg shadow-lg p-4 border">
             <VocabularyChart data={mandalaData} />
           </div>
        </section>
      </div>
    </PageWrapper>
  );
}

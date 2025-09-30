import Link from 'next/link';
import type { MandalaSummary } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { BookOpen, Users, BarChart3, Feather } from 'lucide-react';

type MandalaCardProps = {
  mandala: MandalaSummary;
};

export function MandalaCard({ mandala }: MandalaCardProps) {
  return (
    <Link href={`/mandala/${mandala.id}`} className="group block">
      <Card className="h-full transition-all duration-300 ease-in-out hover:shadow-lg hover:border-primary/50 hover:-translate-y-1 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="font-headline text-2xl group-hover:text-primary transition-colors">
            {mandala.title}
          </CardTitle>
          <CardDescription>
            {mandala.dominant_deities.slice(0, 2).join(', ')} & more
          </CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <BookOpen className="h-4 w-4" />
            <span>{mandala.hymn_count} Hymns</span>
          </div>
          <div className="flex items-center gap-2">
            <Feather className="h-4 w-4" />
            <span>{mandala.verse_count} Verses</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            <span>{mandala.vocab_size} Words</span>
          </div>
          <div className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4" />
            <span>{mandala.metrical_diversity} Meters</span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

import Link from 'next/link';
import type { SuktaSummary } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Feather, Hash, Shield } from 'lucide-react';

type SuktaCardProps = {
  sukta: SuktaSummary;
  mandalaId: string;
};

export function SuktaCard({ sukta, mandalaId }: SuktaCardProps) {
  return (
    <Link href={`/mandala/${mandalaId}/sukta/${sukta.id}`} className="group block">
      <Card className="h-full transition-all duration-300 ease-in-out hover:shadow-md hover:border-primary/30 hover:-translate-y-0.5 bg-card/50 backdrop-blur-sm">
        <CardContent className="p-4">
          <h3 className="font-headline text-lg font-semibold group-hover:text-primary transition-colors truncate">
            {sukta.title}
          </h3>
          <div className="mt-2 space-y-1 text-xs text-muted-foreground">
            <div className="flex items-center gap-2">
              <Shield className="h-3 w-3" />
              <span>Deity: {sukta.main_deity}</span>
            </div>
            <div className="flex items-center gap-2">
              <Feather className="h-3 w-3" />
              <span>{sukta.verse_count} Verses</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

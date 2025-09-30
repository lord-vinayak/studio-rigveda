import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CulturalData, CulturalReference } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { MapPin, Waves, Users } from "lucide-react";

function ReferenceList({ items, icon }: { items: CulturalReference[], icon: React.ReactNode }) {
    return (
        <div className="space-y-4">
            {items.map(item => (
                <div key={item.name} className="flex items-start justify-between p-3 rounded-lg hover:bg-muted/50">
                    <div>
                        <div className="flex items-center gap-3">
                            <span className="text-primary">{icon}</span>
                            <h4 className="font-semibold">{item.name}</h4>
                        </div>
                        {item.description && <p className="text-sm text-muted-foreground ml-9">{item.description}</p>}
                    </div>
                    <div className="flex flex-wrap gap-1 justify-end shrink-0 ml-4">
                        <span className="text-xs text-muted-foreground mr-2 mt-1">Found in M:</span>
                        {item.mentions.map(mandalaId => (
                            <Badge key={mandalaId} variant="secondary" className="font-mono">{mandalaId}</Badge>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}

export default function CulturalReferences({ data }: { data: CulturalData }) {
  return (
    <Tabs defaultValue="rivers" className="w-full">
        <TabsList className="grid w-full grid-cols-3 mb-4">
            <TabsTrigger value="rivers"><Waves className="w-4 h-4 mr-2" />Rivers</TabsTrigger>
            <TabsTrigger value="tribes"><Users className="w-4 h-4 mr-2" />Tribes</TabsTrigger>
            <TabsTrigger value="places"><MapPin className="w-4 h-4 mr-2" />Places</TabsTrigger>
        </TabsList>
        <TabsContent value="rivers">
            <ReferenceList items={data.rivers} icon={<Waves className="w-5 h-5" />} />
        </TabsContent>
        <TabsContent value="tribes">
            <ReferenceList items={data.tribes} icon={<Users className="w-5 h-5" />} />
        </TabsContent>
        <TabsContent value="places">
            <ReferenceList items={data.places} icon={<MapPin className="w-5 h-5" />} />
        </TabsContent>
    </Tabs>
  );
}

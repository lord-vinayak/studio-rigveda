'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { useEffect, useRef } from 'react';
import { getLemmaFrequency, type LemmaState } from '@/actions/lemma';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, Loader2 } from 'lucide-react';
import LemmaFrequencyChart from '@/components/charts/LemmaFrequencyChart';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" disabled={pending}>
            {pending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Search className="mr-2 h-4 w-4" />}
            Analyze
        </Button>
    );
}

const initialState: LemmaState = {
    data: null,
    error: null,
    lemma: null
};

export default function LemmaAnalyzer() {
    const [state, formAction] = useFormState(getLemmaFrequency, initialState);
    const { toast } = useToast();
    const formRef = useRef<HTMLFormElement>(null);

    useEffect(() => {
        if (state.error) {
            toast({
                variant: 'destructive',
                title: 'Analysis Error',
                description: state.error,
            });
        }
    }, [state.error, toast]);
    
    return (
        <div className="space-y-6">
            <form ref={formRef} action={formAction} className="flex items-center gap-2">
                <Input
                    name="lemma"
                    placeholder="e.g., áyas, sóma, rájan..."
                    className="max-w-xs"
                    defaultValue="ágni"
                />
                <SubmitButton />
            </form>
            
            {state.data && state.lemma && (
                <div className="mt-6">
                    <h3 className="font-headline text-2xl mb-4">
                        Frequency of <span className="text-primary font-bold">'{state.lemma}'</span>
                    </h3>
                    <div className="h-[350px] w-full">
                        <LemmaFrequencyChart data={state.data} />
                    </div>
                </div>
            )}

            {!state.data && !state.error && !state.lemma && (
                 <Alert>
                    <Search className="h-4 w-4" />
                    <AlertTitle>Start Your Analysis</AlertTitle>
                    <AlertDescription>
                        Enter a Sanskrit lemma in the search bar to see its frequency distribution across the Rig Veda's Mandalas.
                    </AlertDescription>
                </Alert>
            )}
        </div>
    );
}

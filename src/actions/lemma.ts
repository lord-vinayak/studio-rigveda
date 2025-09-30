'use server';

import { analyzeLemmaFrequency } from "@/ai/flows/lemma-frequency-analysis";

export type LemmaState = {
    data: Record<string, number> | null;
    error: string | null;
    lemma: string | null;
}

export async function getLemmaFrequency(
    prevState: LemmaState, 
    formData: FormData
): Promise<LemmaState> {
    const lemma = formData.get('lemma') as string;

    if (!lemma || lemma.trim() === '') {
        return { data: null, error: 'Please enter a lemma.', lemma: null };
    }

    try {
        const result = await analyzeLemmaFrequency({ lemma });
        return { data: result, error: null, lemma };
    } catch (e) {
        console.error(e);
        const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
        return { data: null, error: `Failed to analyze lemma: ${errorMessage}`, lemma };
    }
}

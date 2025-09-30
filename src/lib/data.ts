import {
  MandalaSummary,
  SuktaSummary,
  VerseDetail,
  DeityTrends,
  KeywordTrends,
  GrammaticalTrends,
  HymnLengthDistribution,
  CulturalData,
} from './types';

async function fetchData<T>(path: string): Promise<T> {
  try {
    // Fetch from the public/data directory
    const response = await fetch(`/data/${path}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch /data/${path}: ${response.statusText}`);
    }
    return await response.json();
  } catch (error) {
    console.error(`Error fetching data from /data/${path}:`, error);
    // Return a default or empty state to prevent crashes
    // Use an empty object for objects and an empty array for arrays.
    // The calling code should handle this empty state.
    if (path.includes('summary') || path.includes('distribution') || path.includes('cultural')) {
        return [] as T;
    }
    return {} as T; 
  }
}

export const fetchMandalaSummary = () => fetchData<MandalaSummary[]>('mandala_summary.json');

export const fetchSuktaSummary = (mandalaId: string | number) => fetchData<SuktaSummary[]>(`sukta_summary_${mandalaId}.json`);

export const fetchVerseDetail = (mandalaId: string | number, suktaId: string | number) => fetchData<VerseDetail[]>(`verse_detail_${mandalaId}_${suktaId}.json`);

export const fetchDeityTrends = () => fetchData<DeityTrends>('deity_trends.json');

export const fetchKeywordTrends = () => fetchData<KeywordTrends>('keyword_trends.json');

export const fetchGrammaticalTrends = () => fetchData<GrammaticalTrends>('grammatical_trends.json');

export const fetchHymnLengthDistribution = () => fetchData<HymnLengthDistribution>('hymn_length_distribution.json');

export const fetchCulturalData = () => fetchData<CulturalData>('cultural_references.json');

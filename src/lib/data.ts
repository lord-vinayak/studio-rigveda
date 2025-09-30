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
import fs from 'fs/promises';
import path from 'path';

async function fetchData<T>(filePath: string): Promise<T> {
  try {
    // Because this function can run on the server, we read from the filesystem directly.
    // The path is relative to the project root.
    const fullPath = path.join(process.cwd(), 'public', 'data', filePath);
    const fileContent = await fs.readFile(fullPath, 'utf-8');
    return JSON.parse(fileContent);
  } catch (error) {
    console.error(`Error fetching data from /data/${filePath}:`, error);
    // Return a default or empty state to prevent crashes
    // The calling code should handle this empty state.
    if (filePath.includes('summary') || filePath.includes('distribution') || filePath.includes('cultural')) {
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
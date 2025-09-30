export type MandalaSummary = {
  id: number;
  title: string;
  verse_count: number;
  hymn_count: number;
  vocab_size: number;
  dominant_deities: string[];
  metrical_diversity: number;
  avg_verses_per_hymn: number;
  avg_words_per_verse: number;
};

export type SuktaSummary = {
  id: number;
  title: string;
  verse_count: number;
  main_deity: string;
  unique_words: number;
};

export type VerseDetail = {
  id: number;
  sanskrit_text: string;
  translation: string;
  meter: string;
  grammar: { word: string; analysis: string }[];
};

export type DeityTrends = {
  [deity: string]: number[];
};

export type KeywordTrends = {
    [keyword: string]: number[];
};

export type GrammaticalTrends = {
    [mandalaId: string]: {
        [feature: string]: number;
    }
};

export type HymnLengthDistribution = {
    [mandalaId: string]: number[];
};

export type CulturalReference = {
    name: string;
    mentions: number[];
    description?: string;
};

export type CulturalData = {
    tribes: CulturalReference[];
    rivers: CulturalReference[];
    places: CulturalReference[];
};

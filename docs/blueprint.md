# **App Name**: Vedic Time Machine

## Core Features:

- Mandala Grid View: Displays a grid of clickable cards, each representing a Mandala with key summary stats (verse count, hymn count, etc.) from `mandala_summary.json`. Clicking a Mandala navigates to its Sukta view.
- Sukta List/Bar Chart View: Presents the hymns (Suktas) of a selected Mandala, either as a list or as a bar chart visualizing `sukta_summary_MANDALA_ID.json` data. Selecting a Sukta leads to the Verse view.
- Verse Detail View: Offers a detailed display of individual verses, incorporating 'Sanskrit Text', 'Translation', and 'Grammatical Analysis' tabs, populated from `verse_detail_...json`.
- Mandala Comparison: Enables side-by-side statistical comparisons of selected Mandalas using grouped bar charts for vocabulary, hymn count, etc., based on `mandala_summary.json`.
- Vocabulary Trajectory: Graphs vocabulary size across all Mandalas using data from `mandala_summary.json` to show trends in lexical diversity.
- Deity Prominence Tracker: Presents a multi-line chart tracking the prominence (frequency) of major deities across the Mandalas using data from `deity_trends.json`.
- Lemma Frequency Analyzer: Provides a search tool; after entering a lemma, the app uses `keyword_trends.json` data to display its frequency across Mandalas via a bar chart. The LLM tool may incorporate lemmas into the current list of cultural references to keep the knowledge base fresh

## Style Guidelines:

- Primary background color: Parchment (#F5F5DC) for a warm, manuscript-like feel.
- Primary accent color: Deep saffron (#FF9933) for interactive elements.
- Secondary accent color: Dignified maroon (#800000) for highlights.
- Text color: Dark earthy brown (#36454F) for legibility.
- Headings: 'Lora', a serif font, for headings. Classification: serif
- Body Text & UI: 'Noto Sans' for body text and UI labels. Classification: sans-serif
- Smooth transitions with Framer Motion to zoom into content on navigation between Mandala, Sukta, and Verse views.
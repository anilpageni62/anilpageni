export type SlideType =
  | 'title'
  | 'roadmap'
  | 'objectives'
  | 'definition'
  | 'smartart'
  | 'photo-showcase'
  | 'comparison-table'
  | 'pros-cons'
  | 'sketch'
  | 'formula'
  | 'worked-example'
  | 'misconceptions'
  | 'check-understanding'
  | 'review';

export type VisualSketchKey =
  | 'infrastructure-smartart'
  | 'surveying-vs-settingout'
  | 'whole-to-part'
  | 'building-diagonal-check'
  | 'cut-fill-profile'
  | 'power-grid-flow'
  | 'combined-sewer-flow'
  | 'error-mitigation-smartart'
  | 'survey-principles-smartart'
  | 'design-data-pipeline';

export interface FormulaSymbolItem {
  symbol: string;
  name: string;
  unit?: string;
  description?: string;
}

export interface FormulaBlock {
  equation: string;
  label?: string;
  description?: string;
  symbols?: FormulaSymbolItem[];
}

export interface DefinitionBlock {
  term: string;
  formalDefinition: string;
  operationalMeaning?: string;
  sourceQuote?: string;
  keyImplication?: string;
}

export interface SmartArtNode {
  id: string;
  title: string;
  subtitle?: string;
  detail: string;
  examples?: string[];
  accent?: 'indigo' | 'emerald' | 'amber' | 'sky' | 'rose' | 'slate';
}

export interface SmartArtBlock {
  layout: 'split-hierarchy' | 'process-flow' | 'radial-pillars' | 'matrix-grid';
  heading?: string;
  nodes: SmartArtNode[];
  footerNote?: string;
}

export interface PhotoItem {
  url: string;
  caption: string;
  category: string;
  engineeringNote?: string;
}

export interface ComparisonTableBlock {
  headers: string[];
  rows: string[][];
  verdict?: string;
}

export interface ProsConsBlock {
  leftTitle: string;
  rightTitle: string;
  leftItems: string[];
  rightItems: string[];
  verdict?: string;
}

export interface WorkedExampleStep {
  stepNumber: number;
  title: string;
  math?: string;
  explanation: string;
}

export interface WorkedExampleBlock {
  problem: string;
  given?: Record<string, string>;
  steps: WorkedExampleStep[];
  finalAnswer: string;
  practicalInsight?: string;
}

export interface QuizBlock {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface MisconceptionItem {
  mistake: string;
  consequence: string;
  fieldPrevention: string;
}

export interface SlideData {
  id: number;
  title: string;
  subtitle?: string;
  sectionTag: string;
  type: SlideType;
  bullets?: string[];
  definition?: DefinitionBlock;
  smartArt?: SmartArtBlock;
  photos?: PhotoItem[];
  sketchKey?: VisualSketchKey;
  sketchCaption?: string;
  comparisonTable?: ComparisonTableBlock;
  prosCons?: ProsConsBlock;
  formulaBlock?: FormulaBlock;
  workedExample?: WorkedExampleBlock;
  misconceptions?: MisconceptionItem[];
  quiz?: QuizBlock;
  speakerNotes: string;
  takeaway?: string;
  labPreset?: 'setting-out' | 'whole-to-part' | 'cut-fill' | 'diagonal-check';
}

export interface TextbookSection {
  id: string;
  number: string;
  title: string;
  hours: string;
  abstract: string;
  paragraphs: string[];
  keyFormula?: FormulaBlock;
  sketchKey?: VisualSketchKey;
  sketchCaption?: string;
  photos?: PhotoItem[];
  calloutTitle?: string;
  calloutPoints?: string[];
  workedExample?: WorkedExampleBlock;
}

export interface ChapterModule {
  id: string;
  chapterNumber: string;
  title: string;
  shortTitle: string;
  hours: string;
  marksGroup: string;
  status: 'ready' | 'upcoming';
  summary: string;
  slides: SlideData[];
  textbookSections: TextbookSection[];
}

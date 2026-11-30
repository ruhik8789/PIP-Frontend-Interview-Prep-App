export type ModuleId =
  | 'html'
  | 'css'
  | 'javascript'
  | 'typescript'
  | 'angular'
  | 'system'
  | 'coding';

export type Difficulty = 'beginner' | 'intermediate' | 'advanced';
export type Yoe = '0-1' | '1-3' | '3-5';
export type Focus = 'balanced' | 'javascript' | 'angular' | 'ui';
export type Rating = 'know' | 'fuzzy' | 'blank';
export type Company =
  | 'Google'
  | 'Microsoft'
  | 'Amazon'
  | 'Atlassian'
  | 'Walmart'
  | 'Adobe'
  | 'Flipkart'
  | 'Swiggy'
  | 'Zomato';

export type VisualKind =
  | 'steps'
  | 'compare'
  | 'flex'
  | 'grid'
  | 'specificity'
  | 'event-loop'
  | 'closure'
  | 'signals'
  | 'prototype'
  | 'memory'
  | 'pipeline';

export interface VisualPoint {
  title: string;
  points: string[];
}

export interface VisualSpec {
  kind: VisualKind;
  title: string;
  caption: string;
  steps?: { label: string; detail: string }[];
  left?: VisualPoint;
  right?: VisualPoint;
}

export interface Quiz {
  prompt: string;
  options: string[];
  answer: number;
  explain: string;
}

export type LessonKind = 'path' | 'bank';

export interface Lesson {
  id: string;
  moduleId: ModuleId;
  /** Guided evenings stay on the 60–90 day path. Bank items are the wider interview set. */
  kind?: LessonKind;
  topic: string;
  title: string;
  hook: string;
  difficulty: Difficulty;
  experience: Yoe[];
  companies: Company[];
  minutes: number;
  xp: number;
  presetId?: string;
  definition: string;
  why: string;
  analogy: string;
  how: string;
  whenToUse: string;
  whenNot: string;
  realWorld: string;
  exampleTitle: string;
  code?: string;
  exampleExplain: string;
  visual: VisualSpec;
  interviewer: string;
  followUps: string[];
  mistakes: string[];
  bestPractices: string[];
  production: string[];
  senior: string[];
  variations: string[];
  quiz: Quiz;
}

export interface ModuleMeta {
  id: ModuleId;
  name: string;
  kicker: string;
  promise: string;
  targetLabel: string;
  topics: string[];
  prompts: string[];
}

export interface Profile {
  name: string;
  yoe: Yoe;
  days: 60 | 90;
  focus: Focus;
  minutes: 30 | 45 | 60;
  startDate: string;
}

export interface ProgressState {
  xp: number;
  streak: number;
  lastActiveDate: string;
  completedLessonIds: string[];
  bookmarkedIds: string[];
  notes: Record<string, string>;
  quizAwarded: string[];
  quizWrong: string[];
  quizStreak: number;
  bestQuizStreak: number;
  badges: string[];
  knownCardIds: string[];
  mockCount: number;
  lastMockScore: number | null;
  dailyDoneOn: string;
  profile: Profile | null;
  theme: 'light' | 'dark';
  ratings: Record<string, Rating>;
  /** ISO dates when a fuzzy or blank card should come back. */
  reviews: Record<string, string>;
}

export interface Gain {
  xp: number;
  badges: string[];
}

export interface WalkStep {
  line: number;
  say: string;
  memory: string;
}

export interface Preset {
  id: string;
  name: string;
  blurb: string;
  mode: 'console' | 'dom';
  code: string;
  steps: WalkStep[];
}

export interface CheatSheet {
  moduleId: ModuleId;
  title: string;
  morningOf: string;
  sections: { heading: string; lines: string[] }[];
}

export interface WeekPlan {
  index: number;
  title: string;
  detail: string;
  lessonIds: string[];
}

export const COMPANIES: Company[] = [
  'Google',
  'Microsoft',
  'Amazon',
  'Atlassian',
  'Walmart',
  'Adobe',
  'Flipkart',
  'Swiggy',
  'Zomato',
];

export const YOE_OPTIONS: { id: Yoe; label: string; detail: string }[] = [
  { id: '0-1', label: '0–1 years', detail: 'Definitions, how it works, small code.' },
  { id: '1-3', label: '1–3 years', detail: 'Bugs, tradeoffs, and project stories.' },
  { id: '3-5', label: '3–5 years', detail: 'Architecture, performance, mentoring answers.' },
];

export const FOCUS_OPTIONS: { id: Focus; label: string; detail: string }[] = [
  { id: 'balanced', label: 'Balanced', detail: 'HTML through system design, in that order.' },
  { id: 'javascript', label: 'JavaScript first', detail: 'The language, then types, then coding rounds.' },
  { id: 'angular', label: 'Angular 21', detail: 'Signals, DI, RxJS, and architecture sooner.' },
  { id: 'ui', label: 'UI craft', detail: 'CSS, accessibility, and rendering before the framework.' },
];

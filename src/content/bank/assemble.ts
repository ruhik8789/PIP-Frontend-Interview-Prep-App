import { COMPANIES, Company, Difficulty, Lesson, ModuleId, Yoe } from '../../app/core/models';

export interface Frame {
  topic: string;
  analogy: string;
  use: string;
  avoid: string;
  project: string;
  senior: string;
}

export interface Card {
  id: string;
  title: string;
  level: 'b' | 'i' | 'a';
  fact: string;
  why: string;
  how: string;
  mistake: string;
  practice: string;
  quiz: string;
  options: [string, string, string, string];
  answer: 0 | 1 | 2 | 3;
  explain: string;
  code?: string;
}

const LEVEL: Record<Card['level'], Difficulty> = {
  b: 'beginner',
  i: 'intermediate',
  a: 'advanced',
};

const YOE: Record<Card['level'], Yoe[]> = {
  b: ['0-1', '1-3'],
  i: ['0-1', '1-3', '3-5'],
  a: ['1-3', '3-5'],
};

export function card(
  id: string,
  level: Card['level'],
  title: string,
  fact: string,
  why: string,
  how: string,
  mistake: string,
  practice: string,
  correct: string,
  wrongs: [string, string, string],
  explain: string,
  code?: string,
): Card {
  const slot = id.split('').reduce((sum, char) => sum + char.charCodeAt(0), 0) % 4;
  const options = [...wrongs] as string[];
  options.splice(slot, 0, correct);
  return {
    id,
    title,
    level,
    fact,
    why,
    how,
    mistake,
    practice,
    quiz: title,
    options: options as [string, string, string, string],
    answer: slot as 0 | 1 | 2 | 3,
    explain,
    code,
  };
}

export function assemble(moduleId: ModuleId, frame: Frame, cards: Card[]): Lesson[] {
  return cards.map((item, index) => ({
    id: item.id,
    moduleId,
    kind: 'bank',
    topic: frame.topic,
    title: item.title,
    hook: item.fact,
    difficulty: LEVEL[item.level],
    experience: YOE[item.level],
    companies: pickCompanies(item.id, index),
    minutes: item.level === 'b' ? 4 : item.level === 'a' ? 7 : 5,
    xp: 25,
    definition: item.fact,
    why: item.why,
    analogy: frame.analogy,
    how: item.how,
    whenToUse: frame.use,
    whenNot: frame.avoid,
    realWorld: frame.project,
    exampleTitle: 'The line you can defend',
    code: item.code,
    exampleExplain: item.how,
    visual: {
      kind: 'steps',
      title: item.title,
      caption: frame.analogy,
      steps: [
        { label: 'What', detail: item.fact },
        { label: 'Why', detail: item.why },
        { label: 'How', detail: item.how },
        { label: 'Watch for', detail: item.mistake },
      ],
    },
    interviewer: `They are listening for the failure, not the glossary. Name it: ${item.mistake}`,
    followUps: [item.practice, item.why],
    mistakes: [item.mistake],
    bestPractices: [item.practice, frame.use],
    production: [frame.project],
    senior: [frame.senior],
    variations: [`Asked as a bug: ${item.mistake}`, `Asked as a choice: ${item.title}`],
    quiz: {
      prompt: item.quiz,
      options: item.options,
      answer: item.answer,
      explain: item.explain,
    },
  }));
}

function pickCompanies(id: string, index: number): Company[] {
  let hash = index;
  for (let i = 0; i < id.length; i++) hash = (hash + id.charCodeAt(i) * (i + 1)) % 997;
  return [0, 3, 6].map((shift) => COMPANIES[(hash + shift) % COMPANIES.length]);
}

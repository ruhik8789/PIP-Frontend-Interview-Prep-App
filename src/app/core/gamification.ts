import { ModuleId } from './models';

export const STORAGE_KEY = 'pip.progress.v1';

export const LEVELS: { min: number; name: string }[] = [
  { min: 0, name: 'Spark' },
  { min: 80, name: 'Ember' },
  { min: 200, name: 'Lantern' },
  { min: 400, name: 'Beacon' },
  { min: 700, name: 'Guide' },
  { min: 1100, name: 'Architect' },
];

export const BADGE_COPY: Record<string, { name: string; detail: string }> = {
  'first-light': { name: 'First light', detail: 'You finished a lesson and can explain it.' },
  'spark-week': { name: 'Seven evenings', detail: 'A 7-day streak. Consistency beats a cram.' },
  bookworm: { name: 'Margin notes', detail: 'Five lessons saved for the night before.' },
  'quiz-streak': { name: 'Clean recall', detail: 'Three quizzes right in a row.' },
  mock: { name: 'First loop', detail: 'You sat a mock instead of rereading.' },
  'js-core': { name: 'Event-loop literate', detail: 'You can narrate the browser’s queues.' },
  'signal-sage': { name: 'Signal sage', detail: 'Angular signals are a story you can tell.' },
  closer: { name: 'Closure closer', detail: 'You can point at the backpack of variables.' },
  night: { name: 'After hours', detail: 'You studied after 8pm. That is the job.' },
  ready: { name: 'Interview calm', detail: 'Readiness crossed 70. Defend the tradeoffs now.' },
};

export function isoDate(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

export function addDays(date: Date, days: number): Date {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

export function levelFor(xp: number): {
  name: string;
  next: string | null;
  pct: number;
  xpToNext: number;
} {
  let index = 0;
  for (let i = 0; i < LEVELS.length; i++) {
    if (xp >= LEVELS[i].min) index = i;
  }
  const current = LEVELS[index];
  const next = LEVELS[index + 1];
  if (!next) return { name: current.name, next: null, pct: 100, xpToNext: 0 };
  const span = next.min - current.min;
  const into = xp - current.min;
  return {
    name: current.name,
    next: next.name,
    pct: Math.min(100, Math.round((into / span) * 100)),
    xpToNext: next.min - xp,
  };
}

export function greeting(name: string, date = new Date()): string {
  const hour = date.getHours();
  const who = name.trim() || 'there';
  if (hour < 12) return `Good morning, ${who}`;
  if (hour < 17) return `Good afternoon, ${who}`;
  return `Good evening, ${who}`;
}

export function band(score: number): { label: string; detail: string } {
  if (score < 31) {
    return {
      label: 'Getting oriented',
      detail: 'One lesson a night is the whole strategy. Finish it out loud.',
    };
  }
  if (score < 56) {
    return {
      label: 'You can answer with notes',
      detail: 'Quizzes and a short mock will show which stories still wobble.',
    };
  }
  if (score < 76) {
    return {
      label: 'You can tell the story',
      detail: 'Shift time toward follow-ups, system design, and coding.',
    };
  }
  if (score < 90) {
    return {
      label: 'You can defend tradeoffs',
      detail: 'Mocks are worth more than new notes now.',
    };
  }
  return {
    label: 'Mock until it feels boring',
    detail: 'The remaining work is pace, clarity, and calm.',
  };
}

export function moduleName(id: ModuleId): string {
  const names: Record<ModuleId, string> = {
    html: 'HTML',
    css: 'CSS',
    javascript: 'JavaScript',
    typescript: 'TypeScript',
    angular: 'Angular 21',
    system: 'System design',
    coding: 'Coding rounds',
  };
  return names[id];
}

export function hashString(value: string): number {
  let hash = 0;
  for (let i = 0; i < value.length; i++) hash = (hash * 31 + value.charCodeAt(i)) >>> 0;
  return hash;
}

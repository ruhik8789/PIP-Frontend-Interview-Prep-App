import { Focus, Lesson, ModuleId, Profile, WeekPlan } from './models';

const FOCUS_ORDER: Record<Focus, ModuleId[]> = {
  balanced: ['html', 'css', 'javascript', 'typescript', 'angular', 'system', 'coding'],
  javascript: ['javascript', 'typescript', 'coding', 'css', 'html', 'system', 'angular'],
  angular: ['typescript', 'javascript', 'angular', 'system', 'coding', 'css', 'html'],
  ui: ['css', 'html', 'javascript', 'angular', 'system', 'typescript', 'coding'],
};

const WEEK_TITLES: Record<ModuleId, string> = {
  html: 'Speak HTML out loud',
  css: 'Layout you can sketch',
  javascript: 'JavaScript under the hood',
  typescript: 'Types as a design tool',
  angular: 'Angular 21, calmly',
  system: 'Frontend system design',
  coding: 'Coding rounds',
};

export function buildPlan(profile: Profile, lessons: Lesson[]): WeekPlan[] {
  const weeks = profile.days === 60 ? 8 : 12;
  const path = lessons.filter((lesson) => lesson.kind !== 'bank');
  const ordered = FOCUS_ORDER[profile.focus].flatMap((id) =>
    path.filter((lesson) => lesson.moduleId === id),
  );
  const size = Math.max(1, Math.ceil(ordered.length / weeks));
  return Array.from({ length: weeks }, (_, index) => {
    const slice = ordered.slice(index * size, index * size + size);
    const moduleId = slice[0]?.moduleId ?? 'javascript';
    return {
      index,
      title: WEEK_TITLES[moduleId],
      detail: slice.map((lesson) => lesson.title).join(' · ') || 'Review and a mock',
      lessonIds: slice.map((lesson) => lesson.id),
    };
  }).filter((week) => week.lessonIds.length > 0);
}

export function currentWeekIndex(startDate: string, total: number): number {
  const start = new Date(`${startDate}T00:00:00`);
  const diff = Math.floor((Date.now() - start.getTime()) / 86_400_000);
  return Math.min(Math.max(Math.floor(diff / 7), 0), Math.max(total - 1, 0));
}

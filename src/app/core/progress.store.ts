import { Injectable, computed, effect, signal } from '@angular/core';
import { Gain, ProgressState, Profile, Rating } from './models';
import { BADGE_COPY, STORAGE_KEY, addDays, isoDate } from './gamification';

function initial(): ProgressState {
  const theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  return {
    xp: 0,
    streak: 0,
    lastActiveDate: '',
    completedLessonIds: [],
    bookmarkedIds: [],
    notes: {},
    quizAwarded: [],
    quizWrong: [],
    quizStreak: 0,
    bestQuizStreak: 0,
    badges: [],
    knownCardIds: [],
    mockCount: 0,
    lastMockScore: null,
    dailyDoneOn: '',
    profile: null,
    theme,
    ratings: {},
    reviews: {},
  };
}

function asArray(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((item) => typeof item === 'string') : [];
}

function load(): ProgressState {
  const base = initial();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return base;
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      ...base,
      ...parsed,
      completedLessonIds: asArray(parsed.completedLessonIds),
      bookmarkedIds: asArray(parsed.bookmarkedIds),
      notes: parsed.notes && typeof parsed.notes === 'object' ? parsed.notes : {},
      quizAwarded: asArray(parsed.quizAwarded),
      quizWrong: asArray(parsed.quizWrong),
      badges: asArray(parsed.badges),
      knownCardIds: asArray(parsed.knownCardIds),
      ratings: parsed.ratings && typeof parsed.ratings === 'object' ? parsed.ratings : {},
      reviews: parsed.reviews && typeof parsed.reviews === 'object' ? parsed.reviews : {},
      quizStreak: typeof parsed.quizStreak === 'number' ? parsed.quizStreak : 0,
      bestQuizStreak: typeof parsed.bestQuizStreak === 'number' ? parsed.bestQuizStreak : 0,
      mockCount: typeof parsed.mockCount === 'number' ? parsed.mockCount : 0,
      xp: typeof parsed.xp === 'number' ? parsed.xp : 0,
      streak: typeof parsed.streak === 'number' ? parsed.streak : 0,
      theme: parsed.theme === 'dark' ? 'dark' : parsed.theme === 'light' ? 'light' : base.theme,
      profile: parsed.profile ?? null,
    };
  } catch {
    return base;
  }
}

@Injectable({ providedIn: 'root' })
export class ProgressStore {
  readonly state = signal<ProgressState>(load());
  readonly xp = computed(() => this.state().xp);
  readonly profile = computed(() => this.state().profile);
  readonly theme = computed(() => this.state().theme);
  readonly streak = computed(() => {
    const saved = this.state();
    const today = isoDate(new Date());
    const yesterday = isoDate(addDays(new Date(), -1));
    if (saved.lastActiveDate === today || saved.lastActiveDate === yesterday) return saved.streak;
    return 0;
  });

  constructor() {
    effect(() => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state()));
      document.documentElement.classList.toggle('dark', this.state().theme === 'dark');
    });
  }

  setTheme(theme: 'light' | 'dark'): void {
    this.state.update((state) => ({ ...state, theme }));
  }

  toggleTheme(): void {
    this.setTheme(this.state().theme === 'dark' ? 'light' : 'dark');
  }

  setProfile(profile: Profile): void {
    this.state.update((state) => ({ ...state, profile }));
  }

  setNote(id: string, text: string): void {
    this.state.update((state) => ({ ...state, notes: { ...state.notes, [id]: text } }));
  }

  toggleBookmark(id: string): void {
    this.state.update((state) => {
      const has = state.bookmarkedIds.includes(id);
      const bookmarkedIds = has
        ? state.bookmarkedIds.filter((item) => item !== id)
        : [...state.bookmarkedIds, id];
      return this.applyBadges({ ...state, bookmarkedIds });
    });
  }

  rate(id: string, rating: Rating): void {
    const days = rating === 'know' ? 4 : rating === 'fuzzy' ? 1 : 0;
    const due = isoDate(addDays(new Date(), days));
    this.state.update((state) =>
      this.markActive({
        ...state,
        ratings: { ...state.ratings, [id]: rating },
        reviews: { ...state.reviews, [id]: due },
      }),
    );
  }

  knowCard(id: string, known: boolean): void {
    this.state.update((state) => {
      const knownCardIds = known
        ? [...new Set([...state.knownCardIds, id])]
        : state.knownCardIds.filter((item) => item !== id);
      return this.markActive({ ...state, knownCardIds });
    });
  }

  noteReadiness(score: number): void {
    if (score < 70 || this.state().badges.includes('ready')) return;
    this.state.update((state) => ({ ...state, badges: [...state.badges, 'ready'] }));
  }

  completeLesson(id: string, daily = false): Gain {
    return this.commit((state) => {
      const today = isoDate(new Date());
      let xp = 0;
      let next = state;
      if (!state.completedLessonIds.includes(id)) {
        xp += 25;
        next = {
          ...next,
          completedLessonIds: [...next.completedLessonIds, id],
        };
      }
      if (daily && state.dailyDoneOn !== today) {
        xp += 30;
        next = { ...next, dailyDoneOn: today };
      }
      if (xp === 0) return { next: state, xp: 0 };
      return { next: { ...next, xp: state.xp + xp }, xp };
    });
  }

  recordQuiz(id: string, correct: boolean): Gain {
    return this.commit((state) => {
      if (state.quizAwarded.includes(id)) return { next: state, xp: 0 };
      const quizStreak = correct ? state.quizStreak + 1 : 0;
      const quizWrong = correct
        ? state.quizWrong.filter((item) => item !== id)
        : [...new Set([...state.quizWrong, id])];
      const quizAwarded = correct ? [...state.quizAwarded, id] : state.quizAwarded;
      const xp = correct ? 15 : 0;
      return {
        xp,
        next: {
          ...state,
          xp: state.xp + xp,
          quizStreak,
          bestQuizStreak: Math.max(state.bestQuizStreak, quizStreak),
          quizWrong,
          quizAwarded,
        },
      };
    });
  }

  finishMock(score: number): Gain {
    return this.commit((state) => ({
      xp: 40,
      next: {
        ...state,
        xp: state.xp + 40,
        mockCount: state.mockCount + 1,
        lastMockScore: score,
      },
    }));
  }

  private commit(change: (state: ProgressState) => { next: ProgressState; xp: number }): Gain {
    let xp = 0;
    let badges: string[] = [];
    this.state.update((state) => {
      const result = change(state);
      xp = result.xp;
      const active = xp > 0 || result.next !== state ? this.markActive(result.next) : result.next;
      const withBadges = this.applyBadges(active);
      badges = withBadges.badges.filter((id) => !state.badges.includes(id));
      return withBadges;
    });
    return { xp, badges };
  }

  private markActive(state: ProgressState): ProgressState {
    const today = isoDate(new Date());
    if (state.lastActiveDate === today) return state;
    const yesterday = isoDate(addDays(new Date(), -1));
    const streak = state.lastActiveDate === yesterday ? state.streak + 1 : 1;
    return { ...state, lastActiveDate: today, streak };
  }

  private applyBadges(state: ProgressState): ProgressState {
    const badges = new Set(state.badges);
    if (state.completedLessonIds.length >= 1) badges.add('first-light');
    if (state.streak >= 7) badges.add('spark-week');
    if (state.bookmarkedIds.length >= 5) badges.add('bookworm');
    if (state.bestQuizStreak >= 3) badges.add('quiz-streak');
    if (state.mockCount >= 1) badges.add('mock');
    if (state.completedLessonIds.includes('js-event-loop')) badges.add('js-core');
    if (state.completedLessonIds.includes('ng-signals')) badges.add('signal-sage');
    if (state.completedLessonIds.includes('js-closure')) badges.add('closer');
    if (new Date().getHours() >= 20 && state.lastActiveDate === isoDate(new Date())) {
      badges.add('night');
    }
    if ((state.lastMockScore ?? 0) >= 0.7 && state.completedLessonIds.length >= 8) {
      badges.add('ready');
    }
    return { ...state, badges: [...badges] };
  }
}

export function badgeLabel(id: string): string {
  return BADGE_COPY[id]?.name ?? id;
}

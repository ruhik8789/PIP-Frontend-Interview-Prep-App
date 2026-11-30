import { Injectable, computed, inject } from '@angular/core';
import { Lesson, ModuleId } from './models';
import { band } from './gamification';
import { Catalog } from './catalog';
import { ProgressStore } from './progress.store';

export interface ModuleInsight {
  id: ModuleId;
  completion: number;
  accuracy: number;
  weakness: number;
  done: number;
  total: number;
  status: string;
}

@Injectable({ providedIn: 'root' })
export class Insights {
  private readonly progress = inject(ProgressStore);
  private readonly catalog = inject(Catalog);

  readonly report = computed(() => {
    const state = this.progress.state();
    const lessons = this.catalog.pathLessons();
    const byModule: ModuleInsight[] = this.catalog.modules.map((module) => {
      const items = lessons.filter((lesson) => lesson.moduleId === module.id);
      const done = items.filter((lesson) => state.completedLessonIds.includes(lesson.id)).length;
      const quizzed = items.filter(
        (lesson) => state.quizAwarded.includes(lesson.id) || state.quizWrong.includes(lesson.id),
      );
      const correct = items.filter((lesson) => state.quizAwarded.includes(lesson.id)).length;
      const completion = items.length ? done / items.length : 0;
      const accuracy = quizzed.length ? correct / quizzed.length : 0;
      const fuzzy = items.filter((lesson) => {
        const rating = state.ratings[lesson.id];
        return rating === 'fuzzy' || rating === 'blank';
      }).length;
      const weakness = (1 - completion) * 0.55 + (quizzed.length ? 1 - accuracy : 0.2) * 0.3 + (fuzzy / Math.max(items.length, 1)) * 0.15;
      let status = 'Not started';
      if (done === items.length && items.length > 0) status = 'Told cleanly';
      else if (done > 0 && weakness > 0.55) status = 'Needs another pass';
      else if (done > 0) status = 'In motion';
      return {
        id: module.id,
        completion,
        accuracy,
        weakness,
        done,
        total: items.length,
        status,
      };
    });

    const completion = average(byModule.map((item) => item.completion));
    const quizzedModules = byModule.filter((item) => item.accuracy > 0 || item.done > 0);
    const accuracy = quizzedModules.length
      ? average(byModule.map((item) => (item.done ? item.accuracy || item.completion : 0)))
      : 0;
    const breadth = byModule.filter((item) => item.done > 0).length / byModule.length;
    const streakScore = Math.min(this.progress.streak(), 10) / 10;
    const mockScore = state.lastMockScore ?? 0;
    const score = clamp(
      Math.round(
        100 * (completion * 0.42 + accuracy * 0.23 + breadth * 0.15 + streakScore * 0.1 + mockScore * 0.1),
      ),
    );
    const weakest = [...byModule].sort((a, b) => b.weakness - a.weakness)[0];
    return { score, band: band(score), byModule, weakest };
  });

  daily(date = new Date()): Lesson {
    const key = `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
    let hash = 0;
    for (let i = 0; i < key.length; i++) hash = (hash * 33 + key.charCodeAt(i)) >>> 0;
    const lessons = this.catalog.pathLessons();
    return lessons[hash % lessons.length];
  }

  due(date = new Date()): Lesson[] {
    const today = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
    const reviews = this.progress.state().reviews;
    return this.catalog.lessons.filter((lesson) => {
      const due = reviews[lesson.id];
      return !!due && due <= today;
    });
  }
}

function average(values: number[]): number {
  if (!values.length) return 0;
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

function clamp(value: number): number {
  return Math.max(0, Math.min(100, value));
}

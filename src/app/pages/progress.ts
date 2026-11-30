import { Component, effect, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Catalog } from '../core/catalog';
import { BADGE_COPY, levelFor, moduleName } from '../core/gamification';
import { Insights } from '../core/insights';
import { ProgressStore } from '../core/progress.store';

@Component({
  selector: 'app-progress',
  imports: [RouterLink],
  host: { class: 'block rise' },
  template: `
    <p class="eyebrow">Progress</p>
    <h1 class="display mt-2 text-5xl">{{ report().score }}</h1>
    <p class="mt-2 text-xl">{{ report().band.label }}</p>
    <p class="muted max-w-xl">{{ report().band.detail }}</p>
    <p class="mt-3 font-semibold">{{ level().name }} · {{ progress.xp() }} XP · {{ progress.streak() }} day streak</p>
    <p class="muted mt-2">Readiness follows the guided path. The bank is extra practice: {{ bankDone() }} of {{ catalog.bankLessons().length }} questions marked done.</p>
    <div class="mt-3 h-2 max-w-md overflow-hidden rounded-full bg-paper-2 dark:bg-night">
      <div class="h-full bg-pip" [style.width.%]="level().pct"></div>
    </div>
    @if (report().weakest; as weak) {
      <p class="mt-6">Shakiest lane: <a class="font-semibold" [routerLink]="['/learn', weak.id]">{{ moduleName(weak.id) }}</a> — {{ weak.status }}.</p>
    }
    <div class="mt-4 grid gap-3">
      @for (module of report().byModule; track module.id) {
        <a class="card p-4" [routerLink]="['/learn', module.id]">
          <div class="flex items-center justify-between gap-3">
            <span class="font-semibold">{{ moduleName(module.id) }}</span>
            <span class="chip">{{ module.status }}</span>
          </div>
          <p class="muted mt-1">{{ module.done }}/{{ module.total }} lessons</p>
          <div class="mt-2 h-2 overflow-hidden rounded-full bg-paper-2 dark:bg-night">
            <div class="h-full bg-leaf" [style.width.%]="module.completion * 100"></div>
          </div>
        </a>
      }
    </div>
    <h2 class="mt-8 text-2xl font-semibold">Badges</h2>
    <div class="mt-3 grid gap-3 sm:grid-cols-2">
      @for (badge of badges; track badge.id) {
        <article class="card p-4" [class.opacity-45]="!earned(badge.id)">
          <h3 class="font-semibold">{{ badge.name }}</h3>
          <p class="muted">{{ badge.detail }}</p>
        </article>
      }
    </div>
  `,
})
export class ProgressPage {
  protected readonly catalog = inject(Catalog);
  protected readonly progress = inject(ProgressStore);
  private readonly insights = inject(Insights);
  protected readonly report = this.insights.report;
  protected readonly moduleName = moduleName;
  protected readonly level = () => levelFor(this.progress.xp());
  protected readonly badges = Object.entries(BADGE_COPY).map(([id, copy]) => ({ id, ...copy }));

  constructor() {
    effect(() => this.progress.noteReadiness(this.report().score));
  }

  earned(id: string): boolean {
    return this.progress.state().badges.includes(id);
  }

  bankDone(): number {
    const done = new Set(this.progress.state().completedLessonIds);
    return this.catalog.bankLessons().filter((lesson) => done.has(lesson.id)).length;
  }
}

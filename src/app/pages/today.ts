import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Catalog } from '../core/catalog';
import { greeting, moduleName } from '../core/gamification';
import { Insights } from '../core/insights';
import { buildPlan, currentWeekIndex } from '../core/plan';
import { ProgressStore } from '../core/progress.store';
import { Mascot } from '../shared/mascot';
import { ProfileForm } from '../shared/profile-form';

@Component({
  selector: 'app-today',
  imports: [RouterLink, Mascot, ProfileForm],
  host: { class: 'block rise' },
  template: `
    @if (progress.profile(); as profile) {
      <div class="grid items-end gap-6 lg:grid-cols-[1.4fr_.8fr]">
        <div>
          <div class="flex items-center gap-4">
            <app-mascot class="h-20 w-20" [mood]="dailyDone() ? 'cheer' : 'idle'" />
            <div>
              <h1 class="display text-4xl sm:text-5xl">{{ hello() }}</h1>
              <p class="muted mt-2 max-w-xl text-lg">{{ profile.minutes }} minutes. One lesson you can explain, not a pile you can recognize.</p>
            </div>
          </div>
        </div>
        <a routerLink="/progress" class="card p-5">
          <p class="eyebrow">Readiness {{ report().score }}</p>
          <p class="display mt-2 text-4xl">{{ report().band.label }}</p>
          <p class="muted mt-2">{{ report().band.detail }}</p>
        </a>
      </div>
      <div class="mt-6 grid gap-4 lg:grid-cols-2">
        @if (suggested(); as lesson) {
          <a class="card card-hover p-5" [routerLink]="['/learn', lesson.moduleId, lesson.id]">
            <p class="eyebrow">Tonight</p>
            <h2 class="display mt-2 text-3xl">{{ lesson.title }}</h2>
            <p class="muted mt-2">{{ lesson.hook }}</p>
            <p class="mt-4 text-sm font-semibold">{{ lesson.minutes }} min · {{ moduleName(lesson.moduleId) }}</p>
          </a>
        }
        @if (daily(); as lesson) {
          <a class="card card-hover p-5" [routerLink]="['/learn', lesson.moduleId, lesson.id]" [queryParams]="{ daily: 1 }">
            <p class="eyebrow">{{ dailyDone() ? 'Daily challenge done' : 'Daily challenge' }}</p>
            <h2 class="display mt-2 text-3xl">{{ lesson.title }}</h2>
            <p class="muted mt-2">Same question for everyone today. Say the answer before you open the notes.</p>
          </a>
        }
      </div>
      @if (due().length) {
        <section class="mt-4">
          <h2 class="text-xl font-semibold">Bring back</h2>
          <p class="muted mt-1">These were fuzzy or blank, and they are due.</p>
          <div class="mt-3 grid gap-2">
            @for (lesson of due().slice(0, 3); track lesson.id) {
              <a class="card card-hover px-4 py-3" [routerLink]="['/learn', lesson.moduleId, lesson.id]">{{ lesson.title }}</a>
            }
          </div>
        </section>
      }
      @if (week(); as current) {
        <section class="card mt-4 p-5">
          <p class="eyebrow">Week {{ current.index + 1 }}</p>
          <h2 class="mt-1 text-xl font-semibold">{{ current.title }}</h2>
          <p class="muted mt-2">{{ current.detail }}</p>
        </section>
      }
    } @else {
      <div class="grid items-start gap-8 lg:grid-cols-[.8fr_1.1fr]">
        <div>
          <app-mascot class="h-24 w-24" />
          <h1 class="display mt-4 text-5xl">Interview-ready in 60 to 90 evenings.</h1>
          <p class="muted mt-4 text-lg">Pip is a visual studio for frontend interviews. HTML through Angular 21, after work, one idea at a time.</p>
        </div>
        <div class="card p-5 sm:p-6">
          <app-profile-form />
        </div>
      </div>
    }
  `,
})
export class TodayPage {
  protected readonly progress = inject(ProgressStore);
  private readonly catalog = inject(Catalog);
  private readonly insights = inject(Insights);
  protected readonly moduleName = moduleName;
  protected readonly report = this.insights.report;
  protected readonly hello = computed(() => greeting(this.progress.profile()?.name ?? ''));
  protected readonly daily = computed(() => this.insights.daily());
  protected readonly dailyDone = computed(() => {
    const today = new Date();
    const key = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
    return this.progress.state().dailyDoneOn === key;
  });
  protected readonly week = computed(() => {
    const profile = this.progress.profile();
    if (!profile) return undefined;
    const weeks = buildPlan(profile, this.catalog.lessons);
    return weeks[currentWeekIndex(profile.startDate, weeks.length)];
  });
  protected readonly due = computed(() => this.insights.due());
  protected readonly suggested = computed(() => {
    const current = this.week();
    const done = this.progress.state().completedLessonIds;
    const ids = current?.lessonIds ?? [];
    const nextId = ids.find((id) => !done.includes(id)) ?? ids[0];
    return nextId ? this.catalog.lesson(nextId) : this.catalog.lessons[0];
  });
}

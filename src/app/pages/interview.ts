import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Catalog } from '../core/catalog';
import { COMPANIES, YOE_OPTIONS, Yoe } from '../core/models';
import { ProgressStore } from '../core/progress.store';

@Component({
  selector: 'app-interview',
  imports: [RouterLink],
  host: { class: 'block rise' },
  template: `
    <p class="eyebrow">Interview mode</p>
    <h1 class="display mt-2 text-4xl sm:text-5xl">Say it before you read it.</h1>
    <div class="mt-6 grid gap-4 md:grid-cols-2">
      <a class="card card-hover p-5" routerLink="/interview/revision">
        <h2 class="text-2xl font-semibold">Quick revision</h2>
        <p class="muted mt-2">A short loop. Reveal the definition only after you try.</p>
      </a>
      <a class="card card-hover p-5" routerLink="/interview/mock">
        <h2 class="text-2xl font-semibold">Mock interview</h2>
        <p class="muted mt-2">A company, a level, a timer, and a debrief.</p>
      </a>
    </div>
    <section class="mt-8">
      <h2 class="text-xl font-semibold">Company</h2>
      <div class="mt-3 flex flex-wrap gap-2">
        <button type="button" class="chip" [class.chip-on]="company() === 'all'" (click)="company.set('all')">Any</button>
        @for (name of companies; track name) {
          <button type="button" class="chip" [class.chip-on]="company() === name" (click)="company.set(name)">{{ name }}</button>
        }
      </div>
      <h2 class="mt-6 text-xl font-semibold">Experience</h2>
      <div class="mt-3 flex flex-wrap gap-2">
        <button type="button" class="chip" [class.chip-on]="yoe() === 'all'" (click)="yoe.set('all')">Any</button>
        @for (option of yoeOptions; track option.id) {
          <button type="button" class="chip" [class.chip-on]="yoe() === option.id" (click)="yoe.set(option.id)">{{ option.label }}</button>
        }
      </div>
      <div class="mt-6 grid gap-3">
        @for (lesson of filtered(); track lesson.id) {
          <a class="card card-hover p-4" [routerLink]="['/learn', lesson.moduleId, lesson.id]">
            <p class="font-semibold">{{ lesson.title }}</p>
            <p class="muted">{{ lesson.hook }}</p>
          </a>
        }
      </div>
    </section>
  `,
})
export class InterviewPage {
  private readonly catalog = inject(Catalog);
  private readonly progress = inject(ProgressStore);
  readonly companies = COMPANIES;
  readonly yoeOptions = YOE_OPTIONS;
  readonly company = signal<string>('all');
  readonly yoe = signal<Yoe | 'all'>(this.progress.profile()?.yoe ?? 'all');
  readonly filtered = computed(() =>
    this.catalog.lessons.filter((lesson) => {
      const companyOk = this.company() === 'all' || lesson.companies.includes(this.company() as (typeof COMPANIES)[number]);
      const yoeOk = this.yoe() === 'all' || lesson.experience.includes(this.yoe() as Yoe);
      return companyOk && yoeOk;
    }),
  );
}

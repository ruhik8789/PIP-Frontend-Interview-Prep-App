import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Catalog } from '../core/catalog';
import { Celebrate } from '../core/celebrate';
import { COMPANIES, Company, Lesson, YOE_OPTIONS, Yoe } from '../core/models';
import { ProgressStore } from '../core/progress.store';

type Phase = 'setup' | 'ask' | 'reveal' | 'done';

@Component({
  selector: 'app-mock',
  imports: [RouterLink],
  host: { class: 'block rise' },
  template: `
    <a routerLink="/interview" class="text-sm font-semibold">Interview</a>
    <h1 class="display mt-3 text-4xl">Mock interview</h1>
    @if (phase() === 'setup') {
      <div class="card mt-4 grid gap-4 p-5">
        <label class="font-semibold">Company
          <select class="field mt-1 font-normal" (change)="company.set(selectValue($event))">
            <option value="all">Any company</option>
            @for (name of companies; track name) { <option [value]="name">{{ name }}</option> }
          </select>
        </label>
        <label class="font-semibold">Experience
          <select class="field mt-1 font-normal" (change)="yoe.set(asYoe($event))">
            @for (option of yoeOptions; track option.id) { <option [value]="option.id">{{ option.label }}</option> }
          </select>
        </label>
        <button type="button" class="btn-primary w-fit" (click)="start()">Start five questions</button>
      </div>
    }
    @if (phase() === 'ask' || phase() === 'reveal') {
      @if (current(); as lesson) {
        <p class="muted mt-4">{{ cursor() + 1 }} / {{ round().length }} · {{ seconds() }}s</p>
        <article class="card mt-3 p-5">
          <h2 class="display text-3xl">{{ lesson.title }}</h2>
          <p class="mt-3 text-lg">{{ lesson.hook }}</p>
          <p class="muted mt-3">Answer out loud. The timer is a nudge, not a judge.</p>
          @if (phase() === 'reveal') {
            <p class="mt-4">{{ lesson.definition }}</p>
            <p class="mt-3">{{ lesson.interviewer }}</p>
            <div class="mt-4 flex flex-wrap gap-2">
              <button type="button" class="btn" (click)="grade(2)">Nailed it</button>
              <button type="button" class="btn-ghost" (click)="grade(1)">Shaky</button>
              <button type="button" class="btn-ghost" (click)="grade(0)">Missed</button>
            </div>
          } @else {
            <button type="button" class="btn-primary mt-4" (click)="reveal()">Show what they listen for</button>
          }
        </article>
      }
    }
    @if (phase() === 'done') {
      <section class="card mt-4 p-5">
        <p class="eyebrow">Debrief</p>
        <p class="display mt-2 text-5xl">{{ scorePercent() }}%</p>
        <p class="muted mt-2">Nailed answers count double a shaky one. Revisit anything you missed, then say it again tomorrow.</p>
        <ul class="mt-4 space-y-2">
          @for (item of missed(); track item.id) {
            <li><a [routerLink]="['/learn', item.moduleId, item.id]">{{ item.title }}</a></li>
          }
        </ul>
        <a class="btn mt-4" routerLink="/progress">See readiness</a>
      </section>
    }
  `,
})
export class MockPage {
  private readonly catalog = inject(Catalog);
  private readonly progress = inject(ProgressStore);
  private readonly celebrate = inject(Celebrate);
  readonly companies = COMPANIES;
  readonly yoeOptions = YOE_OPTIONS;
  readonly company = signal('all');
  readonly yoe = signal<Yoe>(this.progress.profile()?.yoe ?? '1-3');
  readonly phase = signal<Phase>('setup');
  readonly round = signal<Lesson[]>([]);
  readonly cursor = signal(0);
  readonly seconds = signal(90);
  readonly marks = signal<number[]>([]);
  private timer = 0;
  readonly current = computed(() => this.round()[this.cursor()]);
  readonly scorePercent = computed(() => {
    const marks = this.marks();
    if (!marks.length) return 0;
    return Math.round((marks.reduce((sum, mark) => sum + mark, 0) / (marks.length * 2)) * 100);
  });
  readonly missed = computed(() =>
    this.round().filter((_, index) => (this.marks()[index] ?? 0) < 2),
  );

  selectValue(event: Event): string {
    return (event.target as HTMLSelectElement).value;
  }

  asYoe(event: Event): Yoe {
    return (event.target as HTMLSelectElement).value as Yoe;
  }

  start(): void {
    const pool = this.catalog.lessons.filter((lesson) => {
      const companyOk = this.company() === 'all' || lesson.companies.includes(this.company() as Company);
      return companyOk && lesson.experience.includes(this.yoe());
    });
    const source = pool.length >= 5 ? pool : this.catalog.lessons;
    this.round.set(shuffle(source).slice(0, 5));
    this.cursor.set(0);
    this.marks.set([]);
    this.phase.set('ask');
    this.arm();
  }

  reveal(): void {
    this.phase.set('reveal');
    window.clearInterval(this.timer);
  }

  grade(mark: number): void {
    this.marks.update((marks) => [...marks, mark]);
    if (this.cursor() + 1 >= this.round().length) {
      const ratio = this.scorePercent() / 100;
      this.celebrate.fromGain(this.progress.finishMock(ratio));
      this.phase.set('done');
      return;
    }
    this.cursor.update((value) => value + 1);
    this.phase.set('ask');
    this.arm();
  }

  private arm(): void {
    this.seconds.set(90);
    window.clearInterval(this.timer);
    this.timer = window.setInterval(() => {
      if (this.seconds() <= 1) {
        this.reveal();
        return;
      }
      this.seconds.update((value) => value - 1);
    }, 1000);
  }
}

function shuffle<T>(list: T[]): T[] {
  const copy = [...list];
  for (let index = copy.length - 1; index > 0; index--) {
    const swap = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swap]] = [copy[swap], copy[index]];
  }
  return copy;
}

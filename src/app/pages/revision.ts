import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Catalog } from '../core/catalog';
import { Celebrate } from '../core/celebrate';
import { Insights } from '../core/insights';
import { Lesson, Rating } from '../core/models';
import { ProgressStore } from '../core/progress.store';

@Component({
  selector: 'app-revision',
  imports: [RouterLink],
  host: { class: 'block rise' },
  template: `
    <a routerLink="/interview" class="text-sm font-semibold">Interview</a>
    <h1 class="display mt-3 text-4xl">Quick revision</h1>
    @if (current(); as lesson) {
      <p class="muted mt-2">{{ index() + 1 }} of {{ queue().length }}</p>
      <article class="card mt-4 p-5">
        <p class="eyebrow">{{ lesson.topic }}</p>
        <h2 class="display mt-2 text-3xl">{{ lesson.title }}</h2>
        <p class="mt-3 text-lg">Say what it is before you reveal it.</p>
        @if (open()) {
          <p class="mt-4">{{ lesson.definition }}</p>
          <p class="muted mt-2">{{ lesson.analogy }}</p>
        } @else {
          <button type="button" class="btn-primary mt-4" (click)="open.set(true)">Reveal</button>
        }
      </article>
      @if (open()) {
        <div class="mt-4 flex flex-wrap gap-2">
          <button type="button" class="btn" (click)="rate(lesson, 'know')">I knew it</button>
          <button type="button" class="btn-ghost" (click)="rate(lesson, 'fuzzy')">Fuzzy</button>
          <button type="button" class="btn-ghost" (click)="rate(lesson, 'blank')">Blank</button>
        </div>
      }
    } @else {
      <p class="muted mt-4">You walked the set. <a routerLink="/interview/mock">Sit a mock</a> or <a routerLink="/learn">study a gap</a>.</p>
    }
  `,
})
export class RevisionPage {
  private readonly catalog = inject(Catalog);
  private readonly insights = inject(Insights);
  private readonly progress = inject(ProgressStore);
  private readonly celebrate = inject(Celebrate);
  readonly index = signal(0);
  readonly open = signal(false);
  readonly queue = computed(() => {
    const due = this.insights.due();
    if (due.length) return due;
    const ratings = this.progress.state().ratings;
    const fuzzy = this.catalog.lessons.filter((lesson) => ratings[lesson.id] === 'fuzzy' || ratings[lesson.id] === 'blank');
    return fuzzy.length ? fuzzy : this.catalog.pathLessons().slice(0, 8);
  });
  readonly current = computed(() => this.queue()[this.index()]);

  rate(lesson: Lesson, rating: Rating): void {
    this.progress.rate(lesson.id, rating);
    if (rating === 'know') this.celebrate.fromGain(this.progress.completeLesson(lesson.id));
    this.open.set(false);
    this.index.update((value) => value + 1);
  }
}

import { Component, computed, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Celebrate } from '../core/celebrate';
import { Catalog } from '../core/catalog';
import { ProgressStore } from '../core/progress.store';
import { VisualStage } from '../shared/visual-stage';

@Component({
  selector: 'app-lesson',
  imports: [RouterLink, VisualStage],
  host: { class: 'block rise' },
  template: `
    @if (lesson(); as lesson) {
      <a class="text-sm font-semibold" [routerLink]="['/learn', lesson.moduleId]">{{ lesson.topic }}</a>
      <p class="eyebrow mt-4">{{ lesson.difficulty }} · {{ lesson.minutes }} min · {{ lesson.experience.join(' / ') }}</p>
      <h1 class="display mt-2 text-4xl sm:text-5xl">{{ lesson.title }}</h1>
      <p class="mt-3 max-w-2xl text-xl">{{ lesson.hook }}</p>
      <div class="mt-4 flex flex-wrap gap-2">
        @for (company of lesson.companies; track company) {
          <span class="chip">{{ company }}</span>
        }
      </div>
      <div class="mt-6">
        <app-visual [visual]="lesson.visual" />
      </div>
      <div class="mt-4 grid gap-4">
        <section class="card p-5">
          <p class="eyebrow">What is it?</p>
          <p class="mt-2 text-lg">{{ lesson.definition }}</p>
        </section>
        <div class="grid gap-4 md:grid-cols-2">
          <section class="card p-5">
            <p class="eyebrow">Why do we need it?</p>
            <p class="mt-2">{{ lesson.why }}</p>
          </section>
          <section class="card p-5">
            <p class="eyebrow">Real-world analogy</p>
            <p class="mt-2">{{ lesson.analogy }}</p>
          </section>
        </div>
        <section class="card p-5">
          <p class="eyebrow">How it works</p>
          <p class="mt-2">{{ lesson.how }}</p>
        </section>
        <section class="card p-5">
          <p class="eyebrow">Practical example</p>
          <h2 class="mt-2 text-xl font-semibold">{{ lesson.exampleTitle }}</h2>
          @if (lesson.code) {
            <pre class="mt-3 overflow-x-auto rounded-2xl bg-ink p-4 text-sm text-paper"><code>{{ lesson.code }}</code></pre>
          }
          <p class="mt-3">{{ lesson.exampleExplain }}</p>
          @if (lesson.presetId) {
            <a class="btn-primary mt-4" [routerLink]="['/playground']" [queryParams]="{ preset: lesson.presetId }">Try it in the playground</a>
          }
        </section>
        <div class="grid gap-4 md:grid-cols-2">
          <section class="card p-5">
            <p class="eyebrow">When to use it</p>
            <p class="mt-2">{{ lesson.whenToUse }}</p>
          </section>
          <section class="card p-5">
            <p class="eyebrow">When not to</p>
            <p class="mt-2">{{ lesson.whenNot }}</p>
          </section>
        </div>
        <section class="card p-5">
          <p class="eyebrow">In a real project</p>
          <p class="mt-2">{{ lesson.realWorld }}</p>
        </section>
        <section class="card bg-ink p-5 text-paper">
          <p class="text-xs font-bold tracking-widest text-gold uppercase">Interviewer</p>
          <p class="mt-2 text-lg">{{ lesson.interviewer }}</p>
        </section>
        <section class="card p-5">
          <h2 class="text-xl font-semibold">Follow-ups and variations</h2>
          <ul class="mt-3 list-disc space-y-1 pl-5">
            @for (item of lesson.followUps; track item) { <li>{{ item }}</li> }
            @for (item of lesson.variations; track item) { <li>{{ item }}</li> }
          </ul>
        </section>
        <div class="grid gap-4 md:grid-cols-2">
          <section class="card p-5">
            <h2 class="font-semibold">Common mistakes</h2>
            <ul class="mt-2 list-disc space-y-1 pl-5">
              @for (item of lesson.mistakes; track item) { <li>{{ item }}</li> }
            </ul>
          </section>
          <section class="card p-5">
            <h2 class="font-semibold">Best practices</h2>
            <ul class="mt-2 list-disc space-y-1 pl-5">
              @for (item of lesson.bestPractices; track item) { <li>{{ item }}</li> }
            </ul>
          </section>
          <section class="card p-5">
            <h2 class="font-semibold">Production tips</h2>
            <ul class="mt-2 list-disc space-y-1 pl-5">
              @for (item of lesson.production; track item) { <li>{{ item }}</li> }
            </ul>
          </section>
          <section class="card p-5">
            <h2 class="font-semibold">Senior notes</h2>
            <ul class="mt-2 list-disc space-y-1 pl-5">
              @for (item of lesson.senior; track item) { <li>{{ item }}</li> }
            </ul>
          </section>
        </div>
        <section class="card p-5">
          <p class="eyebrow">Check yourself</p>
          <h2 class="mt-2 text-xl font-semibold">{{ lesson.quiz.prompt }}</h2>
          <div class="mt-4 grid gap-2">
            @for (option of lesson.quiz.options; track option; let index = $index) {
              <button
                type="button"
                class="card px-4 py-3 text-left"
                [class.chip-on]="picked() === index"
                [disabled]="submitted()"
                (click)="picked.set(index)"
              >{{ option }}</button>
            }
          </div>
          @if (!submitted()) {
            <button type="button" class="btn-primary mt-4" [disabled]="picked() === null" (click)="submit(lesson.id)">Check</button>
          } @else {
            <p class="mt-4 font-semibold">{{ correct() ? 'That holds.' : 'Not quite.' }}</p>
            <p class="muted mt-1">{{ lesson.quiz.explain }}</p>
          }
        </section>
        <section class="card p-5">
          <label class="font-semibold" for="notes">Your notes</label>
          <textarea id="notes" class="field mt-2 min-h-28" [value]="note()" (input)="saveNote(lesson.id, $event)"></textarea>
        </section>
      </div>
      <div class="no-print mt-6 flex flex-wrap gap-2">
        <button type="button" class="btn-ghost" (click)="bookmark(lesson.id)">{{ bookmarked() ? 'Bookmarked' : 'Bookmark' }}</button>
        <button type="button" class="btn-primary" (click)="complete(lesson.id)">{{ completed() ? 'You can explain this' : 'I can explain this' }}</button>
        @if (next(); as upcoming) {
          <a class="btn" [routerLink]="['/learn', upcoming.moduleId, upcoming.id]">Next: {{ upcoming.title }}</a>
        }
      </div>
    } @else {
      <p>That lesson is not in the guided set. <a routerLink="/learn">Browse modules</a>.</p>
    }
  `,
})
export class LessonPage {
  readonly lessonId = input('');
  readonly daily = input('');
  private readonly catalog = inject(Catalog);
  private readonly progress = inject(ProgressStore);
  private readonly celebrate = inject(Celebrate);
  readonly picked = signal<number | null>(null);
  readonly submitted = signal(false);

  protected readonly lesson = computed(() => this.catalog.lesson(this.lessonId()));
  protected readonly next = computed(() => {
    const current = this.lesson();
    return current ? this.catalog.next(current) : undefined;
  });
  protected readonly note = computed(() => this.progress.state().notes[this.lessonId()] ?? '');
  protected readonly bookmarked = computed(() => this.progress.state().bookmarkedIds.includes(this.lessonId()));
  protected readonly completed = computed(() => this.progress.state().completedLessonIds.includes(this.lessonId()));
  protected readonly correct = computed(() => this.picked() === this.lesson()?.quiz.answer);

  bookmark(id: string): void {
    this.progress.toggleBookmark(id);
  }

  complete(id: string): void {
    this.celebrate.fromGain(this.progress.completeLesson(id, this.daily() === '1'));
  }

  submit(id: string): void {
    const lesson = this.lesson();
    if (!lesson || this.picked() === null) return;
    this.submitted.set(true);
    const correct = this.picked() === lesson.quiz.answer;
    this.celebrate.fromGain(this.progress.recordQuiz(id, correct));
  }

  saveNote(id: string, event: Event): void {
    this.progress.setNote(id, (event.target as HTMLTextAreaElement).value);
  }
}

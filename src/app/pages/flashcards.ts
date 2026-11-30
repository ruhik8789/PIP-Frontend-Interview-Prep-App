import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Catalog } from '../core/catalog';
import { Insights } from '../core/insights';
import { ProgressStore } from '../core/progress.store';

@Component({
  selector: 'app-flashcards',
  imports: [RouterLink],
  host: { class: 'block rise' },
  template: `
    <p class="eyebrow">Flashcards</p>
    <h1 class="display mt-2 text-4xl">Front of the card is the question. Back is one sentence.</h1>
    @if (card(); as lesson) {
      <button type="button" class="card mt-6 min-h-56 w-full p-6 text-left" (click)="flipped.update((value) => !value)">
        <p class="eyebrow">{{ flipped() ? 'Answer' : 'Prompt' }} · space or click</p>
        <p class="display mt-3 text-3xl">{{ flipped() ? lesson.definition : lesson.title }}</p>
        @if (flipped()) {
          <p class="muted mt-3">{{ lesson.analogy }}</p>
        }
      </button>
      <div class="mt-4 flex gap-2">
        <button type="button" class="btn-ghost" (click)="mark(lesson.id, false)">Still fuzzy</button>
        <button type="button" class="btn-primary" (click)="mark(lesson.id, true)">I know it</button>
      </div>
    } @else {
      <p class="muted mt-4">You know this deck. <a routerLink="/interview/mock">Sit a mock</a>.</p>
    }
  `,
})
export class FlashcardsPage {
  private readonly catalog = inject(Catalog);
  private readonly insights = inject(Insights);
  private readonly progress = inject(ProgressStore);
  readonly flipped = signal(false);
  readonly cursor = signal(0);
  readonly deck = computed(() => {
    const known = new Set(this.progress.state().knownCardIds);
    const ordered = [...this.insights.due(), ...this.catalog.pathLessons(), ...this.catalog.bankLessons()];
    const seen = new Set<string>();
    const fresh = ordered.filter((lesson) => {
      if (known.has(lesson.id) || seen.has(lesson.id)) return false;
      seen.add(lesson.id);
      return true;
    });
    return fresh.length ? fresh : this.catalog.pathLessons();
  });
  readonly card = computed(() => this.deck()[this.cursor() % Math.max(this.deck().length, 1)]);

  constructor() {
    window.addEventListener('keydown', this.onKey);
    inject(DestroyRef).onDestroy(() => window.removeEventListener('keydown', this.onKey));
  }

  mark(id: string, known: boolean): void {
    this.progress.knowCard(id, known);
    this.flipped.set(false);
    this.cursor.update((value) => value + 1);
  }

  private readonly onKey = (event: KeyboardEvent) => {
    if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) return;
    if (event.code === 'Space') {
      event.preventDefault();
      this.flipped.update((value) => !value);
    }
  };
}

import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Catalog } from '../core/catalog';
import { Coach } from '../core/coach';
import { Insights } from '../core/insights';
import { ProgressStore } from '../core/progress.store';

interface Turn {
  role: 'you' | 'pip';
  text: string;
  lessonId?: string;
}

@Component({
  selector: 'app-coach',
  imports: [RouterLink],
  host: { class: 'block rise' },
  template: `
    <p class="eyebrow">Pip Coach</p>
    <h1 class="display mt-2 text-4xl">Answers from the lessons, not from a guess.</h1>
    <p class="muted mt-3 max-w-2xl">Pip will not invent a framework API. If a lesson does not cover it, the coach says so. A future model can sit behind this same retrieval step.</p>
    <div class="mt-4 flex flex-wrap gap-2">
      @for (prompt of starters; track prompt) {
        <button type="button" class="chip" (click)="ask(prompt)">{{ prompt }}</button>
      }
    </div>
    <div class="mt-4 grid gap-3">
      @for (turn of turns(); track $index) {
        <article class="card p-4" [class.bg-ink]="turn.role === 'pip'" [class.text-paper]="turn.role === 'pip'">
          <p class="whitespace-pre-wrap">{{ turn.text }}</p>
          @if (turn.lessonId) {
            <a class="mt-3 inline-block font-semibold underline" [routerLink]="lessonLink(turn.lessonId)">Open the lesson</a>
          }
        </article>
      }
    </div>
    <form class="mt-4 flex gap-2" (submit)="submit($event)">
      <label class="sr-only" for="ask">Ask Pip</label>
      <input id="ask" class="field" [value]="draft()" (input)="draft.set(text($event))" placeholder="Explain closures like I am tired" />
      <button class="btn-primary" type="submit">Ask</button>
    </form>
    <section class="card mt-6 p-5">
      <h2 class="font-semibold">Resume hints</h2>
      <p class="muted mt-1">Paste a skills line. Pip maps words it recognizes to lessons. It does not score you as a person.</p>
      <textarea class="field mt-3 min-h-24" [value]="resume()" (input)="resume.set(area($event))"></textarea>
      <button type="button" class="btn mt-3" (click)="mapResume()">Suggest lessons</button>
      <ul class="mt-3 space-y-2">
        @for (pick of picks(); track pick.lesson.id) {
          <li>
            <a class="font-semibold" [routerLink]="['/learn', pick.lesson.moduleId, pick.lesson.id]">{{ pick.lesson.title }}</a>
            <p class="muted">{{ pick.reason }}</p>
          </li>
        }
      </ul>
    </section>
  `,
})
export class CoachPage {
  private readonly coach = inject(Coach);
  private readonly catalog = inject(Catalog);
  private readonly progress = inject(ProgressStore);
  private readonly insights = inject(Insights);
  readonly starters = ['What should I study tonight?', 'Explain the event loop', 'How do Angular signals differ from effects?'];
  readonly draft = signal('');
  readonly resume = signal('');
  readonly turns = signal<Turn[]>([
    {
      role: 'pip',
      text: 'Ask for a topic, or ask what to study tonight. I will answer with the analogy first.',
    },
  ]);
  readonly picks = signal<{ lesson: { id: string; moduleId: string; title: string }; reason: string }[]>([]);

  text(event: Event): string {
    return (event.target as HTMLInputElement).value;
  }

  area(event: Event): string {
    return (event.target as HTMLTextAreaElement).value;
  }

  submit(event: Event): void {
    event.preventDefault();
    this.ask(this.draft());
    this.draft.set('');
  }

  ask(question: string): void {
    const trimmed = question.trim();
    if (!trimmed) return;
    const weak = this.insights.report().weakest?.id;
    const reply = this.coach.ask(trimmed, this.progress.profile(), weak);
    this.turns.update((turns) => [
      ...turns,
      { role: 'you', text: trimmed },
      { role: 'pip', text: reply.text, lessonId: reply.lessonId },
    ]);
  }

  lessonLink(id: string): string[] {
    const lesson = this.catalog.lesson(id);
    return lesson ? ['/learn', lesson.moduleId, lesson.id] : ['/learn'];
  }

  mapResume(): void {
    this.picks.set(this.coach.fromResume(this.resume()));
  }
}

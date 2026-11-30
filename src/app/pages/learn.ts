import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Catalog } from '../core/catalog';
import { ProgressStore } from '../core/progress.store';

@Component({
  selector: 'app-learn',
  imports: [RouterLink],
  host: { class: 'block rise' },
  template: `
    <p class="eyebrow">Curriculum</p>
    <h1 class="display mt-2 text-4xl sm:text-5xl">Learn the thing you can draw.</h1>
    <p class="muted mt-3 max-w-2xl text-lg">The guided path is one idea a night. The question bank is the wider set you can search, revise, and quiz.</p>
    <label class="mt-6 block max-w-md">
      <span class="sr-only">Search lessons</span>
      <input class="field" placeholder="Search closures, signals, grid…" [value]="query()" (input)="query.set(value($event))" />
    </label>
    @if (query().trim()) {
      <div class="mt-6 grid gap-3">
        @for (lesson of results(); track lesson.id) {
          <a class="card card-hover p-4" [routerLink]="['/learn', lesson.moduleId, lesson.id]">
            <p class="font-semibold">{{ lesson.title }}</p>
            <p class="muted">{{ lesson.hook }}</p>
          </a>
        } @empty {
          <p class="muted">Nothing in the guided lessons matches that. Try the coach, or browse a module.</p>
        }
      </div>
    } @else {
      <div class="mt-6 grid gap-4 md:grid-cols-2">
        @for (module of catalog.modules; track module.id) {
          <a class="card card-hover p-5" [routerLink]="['/learn', module.id]">
            <p class="eyebrow">{{ module.kicker }}</p>
            <h2 class="display mt-2 text-3xl">{{ module.name }}</h2>
            <p class="muted mt-2">{{ module.promise }}</p>
            <p class="mt-4 text-sm font-semibold">{{ done(module.id) }}/{{ pathCount(module.id) }} guided · {{ bankCount(module.id) }} in the bank</p>
          </a>
        }
      </div>
    }
  `,
})
export class LearnPage {
  protected readonly catalog = inject(Catalog);
  private readonly progress = inject(ProgressStore);
  readonly query = signal('');

  protected readonly results = computed(() => {
    const q = this.query().trim().toLowerCase();
    if (!q) return [];
    return this.catalog.lessons.filter((lesson) =>
      `${lesson.title} ${lesson.hook} ${lesson.topic}`.toLowerCase().includes(q),
    );
  });

  value(event: Event): string {
    return (event.target as HTMLInputElement).value;
  }

  pathCount(id: string): number {
    return this.catalog.lessons.filter((lesson) => lesson.moduleId === id && lesson.kind !== 'bank').length;
  }

  bankCount(id: string): number {
    return this.catalog.lessons.filter((lesson) => lesson.moduleId === id && lesson.kind === 'bank').length;
  }

  done(id: string): number {
    const complete = this.progress.state().completedLessonIds;
    return this.catalog.lessons.filter(
      (lesson) => lesson.moduleId === id && lesson.kind !== 'bank' && complete.includes(lesson.id),
    ).length;
  }
}

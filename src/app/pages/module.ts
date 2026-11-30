import { Component, computed, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Catalog } from '../core/catalog';
import { ProgressStore } from '../core/progress.store';

@Component({
  selector: 'app-module',
  imports: [RouterLink],
  host: { class: 'block rise' },
  template: `
    @if (module(); as module) {
      <a class="text-sm font-semibold" routerLink="/learn">All modules</a>
      <p class="eyebrow mt-4">{{ module.kicker }}</p>
      <h1 class="display mt-2 text-4xl sm:text-5xl">{{ module.name }}</h1>
      <p class="muted mt-3 max-w-2xl text-lg">{{ module.promise }}</p>
      <h2 class="display mt-8 text-3xl">Guided path</h2>
      <div class="mt-4 grid gap-3">
        @for (lesson of pathLessons(); track lesson.id) {
          <a class="card card-hover flex items-start justify-between gap-4 p-4" [routerLink]="['/learn', lesson.moduleId, lesson.id]">
            <span>
              <span class="text-xs font-bold tracking-widest uppercase text-pip-deep">{{ lesson.topic }} · {{ lesson.difficulty }}</span>
              <span class="mt-1 block text-lg font-semibold">{{ lesson.title }}</span>
              <span class="muted mt-1 block">{{ lesson.hook }}</span>
            </span>
            <span class="chip shrink-0">{{ done(lesson.id) ? 'Done' : lesson.minutes + ' min' }}</span>
          </a>
        }
      </div>
      <section class="mt-10">
        <h2 class="display text-3xl">Question bank · {{ bankLessons().length }}</h2>
        <p class="muted mt-2 max-w-2xl">Each card is a full question: what it is, why it exists, how it fails, and a check. Search it when you are revising. The guided path stays the evening plan.</p>
        <label class="mt-4 block max-w-md">
          <span class="sr-only">Search this bank</span>
          <input class="field" placeholder="Search this module" [value]="query()" (input)="query.set(text($event))" />
        </label>
        <div class="mt-3 flex flex-wrap gap-2">
          <button type="button" class="chip" [class.chip-on]="topic() === ''" (click)="topic.set('')">All topics</button>
          @for (name of topics(); track name) {
            <button type="button" class="chip" [class.chip-on]="topic() === name" (click)="topic.set(name)">{{ name }}</button>
          }
        </div>
        <div class="mt-4 grid gap-2">
          @for (lesson of visibleBank(); track lesson.id) {
            <a class="card card-hover flex items-start justify-between gap-4 px-4 py-3" [routerLink]="['/learn', lesson.moduleId, lesson.id]">
              <span>
                <span class="text-xs font-bold tracking-widest uppercase text-pip-deep">{{ lesson.topic }}</span>
                <span class="mt-1 block font-semibold">{{ lesson.title }}</span>
              </span>
              <span class="chip shrink-0">{{ done(lesson.id) ? 'Done' : 'Open' }}</span>
            </a>
          } @empty {
            <p class="muted">Nothing in this bank matches.</p>
          }
        </div>
        @if (filteredBank().length > visibleBank().length) {
          <button type="button" class="btn mt-4" (click)="limit.update((value) => value + 40)">Show more</button>
        }
      </section>
    } @else {
      <p>That module is not on the map. <a routerLink="/learn">Back to learn</a>.</p>
    }
  `,
})
export class ModulePage {
  readonly moduleId = input('');
  private readonly catalog = inject(Catalog);
  private readonly progress = inject(ProgressStore);
  protected readonly module = computed(() => this.catalog.module(this.moduleId()));
  readonly query = signal('');
  readonly topic = signal('');
  readonly limit = signal(30);
  protected readonly pathLessons = computed(() => this.scoped().filter((lesson) => lesson.kind !== 'bank'));
  protected readonly bankLessons = computed(() => this.scoped().filter((lesson) => lesson.kind === 'bank'));
  protected readonly topics = computed(() => [...new Set(this.bankLessons().map((lesson) => lesson.topic))]);
  protected readonly filteredBank = computed(() => {
    const q = this.query().trim().toLowerCase();
    const topic = this.topic();
    return this.bankLessons().filter((lesson) => {
      const topicOk = !topic || lesson.topic === topic;
      const text = `${lesson.title} ${lesson.topic} ${lesson.definition}`.toLowerCase();
      return topicOk && (!q || text.includes(q));
    });
  });
  protected readonly visibleBank = computed(() => this.filteredBank().slice(0, this.limit()));

  private scoped() {
    const id = this.module()?.id;
    return id ? this.catalog.byModule(id) : [];
  }

  text(event: Event): string {
    return (event.target as HTMLInputElement).value;
  }

  done(id: string): boolean {
    return this.progress.state().completedLessonIds.includes(id);
  }
}

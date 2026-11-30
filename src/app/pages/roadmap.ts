import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Catalog } from '../core/catalog';
import { ProgressStore } from '../core/progress.store';

@Component({
  selector: 'app-roadmap',
  imports: [RouterLink],
  host: { class: 'block rise' },
  template: `
    <p class="eyebrow">Suggested order</p>
    <h1 class="display mt-2 text-4xl sm:text-5xl">A path, not a lock.</h1>
    <p class="muted mt-3 max-w-2xl">Skip ahead if your evenings are Angular-only. The order is the one a balanced 60-day plan uses.</p>
    <ol class="mt-8 space-y-8 border-l border-line pl-6 dark:border-night-line">
      @for (module of catalog.modules; track module.id; let index = $index) {
        <li class="relative">
          <span class="absolute -left-[34px] grid h-7 w-7 place-items-center rounded-full bg-pip text-sm font-bold text-white">{{ index + 1 }}</span>
          <h2 class="text-2xl font-semibold">{{ module.name }}</h2>
          <p class="muted">{{ module.promise }}</p>
          <div class="mt-3 flex flex-wrap gap-2">
            @for (lesson of lessons(module.id); track lesson.id) {
              <a class="chip" [class.chip-on]="done(lesson.id)" [routerLink]="['/learn', lesson.moduleId, lesson.id]">{{ lesson.title }}</a>
            }
          </div>
        </li>
      }
    </ol>
    <p class="muted mt-8 text-sm">Filled chips are lessons you can already explain.</p>
  `,
})
export class RoadmapPage {
  protected readonly catalog = inject(Catalog);
  private readonly progress = inject(ProgressStore);
  lessons(id: Parameters<Catalog['byModule']>[0]) {
    return this.catalog.byModule(id);
  }

  done(id: string): boolean {
    return this.progress.state().completedLessonIds.includes(id);
  }
}

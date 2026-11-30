import { Component, inject, signal } from '@angular/core';
import { Catalog } from '../core/catalog';
import { moduleName } from '../core/gamification';

@Component({
  selector: 'app-cheats',
  host: { class: 'block rise' },
  template: `
    <div class="no-print flex flex-wrap items-end justify-between gap-3">
      <div>
        <p class="eyebrow">Cheat sheets</p>
        <h1 class="display mt-2 text-4xl">The page you can reread in a cab.</h1>
      </div>
      <button type="button" class="btn-ghost" (click)="print()">Print this sheet</button>
    </div>
    <div class="no-print mt-4 flex flex-wrap gap-2">
      @for (sheet of catalog.cheats; track sheet.moduleId) {
        <button type="button" class="chip" [class.chip-on]="active() === sheet.moduleId" (click)="active.set(sheet.moduleId)">{{ moduleName(sheet.moduleId) }}</button>
      }
    </div>
    @if (sheet(); as current) {
      <article class="card mt-4 p-6">
        <h2 class="display text-3xl">{{ current.title }}</h2>
        <p class="mt-2 text-lg">{{ current.morningOf }}</p>
        @for (section of current.sections; track section.heading) {
          <h3 class="mt-5 font-semibold">{{ section.heading }}</h3>
          <ul class="mt-2 list-disc space-y-1 pl-5">
            @for (line of section.lines; track line) { <li>{{ line }}</li> }
          </ul>
        }
      </article>
    }
  `,
})
export class CheatsPage {
  protected readonly catalog = inject(Catalog);
  protected readonly moduleName = moduleName;
  readonly active = signal(this.catalog.cheats[0]?.moduleId ?? 'html');
  readonly sheet = () => this.catalog.cheats.find((item) => item.moduleId === this.active());

  print(): void {
    window.print();
  }
}

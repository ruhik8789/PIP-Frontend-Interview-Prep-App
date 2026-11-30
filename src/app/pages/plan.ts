import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Catalog } from '../core/catalog';
import { buildPlan, currentWeekIndex } from '../core/plan';
import { ProgressStore } from '../core/progress.store';
import { ProfileForm } from '../shared/profile-form';

@Component({
  selector: 'app-plan',
  imports: [RouterLink, ProfileForm],
  host: { class: 'block rise' },
  template: `
    <p class="eyebrow">Personalized plan</p>
    <h1 class="display mt-2 text-4xl">Sixty or ninety evenings.</h1>
    @if (progress.profile(); as profile) {
      <p class="muted mt-3 max-w-2xl">{{ profile.minutes }} minutes a night, aimed at {{ profile.days }} days. The week you are in is highlighted. Edit the shape anytime. The start date stays, so the streak of weeks does not reset.</p>
      <ol class="mt-6 grid gap-3">
        @for (week of weeks(); track week.index) {
          <li class="card p-4" [class.chip-on]="week.index === current()">
            <p class="text-sm font-bold">Week {{ week.index + 1 }}</p>
            <h2 class="text-xl font-semibold">{{ week.title }}</h2>
            <p class="mt-1">{{ week.detail }}</p>
          </li>
        }
      </ol>
      <div class="card mt-6 p-5">
        <h2 class="font-semibold">Adjust the plan</h2>
        <div class="mt-4"><app-profile-form /></div>
      </div>
    } @else {
      <div class="card mt-4 p-5">
        <app-profile-form />
      </div>
    }
    <a class="mt-4 inline-block font-semibold" routerLink="/">Back to today</a>
  `,
})
export class PlanPage {
  protected readonly progress = inject(ProgressStore);
  private readonly catalog = inject(Catalog);
  readonly weeks = computed(() => {
    const profile = this.progress.profile();
    return profile ? buildPlan(profile, this.catalog.lessons) : [];
  });
  readonly current = computed(() => {
    const profile = this.progress.profile();
    return profile ? currentWeekIndex(profile.startDate, this.weeks().length) : 0;
  });
}

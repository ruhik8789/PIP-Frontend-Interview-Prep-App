import { Component, inject, signal } from '@angular/core';
import { Focus, Yoe } from '../core/models';
import { isoDate } from '../core/gamification';
import { FOCUS_OPTIONS, YOE_OPTIONS } from '../core/models';
import { ProgressStore } from '../core/progress.store';

@Component({
  selector: 'app-profile-form',
  template: `
    <form class="grid gap-4" (submit)="save($event)">
      <label class="grid gap-1 font-semibold">
        What should Pip call you?
        <input class="field font-normal" [value]="name()" (input)="name.set(inputValue($event))" />
      </label>
      <fieldset class="grid gap-2">
        <legend class="font-semibold">Experience</legend>
        @for (option of yoeOptions; track option.id) {
          <button type="button" class="card-hover card px-4 py-3 text-left" [class.chip-on]="yoe() === option.id" (click)="yoe.set(option.id)">
            <span class="font-semibold">{{ option.label }}</span>
            <span class="mt-1 block text-sm opacity-80">{{ option.detail }}</span>
          </button>
        }
      </fieldset>
      <fieldset class="grid gap-2">
        <legend class="font-semibold">Focus</legend>
        <div class="flex flex-wrap gap-2">
          @for (option of focusOptions; track option.id) {
            <button type="button" class="chip" [class.chip-on]="focus() === option.id" (click)="focus.set(option.id)">{{ option.label }}</button>
          }
        </div>
      </fieldset>
      <fieldset class="grid gap-2">
        <legend class="font-semibold">Evenings</legend>
        <div class="flex flex-wrap gap-2">
          @for (days of [60, 90]; track days) {
            <button type="button" class="chip" [class.chip-on]="horizon() === days" (click)="horizon.set($any(days))">{{ days }} days</button>
          }
          @for (minutes of [30, 45, 60]; track minutes) {
            <button type="button" class="chip" [class.chip-on]="minutesPer() === minutes" (click)="minutesPer.set($any(minutes))">{{ minutes }} min</button>
          }
        </div>
      </fieldset>
      <button class="btn-primary w-fit" type="submit">Build my evenings</button>
    </form>
  `,
})
export class ProfileForm {
  private readonly progress = inject(ProgressStore);
  readonly yoeOptions = YOE_OPTIONS;
  readonly focusOptions = FOCUS_OPTIONS;
  readonly name = signal(this.progress.profile()?.name ?? '');
  readonly yoe = signal<Yoe>(this.progress.profile()?.yoe ?? '1-3');
  readonly focus = signal<Focus>(this.progress.profile()?.focus ?? 'balanced');
  readonly horizon = signal<60 | 90>(this.progress.profile()?.days ?? 60);
  readonly minutesPer = signal<30 | 45 | 60>(this.progress.profile()?.minutes ?? 45);

  inputValue(event: Event): string {
    return (event.target as HTMLInputElement).value;
  }

  save(event: Event): void {
    event.preventDefault();
    const existing = this.progress.profile();
    this.progress.setProfile({
      name: this.name().trim() || 'friend',
      yoe: this.yoe(),
      focus: this.focus(),
      days: this.horizon(),
      minutes: this.minutesPer(),
      startDate: existing?.startDate || isoDate(new Date()),
    });
  }
}

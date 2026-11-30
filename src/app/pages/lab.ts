import { Component, Injectable, computed, effect, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { email, form, FormField, required } from '@angular/forms/signals';
import { Observable, Subject, switchMap } from 'rxjs';

@Injectable()
class Tray {
  private static next = 1;
  readonly label = 'Tray ' + Tray.next++;
  readonly value = signal(0);
}

@Component({
  selector: 'app-tray-chip',
  template: `<button type="button" class="btn" (click)="tray.value.update((value) => value + 1)">{{ tray.label }} · {{ tray.value() }}</button>`,
})
class TrayChip {
  readonly tray = inject(Tray);
}

@Component({
  selector: 'app-tray-own',
  providers: [Tray],
  template: `<button type="button" class="btn-ghost" (click)="tray.value.update((value) => value + 1)">Own {{ tray.label }} · {{ tray.value() }}</button>`,
})
class TrayOwn {
  readonly tray = inject(Tray);
}

@Component({
  selector: 'app-lab',
  imports: [FormField, TrayChip, TrayOwn],
  providers: [Tray],
  host: { class: 'block rise' },
  template: `
    <p class="eyebrow">Angular 21 lab</p>
    <h1 class="display mt-2 text-4xl">Real signals, a real injector, an experimental form.</h1>
    <div class="mt-4 flex flex-wrap gap-2">
      @for (tab of tabs; track tab.id) {
        <button type="button" class="chip" [class.chip-on]="panel() === tab.id" (click)="panel.set(tab.id)">{{ tab.label }}</button>
      }
    </div>

    @if (panel() === 'signals') {
      <section class="card mt-4 p-5">
        <p class="muted">Move the sliders. The effect log only changes when total changes, because that is what it read.</p>
        <div class="mt-4 grid gap-3 sm:grid-cols-3">
          <label class="rounded-2xl bg-paper-2 p-4 dark:bg-night">Price
            <input class="mt-2 block w-full" type="range" min="100" max="900" [value]="price()" (input)="price.set(number($event))" />
            <span class="display mt-2 block text-3xl">{{ price() }}</span>
          </label>
          <label class="rounded-2xl bg-paper-2 p-4 dark:bg-night">Qty
            <input class="mt-2 block w-full" type="range" min="1" max="8" [value]="qty()" (input)="qty.set(number($event))" />
            <span class="display mt-2 block text-3xl">{{ qty() }}</span>
          </label>
          <div class="rounded-2xl bg-pip p-4 text-white">
            <p class="text-xs font-bold tracking-widest uppercase">Total</p>
            <p class="display text-4xl">{{ total() }}</p>
          </div>
        </div>
        <ul class="mt-4 space-y-1 font-mono text-sm">
          @for (line of effectLog(); track $index) { <li>{{ line }}</li> }
        </ul>
      </section>
    }

    @if (panel() === 'rxjs') {
      <section class="card mt-4 p-5">
        <p>Each city starts a 400ms “request”. switchMap cancels the previous one. Click two cities quickly.</p>
        <div class="mt-4 flex flex-wrap gap-2">
          @for (city of cities; track city) {
            <button type="button" class="btn" (click)="queries.next(city)">{{ city }}</button>
          }
        </div>
        <p class="mt-4 font-semibold">Latest: {{ result() || 'none yet' }}</p>
        <ul class="mt-2 space-y-1 font-mono text-sm">
          @for (line of rxLog(); track $index) { <li>{{ line }}</li> }
        </ul>
      </section>
    }

    @if (panel() === 'di') {
      <section class="card mt-4 grid gap-4 p-5">
        <p>The two filled buttons share this page’s Tray. The outline button provided its own. Same token, different receptionist.</p>
        <div class="flex flex-wrap gap-2">
          <app-tray-chip />
          <app-tray-chip />
          <app-tray-own />
        </div>
      </section>
    }

    @if (panel() === 'forms') {
      <section class="card mt-4 p-5">
        <p class="muted">Signal forms are experimental in Angular 21. This one is live. Reactive forms are still the stable interview baseline.</p>
        <form class="mt-4 grid gap-3" (submit)="$event.preventDefault()">
          <label class="grid gap-1 font-semibold">Name
            <input class="field font-normal" [formField]="signup.name" />
          </label>
          <label class="grid gap-1 font-semibold">Email
            <input class="field font-normal" type="email" [formField]="signup.email" />
          </label>
          <p>{{ signup().valid() ? 'Ready to submit.' : 'Name and a real email, then it lights up.' }}</p>
          @for (error of signup.email().errors(); track $index) {
            <p class="text-sm text-pip-deep">{{ error.message || error.kind }}</p>
          }
        </form>
      </section>
    }

    @if (panel() === 'routing') {
      <section class="card mt-4 p-5">
        <ol class="space-y-3">
          <li><strong>URL.</strong> /orders/:id is the screen. Refresh must reopen it.</li>
          <li><strong>Guard.</strong> A functional guard returns true or a UrlTree. False only cancels.</li>
          <li><strong>Lazy.</strong> loadComponent keeps the feature out of the first bundle, unless a barrel imports it.</li>
          <li><strong>Interceptor.</strong> Tokens ride on HTTP, not on the route. A 401 handler should redirect once.</li>
        </ol>
      </section>
    }
  `,
})
export class LabPage {
  readonly tabs = [
    { id: 'signals' as const, label: 'Signals' },
    { id: 'rxjs' as const, label: 'RxJS' },
    { id: 'di' as const, label: 'Dependency injection' },
    { id: 'forms' as const, label: 'Signal form' },
    { id: 'routing' as const, label: 'Routing' },
  ];
  readonly panel = signal<(typeof this.tabs)[number]['id']>('signals');
  readonly price = signal(499);
  readonly qty = signal(1);
  readonly total = computed(() => this.price() * this.qty());
  readonly effectLog = signal<string[]>([]);
  readonly model = signal({ name: '', email: '' });
  readonly signup = form(this.model, (path) => {
    required(path.name);
    required(path.email);
    email(path.email);
  });
  readonly cities = ['Pune', 'Jaipur', 'Kochi'];
  readonly queries = new Subject<string>();
  readonly result = signal('');
  readonly rxLog = signal<string[]>([]);
  private requestId = 0;

  constructor() {
    effect(() => {
      const line = `effect saw ${this.total()}`;
      this.effectLog.update((rows) => [line, ...rows].slice(0, 5));
    });
    this.queries
      .pipe(
        switchMap(
          (query) =>
            new Observable<string>((subscriber) => {
              const id = ++this.requestId;
              let finished = false;
              this.rxLog.update((rows) => [`start ${query} #${id}`, ...rows].slice(0, 6));
              const handle = setTimeout(() => {
                finished = true;
                subscriber.next(`${query} #${id}`);
                subscriber.complete();
              }, 400);
              return () => {
                clearTimeout(handle);
                if (!finished) {
                  this.rxLog.update((rows) => [`cancel ${query} #${id}`, ...rows].slice(0, 6));
                }
              };
            }),
        ),
        takeUntilDestroyed(),
      )
      .subscribe((value) => this.result.set(value));
  }

  number(event: Event): number {
    return Number((event.target as HTMLInputElement).value);
  }
}

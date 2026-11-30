import { Component, DestroyRef, inject, input, signal } from '@angular/core';
import { VisualSpec } from '../core/models';

@Component({
  selector: 'app-visual',
  template: `
    <section class="card p-5 sm:p-6">
      <p class="eyebrow">See it</p>
      <h2 class="display mt-2 text-3xl">{{ visual().title }}</h2>
      <p class="muted mt-2 max-w-2xl">{{ visual().caption }}</p>
      <div class="mt-5">
        @switch (visual().kind) {
          @case ('flex') {
            <div class="flex flex-wrap gap-2">
              <button type="button" class="chip" [class.chip-on]="direction() === 'row'" (click)="direction.set('row')">Row</button>
              <button type="button" class="chip" [class.chip-on]="direction() === 'column'" (click)="direction.set('column')">Column</button>
              <button type="button" class="chip" [class.chip-on]="justify() === 'space-between'" (click)="justify.set('space-between')">Space between</button>
              <button type="button" class="chip" [class.chip-on]="justify() === 'center'" (click)="justify.set('center')">Center</button>
              <button type="button" class="chip" [class.chip-on]="align() === 'stretch'" (click)="align.set('stretch')">Stretch</button>
              <button type="button" class="chip" [class.chip-on]="align() === 'center'" (click)="align.set('center')">Align center</button>
            </div>
            <div
              class="mt-4 flex min-h-40 gap-3 rounded-2xl bg-paper-2 p-4 dark:bg-night"
              [style.flex-direction]="direction()"
              [style.justify-content]="justify()"
              [style.align-items]="align()"
            >
              @for (box of ['Nav', 'Search', 'Cart']; track box) {
                <div class="grid min-h-14 min-w-16 place-items-center rounded-2xl bg-pip px-3 font-semibold text-white">{{ box }}</div>
              }
            </div>
          }
          @case ('grid') {
            <label class="text-sm font-semibold">
              Columns {{ columns() }}
              <input class="mt-2 block w-full" type="range" min="1" max="4" [value]="columns()" (input)="setColumns($event)" />
            </label>
            <div class="mt-4 grid gap-3" [style.grid-template-columns]="'repeat(' + columns() + ', minmax(0, 1fr))'">
              @for (card of cards; track card) {
                <div class="rounded-2xl bg-paper-2 px-3 py-6 text-center font-semibold dark:bg-night">{{ card }}</div>
              }
            </div>
          }
          @case ('specificity') {
            <label class="text-sm font-semibold" for="selector">Selector</label>
            <input id="selector" class="field mt-2 font-mono" [value]="selector()" (input)="onSelector($event)" />
            <div class="mt-4 grid grid-cols-3 gap-3 text-center">
              @for (part of parts(); track part.label) {
                <div class="rounded-2xl bg-paper-2 p-4 dark:bg-night">
                  <p class="display text-3xl">{{ part.value }}</p>
                  <p class="muted text-sm">{{ part.label }}</p>
                </div>
              }
            </div>
            <p class="muted mt-3 text-sm">A teaching count for simple selectors. :is(), :where(), and :not() have extra rules.</p>
          }
          @case ('event-loop') {
            <div class="flex flex-wrap gap-2">
              <button type="button" class="btn-ghost" (click)="step(-1)">Back</button>
              <button type="button" class="btn-primary" (click)="play()">{{ playing() ? 'Pause' : 'Play' }}</button>
              <button type="button" class="btn-ghost" (click)="step(1)">Next</button>
            </div>
            <p class="mt-4 font-semibold">{{ frame().say }}</p>
            <div class="mt-4 grid gap-3 sm:grid-cols-4">
              <div class="rounded-2xl bg-paper-2 p-3 dark:bg-night">
                <p class="eyebrow">Stack</p>
                <p class="mt-2">{{ frame().stack.join(', ') || 'empty' }}</p>
              </div>
              <div class="rounded-2xl bg-paper-2 p-3 dark:bg-night">
                <p class="eyebrow">Microtasks</p>
                <p class="mt-2">{{ frame().micro.join(', ') || 'empty' }}</p>
              </div>
              <div class="rounded-2xl bg-paper-2 p-3 dark:bg-night">
                <p class="eyebrow">Tasks</p>
                <p class="mt-2">{{ frame().macro.join(', ') || 'empty' }}</p>
              </div>
              <div class="rounded-2xl bg-ink p-3 text-paper">
                <p class="text-xs font-bold tracking-widest uppercase text-gold">Output</p>
                <p class="mt-2">{{ frame().output.join(' → ') || '…' }}</p>
              </div>
            </div>
          }
          @case ('closure') {
            <div class="grid gap-3 sm:grid-cols-2">
              <button type="button" class="card p-4 text-left" (click)="bump('a')">
                <p class="eyebrow">Backpack A</p>
                <p class="display mt-2 text-4xl">{{ countA() }}</p>
                <p class="muted mt-1">Its own count</p>
              </button>
              <button type="button" class="card p-4 text-left" (click)="bump('b')">
                <p class="eyebrow">Backpack B</p>
                <p class="display mt-2 text-4xl">{{ countB() }}</p>
                <p class="muted mt-1">A different count</p>
              </button>
            </div>
          }
          @case ('signals') {
            <div class="grid gap-3 sm:grid-cols-3">
              <label class="rounded-2xl bg-paper-2 p-4 dark:bg-night">
                <span class="eyebrow">price</span>
                <input class="mt-3 block w-full" type="range" min="100" max="900" [value]="price()" (input)="setPrice($event)" />
                <span class="display mt-2 block text-3xl">{{ price() }}</span>
              </label>
              <label class="rounded-2xl bg-paper-2 p-4 dark:bg-night">
                <span class="eyebrow">qty</span>
                <input class="mt-3 block w-full" type="range" min="1" max="8" [value]="qty()" (input)="setQty($event)" />
                <span class="display mt-2 block text-3xl">{{ qty() }}</span>
              </label>
              <div class="rounded-2xl bg-pip p-4 text-white">
                <p class="text-xs font-bold tracking-widest uppercase">computed total</p>
                <p class="display mt-2 text-4xl">{{ total() }}</p>
                <p class="mt-1 text-sm text-white/80">Reads both. Nothing else wakes it.</p>
              </div>
            </div>
          }
          @case ('compare') {
            <div class="grid gap-3 sm:grid-cols-2">
              <div class="rounded-2xl bg-paper-2 p-4 dark:bg-night">
                <h3 class="font-semibold">{{ visual().left?.title }}</h3>
                <ul class="mt-2 space-y-1">
                  @for (point of visual().left?.points ?? []; track point) {
                    <li>{{ point }}</li>
                  }
                </ul>
              </div>
              <div class="rounded-2xl bg-ink p-4 text-paper">
                <h3 class="font-semibold">{{ visual().right?.title }}</h3>
                <ul class="mt-2 space-y-1">
                  @for (point of visual().right?.points ?? []; track point) {
                    <li>{{ point }}</li>
                  }
                </ul>
              </div>
            </div>
          }
          @default {
            <ol class="space-y-3">
              @for (step of visual().steps ?? []; track step.label; let index = $index) {
                <li class="grid grid-cols-[auto_1fr] gap-3">
                  <span class="grid h-8 w-8 place-items-center rounded-full bg-pip text-sm font-bold text-white">{{ index + 1 }}</span>
                  <span>
                    <span class="font-semibold">{{ step.label }}</span>
                    <span class="muted block">{{ step.detail }}</span>
                  </span>
                </li>
              }
            </ol>
          }
        }
      </div>
    </section>
  `,
})
export class VisualStage {
  readonly visual = input.required<VisualSpec>();
  readonly direction = signal<'row' | 'column'>('row');
  readonly justify = signal('space-between');
  readonly align = signal('center');
  readonly columns = signal(3);
  readonly selector = signal('button.primary:hover');
  readonly index = signal(0);
  readonly playing = signal(false);
  readonly price = signal(499);
  readonly qty = signal(2);
  readonly total = () => this.price() * this.qty();
  readonly countA = signal(0);
  readonly countB = signal(0);
  readonly cards = ['Hero', 'Copy', 'Price', 'Cart'];
  readonly frames = FRAMES;
  private readonly a = makeCounter();
  private readonly b = makeCounter();
  private timer = 0;

  constructor() {
    inject(DestroyRef).onDestroy(() => window.clearInterval(this.timer));
  }

  frame() {
    return this.frames[this.index()] ?? this.frames[0];
  }

  parts() {
    const [ids, classes, elements] = scoreSelector(this.selector());
    return [
      { label: 'IDs', value: ids },
      { label: 'Classes', value: classes },
      { label: 'Elements', value: elements },
    ];
  }

  setColumns(event: Event): void {
    this.columns.set(Number((event.target as HTMLInputElement).value));
  }

  setPrice(event: Event): void {
    this.price.set(Number((event.target as HTMLInputElement).value));
  }

  setQty(event: Event): void {
    this.qty.set(Number((event.target as HTMLInputElement).value));
  }

  onSelector(event: Event): void {
    this.selector.set((event.target as HTMLInputElement).value);
  }

  bump(which: 'a' | 'b'): void {
    if (which === 'a') this.countA.set(this.a());
    else this.countB.set(this.b());
  }

  step(delta: number): void {
    const next = (this.index() + delta + this.frames.length) % this.frames.length;
    this.index.set(next);
  }

  play(): void {
    if (this.playing()) {
      this.playing.set(false);
      window.clearInterval(this.timer);
      return;
    }
    this.playing.set(true);
    this.timer = window.setInterval(() => this.step(1), 1300);
  }
}

function makeCounter(): () => number {
  let count = 0;
  return () => ++count;
}

function scoreSelector(raw: string): [number, number, number] {
  const selector = (raw.split(',')[0] ?? '').trim();
  const ids = selector.match(/#[A-Za-z_][\w-]*/g)?.length ?? 0;
  const classes = selector.match(/\.[\w-]+/g)?.length ?? 0;
  const attrs = selector.match(/\[[^\]]+\]/g)?.length ?? 0;
  const pseudos = selector.match(/:(?!:)[A-Za-z-]+/g)?.length ?? 0;
  const stripped = selector
    .replace(/#[A-Za-z_][\w-]*/g, ' ')
    .replace(/\.[\w-]+/g, ' ')
    .replace(/\[[^\]]+\]/g, ' ')
    .replace(/::?[A-Za-z-]+(\([^)]*\))?/g, ' ');
  const elements = stripped.match(/[A-Za-z_][\w-]*/g)?.length ?? 0;
  return [ids, classes + attrs + pseudos, elements];
}

const FRAMES = [
  { stack: ['script'], micro: [] as string[], macro: [] as string[], output: [] as string[], say: 'The script starts on the call stack. Nothing is queued yet.' },
  { stack: ['script'], micro: [], macro: [], output: ['1 sync'], say: 'The first log runs now. setTimeout only registers a task.' },
  { stack: ['script'], micro: ['then'], macro: ['timeout'], output: ['1 sync'], say: 'The promise schedules a microtask. The timer is a later task.' },
  { stack: ['script'], micro: ['then'], macro: ['timeout'], output: ['1 sync', '2 sync'], say: 'The second log is still synchronous. Then the stack can empty.' },
  { stack: [], micro: [], macro: ['timeout'], output: ['1 sync', '2 sync', '3 promise'], say: 'Microtasks flush before the browser looks at timers.' },
  { stack: [], micro: [], macro: [], output: ['1 sync', '2 sync', '3 promise', '4 timeout'], say: 'The timeout callback runs. A delay of 0 was never “now”.' },
];

import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { Catalog } from '../core/catalog';
import { Preset, WalkStep } from '../core/models';
import { DOM_SRCDOC, explainLines, runInWorker } from '../core/runner';

@Component({
  selector: 'app-playground',
  host: { class: 'block rise' },
  template: `
    <p class="eyebrow">JavaScript playground</p>
    <h1 class="display mt-2 text-4xl">Run it. Then say what the queues did.</h1>
    <p class="muted mt-3 max-w-2xl">Console mode runs in a worker so a runaway loop can be stopped. DOM mode is a sandboxed frame. Pip’s reading is a guide, not a debugger.</p>
    <div class="mt-4 flex flex-wrap gap-2">
      @for (preset of catalog.presets; track preset.id) {
        <button type="button" class="chip" [class.chip-on]="active()?.id === preset.id" (click)="load(preset)">{{ preset.name }}</button>
      }
    </div>
    <div class="mt-4 grid gap-4 xl:grid-cols-2">
      <section class="card p-4">
        <div class="flex flex-wrap items-center gap-2">
          <button type="button" class="chip" [class.chip-on]="mode() === 'console'" (click)="mode.set('console')">Console</button>
          <button type="button" class="chip" [class.chip-on]="mode() === 'dom'" (click)="mode.set('dom')">DOM preview</button>
          <button type="button" class="btn-primary ml-auto" [disabled]="running()" (click)="run()">{{ running() ? 'Running' : 'Run' }}</button>
        </div>
        <label class="sr-only" for="code">Code</label>
        <textarea id="code" class="field mt-3 min-h-80 font-mono text-sm" [value]="code()" (input)="code.set(text($event))"></textarea>
      </section>
      <div class="grid gap-4">
        <section class="card p-4" aria-live="polite">
          <h2 class="font-semibold">Output</h2>
          @if (error()) {
            <p class="mt-2 text-pip-deep">{{ error() }}</p>
          }
          <ul class="mt-2 space-y-1 font-mono text-sm">
            @for (log of logs(); track $index) {
              <li [class]="log.level === 'error' ? 'text-pip-deep' : ''">{{ log.text }}</li>
            } @empty {
              <li class="muted">Run the snippet. The order is the lesson.</li>
            }
          </ul>
          @if (mode() === 'dom') {
            <div class="mt-4 overflow-hidden rounded-2xl border border-line bg-white dark:border-night-line">
              <iframe class="h-56 w-full" title="DOM preview" sandbox="allow-scripts" [srcdoc]="srcdoc"></iframe>
              @if (domHtml()) {
                <p class="muted border-t border-line p-3 text-xs dark:border-night-line">The live buttons are in the frame above.</p>
              }
            </div>
            <p class="muted mt-2 text-sm">The frame is sandboxed. Click what you create. A tight loop can still freeze this tab — keep DOM examples small.</p>
          }
        </section>
        <section class="card p-4">
          <h2 class="font-semibold">Line by line</h2>
          <ol class="mt-3 space-y-3">
            @for (step of steps(); track step.line + step.say) {
              <li>
                <p class="text-sm font-bold">Line {{ step.line }}</p>
                <p>{{ step.say }}</p>
                <p class="muted text-sm">{{ step.memory }}</p>
              </li>
            }
          </ol>
        </section>
      </div>
    </div>
  `,
})
export class PlaygroundPage {
  readonly preset = input<string>();
  protected readonly catalog = inject(Catalog);
  readonly srcdoc = DOM_SRCDOC;
  readonly code = signal(this.catalog.presets[0]?.code ?? '');
  readonly mode = signal<'console' | 'dom'>('console');
  readonly logs = signal<{ level: string; text: string }[]>([]);
  readonly error = signal('');
  readonly running = signal(false);
  readonly domHtml = signal('');
  readonly active = signal<Preset | undefined>(this.catalog.presets[0]);

  constructor() {
    effect(() => {
      const id = this.preset();
      const found = this.catalog.preset(id);
      if (found) this.load(found);
    });
  }

  readonly steps = computed((): WalkStep[] => {
    const preset = this.catalog.presets.find((item) => item.code.trim() === this.code().trim());
    if (preset) return preset.steps;
    return explainLines(this.code());
  });

  load(preset: Preset): void {
    this.active.set(preset);
    this.code.set(preset.code);
    this.mode.set(preset.mode);
    this.logs.set([]);
    this.error.set('');
    this.domHtml.set('');
  }

  text(event: Event): string {
    return (event.target as HTMLTextAreaElement).value;
  }

  async run(): Promise<void> {
    this.running.set(true);
    this.error.set('');
    this.logs.set([]);
    if (this.mode() === 'dom') {
      this.runDom();
      this.running.set(false);
      return;
    }
    const result = await runInWorker(this.code());
    this.logs.set(result.logs);
    this.error.set(result.error ?? '');
    this.running.set(false);
  }

  private runDom(): void {
    const frame = document.querySelector<HTMLIFrameElement>('iframe[title="DOM preview"]');
    if (!frame?.contentWindow) {
      this.error.set('The preview frame is not ready. Switch to DOM preview and run again.');
      return;
    }
    const onMessage = (event: MessageEvent) => {
      if (event.source !== frame.contentWindow) return;
      const data = event.data as { type?: string; level?: string; text?: string; html?: string };
      if (data.type === 'log' && data.text) {
        this.logs.update((rows) => [...rows, { level: data.level ?? 'log', text: data.text ?? '' }]);
      }
      if (data.type === 'error') this.error.set(data.text ?? 'DOM error');
      if (data.html) this.domHtml.set(data.html);
    };
    window.addEventListener('message', onMessage);
    frame.contentWindow.postMessage({ type: 'run', code: this.code() }, '*');
  }
}

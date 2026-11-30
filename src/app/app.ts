import { Component, computed, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Celebrate } from './core/celebrate';
import { levelFor } from './core/gamification';
import { ProgressStore } from './core/progress.store';
import { Mascot } from './shared/mascot';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, Mascot],
  templateUrl: './app.html',
})
export class App {
  protected readonly progress = inject(ProgressStore);
  protected readonly celebrate = inject(Celebrate);
  protected readonly level = computed(() => levelFor(this.progress.xp()));
  protected readonly links = [
    { path: '/', label: 'Today', exact: true },
    { path: '/learn', label: 'Learn', exact: false },
    { path: '/roadmap', label: 'Roadmap', exact: false },
    { path: '/interview', label: 'Interview', exact: false },
    { path: '/playground', label: 'Playground', exact: false },
  ];
  protected readonly more = [
    { path: '/lab', label: 'Angular lab' },
    { path: '/flashcards', label: 'Flashcards' },
    { path: '/cheats', label: 'Cheat sheets' },
    { path: '/plan', label: '60–90 day plan' },
    { path: '/coach', label: 'Pip Coach' },
    { path: '/progress', label: 'Progress' },
  ];
  protected readonly tabs = [
    { path: '/', label: 'Today', exact: true },
    { path: '/learn', label: 'Learn', exact: false },
    { path: '/interview', label: 'Interview', exact: false },
    { path: '/playground', label: 'Play', exact: false },
    { path: '/progress', label: 'You', exact: false },
  ];
}

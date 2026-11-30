import { Injectable, signal } from '@angular/core';
import { Gain } from './models';
import { BADGE_COPY } from './gamification';

@Injectable({ providedIn: 'root' })
export class Celebrate {
  readonly message = signal<string | null>(null);
  readonly pieces = Array.from({ length: 18 }, (_, index) => ({
    left: (index * 53) % 100,
    delay: (index % 6) * 70,
    color: ['#ff6a2c', '#e6a21a', '#0f8a62', '#2c6bed', '#1e1a17'][index % 5],
  }));
  private timer = 0;

  fromGain(gain: Gain): void {
    if (gain.badges.length) {
      this.push(gain.badges.map((id) => BADGE_COPY[id]?.name ?? id).join(' · '));
      return;
    }
    if (gain.xp) this.push(`+${gain.xp} XP`);
  }

  push(text: string): void {
    if (!text) return;
    this.message.set(text);
    window.clearTimeout(this.timer);
    this.timer = window.setTimeout(() => this.message.set(null), 2200);
  }
}

import { Component, input } from '@angular/core';

@Component({
  selector: 'app-mascot',
  template: `
    <svg
      [class]="mood() === 'cheer' ? 'mascot-cheer' : 'mascot-float'"
      viewBox="0 0 80 80"
      role="img"
      [attr.aria-label]="label()"
    >
      <ellipse class="wing" cx="18" cy="42" rx="14" ry="9" fill="#ffd7a8" opacity="0.9" />
      <ellipse class="wing right" cx="62" cy="42" rx="14" ry="9" fill="#ffd7a8" opacity="0.9" />
      <circle cx="40" cy="44" r="18" fill="#ff6a2c" />
      <circle cx="40" cy="48" r="9" fill="#ffd0b8" />
      <circle cx="34" cy="42" r="2.2" fill="#1e1a17" />
      <circle cx="46" cy="42" r="2.2" fill="#1e1a17" />
      <path d="M35 50 q5 5 10 0" fill="none" stroke="#1e1a17" stroke-width="1.6" stroke-linecap="round" />
      <circle cx="58" cy="18" r="4" fill="#ffd166" />
    </svg>
  `,
})
export class Mascot {
  readonly mood = input<'idle' | 'cheer' | 'focus'>('idle');
  readonly label = input('Pip, a small lantern bug');
}

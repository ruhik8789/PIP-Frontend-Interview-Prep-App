import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-missing',
  imports: [RouterLink],
  template: `
    <h1 class="display text-4xl">That page wandered off.</h1>
    <a class="btn-primary mt-4" routerLink="/">Back to today</a>
  `,
})
export class MissingPage {}

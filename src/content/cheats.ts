import { CheatSheet } from '../app/core/models';

export const CHEATS: CheatSheet[] = [
  {
    moduleId: 'html',
    title: 'HTML, the morning of',
    morningOf: 'If you can say name, role, and value, and you can walk the rendering path, you can start.',
    sections: [
      {
        heading: 'Reach for these',
        lines: [
          'button for actions, a for navigation, form for submit.',
          'label wrapped around or tied to every input.',
          'one main, a skip link, headings in order.',
          'width and height on images. alt="" only when decorative.',
        ],
      },
      {
        heading: 'Say this if you freeze',
        lines: [
          'The accessibility tree is what assistive tech reads.',
          'A div click is missing keyboard, role, and often a name.',
          'Parser, DOM + CSSOM, render tree, layout, paint, composite.',
          'defer and type="module" do not block the parser the way a classic head script does.',
        ],
      },
    ],
  },
  {
    moduleId: 'css',
    title: 'CSS, the morning of',
    morningOf: 'Name the axis, name the containing block, score the selector.',
    sections: [
      {
        heading: 'Layout',
        lines: [
          'Flex is one direction. Grid is two.',
          'min-width: 0 lets a flex item shrink.',
          'absolute is relative to the nearest positioned ancestor.',
          'transform on a parent can capture fixed children.',
        ],
      },
      {
        heading: 'Cascade',
        lines: [
          'Origin and importance, then layers, then specificity, then order.',
          'An ID beats any number of classes.',
          ':where() adds none. Do not climb specificity to win.',
          'prefers-reduced-motion is part of the component, not a nice extra.',
        ],
      },
    ],
  },
  {
    moduleId: 'javascript',
    title: 'JavaScript, the morning of',
    morningOf: 'Stack, then microtasks, then tasks. this is the call. Closures keep bindings, not copies.',
    sections: [
      {
        heading: 'Order',
        lines: [
          'Sync logs, then promise reactions, then timeouts.',
          'await pauses the function, not the thread.',
          'A long task blocks paint. A promise does not make CPU work free.',
        ],
      },
      {
        heading: 'Bindings',
        lines: [
          'let is hoisted and uninitialized. Reading it early throws.',
          'Each call makes its own closure environment.',
          'Bare calls in modules: this is undefined.',
          'A detached node still in an array is not garbage.',
        ],
      },
    ],
  },
  {
    moduleId: 'typescript',
    title: 'TypeScript, the morning of',
    morningOf: 'Illegal states should not fit. Casts are a last resort. Types are gone at runtime.',
    sections: [
      {
        heading: 'Model',
        lines: [
          'Discriminated unions for UI state.',
          'unknown at the boundary, then a guard.',
          '?? keeps 0. || does not.',
          'Partial is not validation.',
        ],
      },
      {
        heading: 'Do not',
        lines: [
          'any to finish a screen.',
          'as Order on a JSON blob.',
          'A conditional type in a feature file when a union would do.',
        ],
      },
    ],
  },
  {
    moduleId: 'angular',
    title: 'Angular 21, the morning of',
    morningOf: 'Standalone, signals, and a scope for every service. Zone is not the default anymore.',
    sections: [
      {
        heading: 'State and views',
        lines: [
          'computed for derived values. effect for glue only.',
          'A zoneless view updates on a signal read, a template event, or an explicit mark.',
          'setTimeout that mutates a plain field updates nothing by itself.',
        ],
      },
      {
        heading: 'Structure',
        lines: [
          'loadComponent for lazy pages. Import what the template uses.',
          'Root for stateless clients. Route for a feature draft. Component for a widget.',
          'switchMap for search, exhaustMap for pay, takeUntilDestroyed for teardown.',
          'Signal forms are experimental. Reactive forms are the stable answer.',
        ],
      },
    ],
  },
  {
    moduleId: 'system',
    title: 'System design, the morning of',
    morningOf: 'Clarify, draw regions, give each region a failure, say what you are not designing.',
    sections: [
      {
        heading: 'The outline',
        lines: [
          'Who is it for, and what must be true on the first screen?',
          'Which request can be slow without blocking the rest?',
          'What is allowed to be stale? A price at payment is not.',
          'The URL should recreate the screen.',
        ],
      },
      {
        heading: 'Refuse gently',
        lines: [
          'Micro-frontends are a deploy decision, not a folder tidy.',
          'One spinner for five regions is a coupling bug.',
          'Optimistic UI stops before money and irreversible actions.',
        ],
      },
    ],
  },
  {
    moduleId: 'coding',
    title: 'Coding rounds, the morning of',
    morningOf: 'Narrate the state, the order, and the teardown. Widgets get a keyboard path before a coat of paint.',
    sections: [
      {
        heading: 'Functions',
        lines: [
          'Debounce: one timer in a closure, reset on each call, clear on destroy.',
          'Flatten: expand in place, left to right. Watch stack depth.',
          'Promise.all: write by index, resolve empty input, do not pretend you cancelled the rest.',
        ],
      },
      {
        heading: 'UI rounds',
        lines: [
          'Clarify keyboard and controlled versus uncontrolled.',
          'One state model. Real controls. A focus ring.',
          'Delegate list clicks with closest, not a listener per row.',
        ],
      },
    ],
  },
];

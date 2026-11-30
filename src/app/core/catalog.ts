import { Injectable } from '@angular/core';
import { Lesson, ModuleId, ModuleMeta } from './models';
import { ANGULAR_LESSONS } from '../../content/angular';
import { CHEATS } from '../../content/cheats';
import { CODING_LESSONS } from '../../content/coding';
import { CSS_LESSONS } from '../../content/css';
import { HTML_LESSONS } from '../../content/html';
import { JS_LESSONS } from '../../content/javascript';
import { MODULES } from '../../content/modules';
import { PRESETS } from '../../content/presets';
import { SYSTEM_LESSONS } from '../../content/system';
import { TS_LESSONS } from '../../content/typescript';
import { ANGULAR_BANK, CODING_BANK, SYSTEM_BANK, TS_BANK } from '../../content/bank/rest-bank';
import { CSS_BANK_A } from '../../content/bank/css-bank';
import { CSS_BANK_B } from '../../content/bank/css-bank-b';
import { CSS_BANK_C } from '../../content/bank/css-bank-c';
import { HTML_BANK } from '../../content/bank/html-bank';
import { JS_BANK_A } from '../../content/bank/js-bank-a';
import { JS_BANK_B } from '../../content/bank/js-bank-b';
import { JS_BANK_C } from '../../content/bank/js-bank-c';
import { JS_BANK_D } from '../../content/bank/js-bank-d';
import { JS_BANK_E } from '../../content/bank/js-bank-e';

export const LESSONS: Lesson[] = [
  ...HTML_LESSONS,
  ...HTML_BANK,
  ...CSS_LESSONS,
  ...CSS_BANK_A,
  ...CSS_BANK_B,
  ...CSS_BANK_C,
  ...JS_LESSONS,
  ...JS_BANK_A,
  ...JS_BANK_B,
  ...JS_BANK_C,
  ...JS_BANK_D,
  ...JS_BANK_E,
  ...TS_LESSONS,
  ...TS_BANK,
  ...ANGULAR_LESSONS,
  ...ANGULAR_BANK,
  ...SYSTEM_LESSONS,
  ...SYSTEM_BANK,
  ...CODING_LESSONS,
  ...CODING_BANK,
];

@Injectable({ providedIn: 'root' })
export class Catalog {
  readonly lessons = LESSONS;
  readonly modules: ModuleMeta[] = MODULES;
  readonly presets = PRESETS;
  readonly cheats = CHEATS;

  constructor() {
    const ids = this.lessons.map((lesson) => lesson.id);
    const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
    if (duplicates.length) {
      throw new Error(`Duplicate lesson ids: ${duplicates.join(', ')}`);
    }
  }

  module(id: string): ModuleMeta | undefined {
    return this.modules.find((item) => item.id === id);
  }

  lesson(id: string): Lesson | undefined {
    return this.lessons.find((item) => item.id === id);
  }

  byModule(id: ModuleId): Lesson[] {
    return this.lessons.filter((lesson) => lesson.moduleId === id);
  }

  pathLessons(): Lesson[] {
    return this.lessons.filter((lesson) => lesson.kind !== 'bank');
  }

  bankLessons(): Lesson[] {
    return this.lessons.filter((lesson) => lesson.kind === 'bank');
  }

  preset(id: string | undefined) {
    return this.presets.find((item) => item.id === id);
  }

  next(current: Lesson): Lesson | undefined {
    const index = this.lessons.findIndex((lesson) => lesson.id === current.id);
    return this.lessons[index + 1];
  }
}

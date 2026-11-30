import { Injectable } from '@angular/core';
import { Lesson, ModuleId, Profile } from './models';
import { moduleName } from './gamification';
import { Catalog } from './catalog';
import { buildPlan, currentWeekIndex } from './plan';

export interface CoachReply {
  text: string;
  lessonId?: string;
  prompts: string[];
}

const STOP = new Set([
  'the', 'and', 'for', 'you', 'how', 'does', 'what', 'why', 'with', 'this', 'that', 'from', 'have',
  'can', 'are', 'was', 'explain', 'like', 'tired', 'please', 'about', 'into', 'your', 'just',
]);

@Injectable({ providedIn: 'root' })
export class Coach {
  constructor(private readonly catalog: Catalog) {}

  ask(question: string, profile: Profile | null, weak?: ModuleId): CoachReply {
    const normalized = question.toLowerCase();
    if (/this week|tonight|study plan|what should i study/.test(normalized)) {
      return this.planReply(profile, weak);
    }
    const tokens = words(question);
    let best: Lesson | undefined;
    let bestScore = 0;
    for (const lesson of this.catalog.lessons) {
      const score = scoreLesson(lesson, tokens);
      if (score > bestScore) {
        best = lesson;
        bestScore = score;
      }
    }
    if (!best || bestScore < 2) {
      return {
        text: 'I stay inside Pip’s lessons, so I will not invent an answer. Try a topic we actually study: closures, the event loop, signals, specificity, or a system-design outline.',
        prompts: this.catalog.modules.slice(0, 4).map((module) => module.name),
      };
    }
    return {
      lessonId: best.id,
      text: [
        `Picture this. ${best.analogy}`,
        `In one sentence. ${best.definition}`,
        `Why it exists. ${best.why}`,
        `If they ask. ${best.interviewer}`,
      ].join('\n\n'),
      prompts: best.followUps.slice(0, 3),
    };
  }

  fromResume(text: string): { lesson: Lesson; reason: string }[] {
    const haystack = text.toLowerCase();
    const rules: { test: RegExp; id: string; reason: string }[] = [
      { test: /angular|signals|rxjs/, id: 'ng-signals', reason: 'Your resume names the framework. Start with signals and zoneless change detection.' },
      { test: /typescript|types/, id: 'ts-types', reason: 'Types are on the resume. Be ready to model UI state as a union.' },
      { test: /accessib|a11y|wcag/, id: 'html-a11y', reason: 'Accessibility is a claim. They will ask for name, role, and value.' },
      { test: /css|design system/, id: 'css-specificity', reason: 'CSS on a resume turns into a specificity and layout whiteboard.' },
      { test: /javascript|frontend|front-end/, id: 'js-event-loop', reason: 'Frontend experience still gets the event-loop question.' },
      { test: /e-?commerce|checkout|cart/, id: 'sys-shop', reason: 'Commerce experience maps cleanly to a listing and cart design.' },
    ];
    const picks: { lesson: Lesson; reason: string }[] = [];
    for (const rule of rules) {
      if (!rule.test.test(haystack)) continue;
      const lesson = this.catalog.lesson(rule.id);
      if (lesson) picks.push({ lesson, reason: rule.reason });
    }
    if (!picks.length) {
      const lesson = this.catalog.lesson('js-closure');
      if (lesson) {
        picks.push({
          lesson,
          reason: 'Nothing specific matched. Closures are a safe first story for a frontend loop.',
        });
      }
    }
    return picks;
  }

  private planReply(profile: Profile | null, weak?: ModuleId): CoachReply {
    if (!profile) {
      return {
        text: 'Set a 60 or 90 day plan on Today, then ask me again. I will point at this week’s lesson instead of the whole syllabus.',
        prompts: ['How do closures work?', 'Explain Angular signals'],
      };
    }
    const weeks = buildPlan(profile, this.catalog.lessons);
    const week = weeks[currentWeekIndex(profile.startDate, weeks.length)];
    const lesson = week ? this.catalog.lesson(week.lessonIds[0] ?? '') : undefined;
    const weakName = weak ? moduleName(weak) : null;
    return {
      lessonId: lesson?.id,
      text: [
        `${profile.minutes} minutes is enough for one idea, said out loud.`,
        week ? `This week’s lane is “${week.title}”.` : 'Review a lesson you marked fuzzy.',
        weakName ? `Your shakiest module right now is ${weakName}. If you only do one thing, do that.` : '',
        lesson ? `Start with ${lesson.title}.` : '',
      ]
        .filter(Boolean)
        .join(' '),
      prompts: lesson?.followUps.slice(0, 2) ?? [],
    };
  }
}

function words(value: string): string[] {
  return value
    .toLowerCase()
    .split(/[^a-z0-9+#.]+/)
    .filter((word) => word.length > 2 && !STOP.has(word));
}

function scoreLesson(lesson: Lesson, tokens: string[]): number {
  const blob = `${lesson.title} ${lesson.topic} ${lesson.hook} ${lesson.definition} ${moduleName(lesson.moduleId)}`.toLowerCase();
  return tokens.reduce((score, token) => (blob.includes(token) ? score + 1 : score), 0);
}

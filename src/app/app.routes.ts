import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', title: 'Today · Pip', loadComponent: () => import('./pages/today').then((m) => m.TodayPage) },
  { path: 'learn', title: 'Learn · Pip', loadComponent: () => import('./pages/learn').then((m) => m.LearnPage) },
  {
    path: 'learn/:moduleId',
    title: 'Module · Pip',
    loadComponent: () => import('./pages/module').then((m) => m.ModulePage),
  },
  {
    path: 'learn/:moduleId/:lessonId',
    title: 'Lesson · Pip',
    loadComponent: () => import('./pages/lesson').then((m) => m.LessonPage),
  },
  { path: 'roadmap', title: 'Roadmap · Pip', loadComponent: () => import('./pages/roadmap').then((m) => m.RoadmapPage) },
  {
    path: 'interview',
    title: 'Interview · Pip',
    loadComponent: () => import('./pages/interview').then((m) => m.InterviewPage),
  },
  {
    path: 'interview/revision',
    title: 'Revision · Pip',
    loadComponent: () => import('./pages/revision').then((m) => m.RevisionPage),
  },
  { path: 'interview/mock', title: 'Mock · Pip', loadComponent: () => import('./pages/mock').then((m) => m.MockPage) },
  {
    path: 'playground',
    title: 'Playground · Pip',
    loadComponent: () => import('./pages/playground').then((m) => m.PlaygroundPage),
  },
  { path: 'lab', title: 'Angular lab · Pip', loadComponent: () => import('./pages/lab').then((m) => m.LabPage) },
  {
    path: 'flashcards',
    title: 'Flashcards · Pip',
    loadComponent: () => import('./pages/flashcards').then((m) => m.FlashcardsPage),
  },
  { path: 'cheats', title: 'Cheat sheets · Pip', loadComponent: () => import('./pages/cheats').then((m) => m.CheatsPage) },
  { path: 'plan', title: 'Plan · Pip', loadComponent: () => import('./pages/plan').then((m) => m.PlanPage) },
  {
    path: 'progress',
    title: 'Progress · Pip',
    loadComponent: () => import('./pages/progress').then((m) => m.ProgressPage),
  },
  { path: 'coach', title: 'Coach · Pip', loadComponent: () => import('./pages/coach').then((m) => m.CoachPage) },
  { path: '**', title: 'Missing · Pip', loadComponent: () => import('./pages/missing').then((m) => m.MissingPage) },
];

import { Lesson } from '../app/core/models';

export const ANGULAR_LESSONS: Lesson[] = [
  {
    id: 'ng-standalone',
    moduleId: 'angular',
    topic: 'Standalone',
    title: 'Standalone components',
    hook: 'A standalone component declares its own imports. The NgModule is no longer the unit you have to open to understand a screen.',
    difficulty: 'beginner',
    experience: ['0-1', '1-3', '3-5'],
    companies: ['Walmart', 'Flipkart', 'Swiggy', 'Microsoft'],
    minutes: 8,
    xp: 25,
    definition:
      'A standalone component, directive, or pipe is compiled on its own and lists the other standalone pieces it uses in imports. The application boots with bootstrapApplication, not a root module.',
    why: 'NgModules bundled declarations, imports, and providers into one pile. Features were hard to lazy-load honestly. Standalone makes the dependency list local and the route the lazy boundary.',
    analogy:
      'A module was a shared toolbox for a whole floor. A standalone component brings the tools it needs to the desk. You can still share a toolbox (a route’s providers). You no longer pretend every desk uses every tool.',
    how: 'The @Component imports array is what the template may use. If you use @if, that is the template language, not an import. If you use a child component or NgIf’s successor is not imported... forms, routers, and child components must be imported. Providers move to the route, the component, or providedIn.',
    whenToUse: 'New Angular work is standalone. Lazy-load with loadComponent. Share a small array of imports only when it stays obvious.',
    whenNot: 'Do not create a SharedModule lookalike that re-exports the world. Do not keep adding to an NgModule “until the migration finishes” for new features.',
    realWorld:
      'A feature folder owns its page component, its child components, and a route file. The route lazy-loads the page. The page imports only the children and pipes it renders.',
    exampleTitle: 'The template’s toolbox is the imports array',
    code: `@Component({
  selector: 'app-orders',
  imports: [RouterLink, OrderRow],
  template: \`<a routerLink="/orders">Orders</a>\`,
})
export class Orders {}`,
    exampleExplain:
      'RouterLink is not global. It is imported because this template uses it. OrderRow is a standalone component. There is no NgModule in this file.',
    visual: {
      kind: 'steps',
      title: 'Boot the app, lazy-load the feature',
      caption: 'The route is the boundary. The component lists what it renders.',
      steps: [
        { label: 'bootstrapApplication', detail: 'Root component plus app providers.' },
        { label: 'Route', detail: 'loadComponent pulls a feature when the URL needs it.' },
        { label: 'Component', detail: 'imports: the directives and children in its template.' },
        { label: 'Provider', detail: 'providedIn or route providers, not a module list.' },
      ],
    },
    interviewer:
      'I ask why standalone exists, not for the flag. Then I ask how you lazy-load a page. loadComponent and route providers are the answer I want in 2026.',
    followUps: [
      'What did NgModules mix together?',
      'How do you provide a service for one feature only?',
      'What is the upgrade path off a large SharedModule?',
    ],
    mistakes: [
      'Importing a component and also declaring it in a leftover module.',
      'A barrel file that imports every feature into the main bundle.',
      'Forgetting to import a pipe and debugging the template error as a logic bug.',
    ],
    bestPractices: [
      'One feature, one route file, standalone components.',
      'Import what the template uses. No shared grab-bag.',
      'bootstrapApplication in main, providers in app.config.',
    ],
    production: [
      'Check the bundle for a feature you thought was lazy. A stray import in a barrel defeats loadComponent.',
      'Migration can be incremental. New routes do not need to wait for the last NgModule to die.',
      'Keep provider scope explicit during the move, or services that were module-scoped become singletons by accident.',
    ],
    senior: [
      'Standalone is an architecture change, not a decorator flag. The win is the dependency graph.',
      'I ask what you would not put in the root providers. The answer shows whether scope still means something to you.',
      'A SharedModule recreation is the failure mode. Name it if you have seen it.',
    ],
    variations: [
      'How do standalone pipes differ?',
      'What is the difference between importing a component and providing a service?',
      'How does defer on a template interact with lazy routes?',
    ],
    quiz: {
      prompt: 'A standalone template uses RouterLink. What must be true?',
      options: [
        'RouterLink is global once the router is provided.',
        'RouterLink is listed in that component’s imports.',
        'An NgModule must declare the component.',
        'The link only works if the component is not lazy.',
      ],
      answer: 1,
      explain:
        'Providing the router and importing the directive are different. The template needs the directive in imports.',
    },
  },
  {
    id: 'ng-signals',
    moduleId: 'angular',
    topic: 'Signals',
    title: 'Signals',
    hook: 'A signal is a value plus a list of readers. When the value changes, the readers update. Computed values are not effects.',
    difficulty: 'intermediate',
    experience: ['0-1', '1-3', '3-5'],
    companies: ['Google', 'Microsoft', 'Walmart', 'Flipkart', 'Swiggy'],
    minutes: 11,
    xp: 25,
    definition:
      'A signal holds a value and notifies consumers that read it. computed derives a value and caches it until a dependency changes. effect is for side effects when a value changes. linkedSignal is writable state that can reset when a source changes.',
    why: 'Angular needed a precise way to say “this view depends on that state”. Zone-based change detection guessed. Signals name the dependency.',
    analogy:
      'A signal is a whiteboard. computed is a second whiteboard that copies a formula from the first and only rewrites when the inputs change. An effect is a person who looks at the board and then does something in the world, like saving a draft. Do not hire that person to calculate the total. The formula board already does.',
    how: 'You read a signal by calling it: price(). A computed reruns when a signal it read in the last run changes. An effect also reruns when its reads change, and it is scheduled, not synchronous with the set. Unrelated signals do not wake it. Set or update writes. The template reads signals, so the view knows what it depends on.',
    whenToUse:
      'Use signals for component state and derived UI data. Use computed for anything that is a pure function of other signals. Use an effect to sync with something outside the graph: a log, localStorage, a third-party widget.',
    whenNot:
      'Do not write to signals inside an effect to derive state. That is a hidden computed, and it can loop. Do not wrap every observable in a signal if the value is a stream of events. Events can stay observables.',
    realWorld:
      'A cart line stores price and qty as signals. total is computed. The template reads total(). A coupon code that resets when the cart id changes is a linkedSignal. Saving the cart is an effect or, better, an explicit Save click that reads the signals once.',
    exampleTitle: 'Derive the total. Do not effect it.',
    code: `readonly price = signal(499);
readonly qty = signal(2);
readonly total = computed(() => this.price() * this.qty());`,
    exampleExplain:
      'Reading price() and qty() inside computed subscribes the derivation. Setting qty updates total. The template that reads total() updates. No manual markForCheck for that path.',
    visual: {
      kind: 'signals',
      title: 'Change a dependency, watch the total',
      caption: 'The arrows are reads. If the total did not read qty, qty could not wake it.',
    },
    interviewer:
      'I ask computed versus effect, and I ask what happens if the template does not read the signal. I also ask whether setting a signal is synchronous for other signals. Computed readers see the new value when they run.',
    followUps: [
      'What is a glitch-free update?',
      'When would you use linkedSignal?',
      'How do you bridge a signal and an observable?',
    ],
    mistakes: [
      'Deriving state in an effect.',
      'Reading a signal once into a const and expecting it to stay live.',
      'An effect that writes a signal that it also reads, forever.',
    ],
    bestPractices: [
      'State in signals, derived data in computed, side effects at the edges.',
      'Keep effects rare enough to list.',
      'toSignal and toObservable at the boundary, not in every method.',
    ],
    production: [
      'A signal read in the template is a dependency. A signal read only in an event handler is just a value at that moment.',
      'Do not store large server caches in component signals if a resource or a shared store should own the request.',
      'Name signals after the value, not after the word signal. qty, not qtySignal, unless the file is ambiguous.',
    ],
    senior: [
      'The graph is the design. If you cannot say what a computed reads, it is too big.',
      'Effects are for glue. A codebase full of effects has reimplemented a worse computed.',
      'Mention zoneless here. Signals are how a view updates when nobody patched setTimeout.',
    ],
    variations: [
      'What does untracked() do inside a computed?',
      'How is a resource different from a signal you set in subscribe?',
      'What is the upgrade story for a component full of BehaviorSubjects?',
    ],
    quiz: {
      prompt: 'The total of a cart is price times quantity. Where should it live?',
      options: [
        'In an effect that writes a total signal',
        'In a computed that reads price and qty',
        'In a subscription to an interval',
        'Only in the template as a method that ignores both signals',
      ],
      answer: 1,
      explain:
        'A total is derived state. computed caches it and tracks both reads. An effect that writes it is an extra step and a chance to loop.',
    },
  },
  {
    id: 'ng-cd',
    moduleId: 'angular',
    topic: 'Change detection',
    title: 'Change detection, including zoneless',
    hook: 'The view updates when Angular knows something it read has changed. Zone.js used to guess. Signals let you say.',
    difficulty: 'advanced',
    experience: ['1-3', '3-5'],
    companies: ['Google', 'Walmart', 'Microsoft', 'Amazon'],
    minutes: 10,
    xp: 25,
    definition:
      'Change detection refreshes a component view. In a zoneless app, a view is checked when a signal it read changes, when one of its template events runs, when AsyncPipe receives a value, or when you mark it. Zone.js, if you still include it, also schedules checks after patched async work.',
    why: 'This is the Angular interview. “Why didn’t the UI update?” and “why does the whole tree check?” are the same topic. Angular 21 new apps are zoneless by default. You will be asked what that removes.',
    analogy:
      'Zone.js is a night watch who wakes the whole building because a timer somewhere dinged. Signals are nameplates: only the rooms that read the board get a knock. Events still knock on the room where they happened.',
    how: 'The template records signal reads. A write notifies those views. A click handler in the template marks that component so bindings refresh even if you mutated a plain field. A setTimeout that mutates a plain field, with no signal and no zone, updates nothing. Write the result to a signal.',
    whenToUse:
      'Prefer signals for state the template shows. Use markForCheck or AsyncPipe when you are bridging something you do not own yet. Keep OnPush habits during a migration: they still limit work that is not signal-based.',
    whenNot:
      'Do not add zone.js back to “make timers work” if the fix is to set a signal. Do not call detectChanges in a loop. Do not mutate a store object in place and expect a zoneless view to notice.',
    realWorld:
      'A typeahead that sets this.results = data inside a subscribe without touching a signal will look frozen in a zoneless app. this.results.set(data) or replacing the subscription with a resource fixes it. The HTTP call itself is not a view update.',
    exampleTitle: 'The timeout does not notify anyone',
    code: `readonly label = signal('Saved');
save() {
  setTimeout(() => this.label.set('Saved just now'), 300);
}`,
    exampleExplain:
      'The timeout is not patched into change detection in a zoneless app. The signal write is the notification. The template reads label().',
    visual: {
      kind: 'compare',
      title: 'What schedules a refresh',
      caption: 'If none of these happened, the view keeps the last values on purpose.',
      left: {
        title: 'Updates the view',
        points: ['A signal the template read', 'A template event on that component', 'AsyncPipe or markForCheck'],
      },
      right: {
        title: 'Does not, by itself',
        points: ['A bare setTimeout', 'A promise that mutates a field', 'An event outside Angular you never bridged'],
      },
    },
    interviewer:
      'I ask why a subscribe did not update the screen, then I ask what zone.js was doing. A 2026 answer mentions zoneless as the default for new apps and signals as the notification.',
    followUps: [
      'What did zone.js patch?',
      'How does OnPush relate to signals?',
      'What is the risk of removing zone from an old app?',
    ],
    mistakes: [
      'Mutating a field inside subscribe in a zoneless component.',
      'Assuming every promise refreshes every component.',
      'Adding detectChanges to hide a missing signal.',
    ],
    bestPractices: [
      'Template state is signals.',
      'Bridge third-party callbacks at one boundary.',
      'During migration, follow the zoneless guide and fix components that relied on accidental checks.',
    ],
    production: [
      'Angular 21 can help you migrate with the zoneless tooling. Do it on a branch with a UI smoke test, not as a drive-by.',
      'A global timer that marks the root is the old world coming back. Find the view that should read a signal instead.',
      'Profile change detection if a list stutters. The fix is often a smaller read, not a new strategy flag.',
    ],
    senior: [
      'Explain both models. Most codebases you join still have zone. Most greenfield work should not add it.',
      'The upgrade question is “what refreshed only because a patched timeout ran?”. Those are the bugs.',
      'I want the sentence: events and signal writes notify; async does not, unless something bridges it.',
    ],
    variations: [
      'How does AsyncPipe mark a view?',
      'What is the difference between markForCheck and detectChanges?',
      'How do you debug a view that updates too often?',
    ],
    quiz: {
      prompt: 'In a zoneless Angular app, a setTimeout assigns this.title = "Done" on a plain field. What does the template do?',
      options: [
        'It always refreshes when the timer fires.',
        'It keeps the old title unless something else notifies the view, such as a signal write.',
        'It throws, because timeouts are illegal.',
        'It refreshes only the parent.',
      ],
      answer: 1,
      explain:
        'Without zone.js, the timer is invisible to Angular. A signal write, a template event, or an explicit mark is what schedules the refresh.',
    },
  },
  {
    id: 'ng-di',
    moduleId: 'angular',
    topic: 'Dependency injection',
    title: 'Dependency injection',
    hook: 'DI is a tree of injectors. The place you provide a service decides how many instances exist and who can see them.',
    difficulty: 'intermediate',
    experience: ['0-1', '1-3', '3-5'],
    companies: ['Walmart', 'Microsoft', 'Amazon', 'Flipkart', 'Swiggy'],
    minutes: 9,
    xp: 25,
    definition:
      'Angular creates objects by asking an injector. inject() or a constructor parameter looks up the token. providedIn: "root" makes one app-wide instance. A route or component provider makes a different instance for that subtree.',
    why: 'Interviews ask where a service lives because the bug is usually two instances, or a service provided too high so tests and features cannot replace it.',
    analogy:
      'An injector is a receptionist for a floor. If the floor has the answer, you get that one. If not, you walk to the building receptionist (root). Providing on a component hires a receptionist for that room only. Two rooms do not share that person.',
    how: 'Lookup starts at the component’s injector and walks toward the root. The first token wins. providedIn: "root" registers at the application injector and can be tree-shaken if nothing injects it. Route providers attach to the route’s environment injector, which children inherit. useClass, useValue, and useFactory are how tests and configs replace a token.',
    whenToUse:
      'Root for stateless API clients and config. Route for a feature store that should die with the feature. Component for a form model or a per-widget cache that must not leak to the next widget.',
    whenNot:
      'Do not provide a stateful service in root and also in a component “just in case”. You now have two states. Do not inject a component into a root service. The lifetimes do not match.',
    realWorld:
      'A checkout draft provided on the checkout route is shared by the address step and the pay step, and it is destroyed when you leave checkout. Provided in root, the draft survives into the next order. That bug is a scope bug.',
    exampleTitle: 'Same token, narrower receptionist',
    code: `@Injectable({ providedIn: 'root' })
export class Api {}

@Component({
  providers: [DraftStore],
})
export class Checkout {}`,
    exampleExplain:
      'Api is shared. DraftStore exists once under this checkout component, including its children, and nowhere else. inject(DraftStore) outside that subtree fails or hits a different provider.',
    visual: {
      kind: 'steps',
      title: 'Lookup walks toward the root',
      caption: 'The first provider wins. A closer provider hides a higher one.',
      steps: [
        { label: 'Component', detail: 'Per widget. Dies with the component.' },
        { label: 'Route', detail: 'Per feature visit. Shared by the routed children.' },
        { label: 'Root', detail: 'One for the app. The right place for stateless clients.' },
        { label: 'Override', detail: 'Tests replace the token with useValue.' },
      ],
    },
    interviewer:
      'I ask how many instances a providedIn root service has, then I move the provider onto a component and ask again. Then I ask how you would reset checkout state by leaving the route.',
    followUps: [
      'What is an InjectionToken for?',
      'How does optional inject work?',
      'What is the difference between providers and viewProviders?',
    ],
    mistakes: [
      'A stateful service in root that surprises the next page.',
      'Providing the same service in a parent and a child and wondering why the child cannot see the parent’s data.',
      'Using a module import to provide a service during a standalone migration, twice.',
    ],
    bestPractices: [
      'Say the lifetime out loud before you choose the provider.',
      'inject() in the class field, next to the other dependencies.',
      'Tokens for configuration, not string constants scattered around.',
    ],
    production: [
      'Route-level providers are how a feature gets a store without a singleton.',
      'Circular injection usually means two services own each other’s jobs. Split the type.',
      'In tests, provide the fake at the same scope the bug cares about, or you are testing a different graph.',
    ],
    senior: [
      'Scope is the whole answer. Singleton is a choice, not the default personality of a service.',
      'I want a story about a duplicate instance. Everyone who has shipped Angular has one.',
      'Environment injectors (routes) versus element injectors (components) is the vocabulary worth having.',
    ],
    variations: [
      'How do you provide different configs per route?',
      'What happens if the token is missing?',
      'How does a library use providedIn so unused services tree-shake?',
    ],
    quiz: {
      prompt: 'A draft store should live for one checkout visit and be shared by the steps under that route. Where do you provide it?',
      options: [
        'providedIn: "root"',
        'On the checkout route’s providers',
        'In a component that is created per keystroke',
        'As a global variable',
      ],
      answer: 1,
      explain:
        'Route providers match the visit. Root would leak the draft into the next order. A per-keystroke component would not share it across steps.',
    },
  },
  {
    id: 'ng-rxjs',
    moduleId: 'angular',
    topic: 'RxJS',
    title: 'RxJS in an Angular interview',
    hook: 'Observables are for values over time. Signals are for a current value. Most UI state wants the second. Streams of events still want the first.',
    difficulty: 'advanced',
    experience: ['1-3', '3-5'],
    companies: ['Walmart', 'Flipkart', 'Swiggy', 'Amazon', 'Microsoft'],
    minutes: 10,
    xp: 25,
    definition:
      'An observable is a lazy stream. It does nothing until something subscribes. Operators transform the stream. switchMap, concatMap, exhaustMap, and mergeMap decide what to do when a new value arrives before the inner work finished.',
    why: 'Search boxes, websocket frames, and “cancel the previous save” are stream questions. Promises and signals do not describe cancellation of the previous inner job as clearly.',
    analogy:
      'switchMap is a waiter who throws away the previous order when you change your mind. exhaustMap refuses to take a new order until the current one is served. concatMap writes every order down and cooks them in sequence. mergeMap cooks them all at once and plates them as they finish.',
    how: 'Subscribe starts the work. Unsubscribing stops it. In Angular, takeUntilDestroyed() or an async pipe / toSignal ends the subscription with the component. switchMap unsubscribes from the previous inner observable, which is why it belongs on typeahead. A late HTTP response cannot land in the wrong query if the previous one was aborted.',
    whenToUse:
      'Use RxJS for events over time and for cancellation. Use toSignal when the template wants the latest value. Use switchMap for search, exhaustMap for a login click, concatMap for ordered writes, mergeMap only when overlap is safe.',
    whenNot:
      'Do not use a Subject as a store of one current object if a signal is the whole need. Do not nest subscribes. Do not mergeMap a save the user can double-click unless duplicates are acceptable.',
    realWorld:
      'A search box listens to input events, debounces, and switchMaps to the request. The template reads a signal updated from that stream, or toSignal. Leaving the page destroys the subscription, and the in-flight request is aborted if you passed a signal.',
    exampleTitle: 'The latest query wins',
    code: `query$.pipe(
  debounceTime(200),
  switchMap((query) => this.api.search(query)),
  takeUntilDestroyed(),
).subscribe((hits) => this.hits.set(hits));`,
    exampleExplain:
      'Debounce waits for a pause. switchMap drops the previous search. takeUntilDestroyed ends the pipe with the component. The signal is what the zoneless template reads.',
    visual: {
      kind: 'compare',
      title: 'Four maps, four policies',
      caption: 'Name the policy before you pick the operator. “Flatmap” is not a policy.',
      left: {
        title: 'One at a time',
        points: ['switchMap cancels the previous', 'exhaustMap ignores the new until done', 'concatMap queues'],
      },
      right: {
        title: 'Overlap',
        points: ['mergeMap runs them together', 'Fine for independent reads', 'Dangerous for two saves'],
      },
    },
    interviewer:
      'I describe a typeahead and a login button. I want switchMap and exhaustMap with the reason. Then I ask how the subscription dies. takeUntilDestroyed or toSignal is the current answer.',
    followUps: [
      'What is the difference between debounceTime and throttleTime?',
      'Why is a nested subscribe a bug?',
      'How do you abort the HTTP call, not only unsubscribe?',
    ],
    mistakes: [
      'switchMap for a post the server must receive every time. You cancelled a save.',
      'A hot stream with no teardown.',
      'Subject.next as a change-detection strategy.',
    ],
    bestPractices: [
      'One subscribe at the edge, or no subscribe because toSignal owns it.',
      'Pick the map operator from the cancellation policy.',
      'Share a multicasted stream on purpose (shareReplay) or let each subscriber start the work on purpose. Do not do it by accident.',
    ],
    production: [
      'Unsubscribe bugs look like actions firing twice after a route revisit. Check the teardown.',
      'retry and retryWhen need a limit and a reason. Retrying a 400 forever is not resilience.',
      'Keep RxJS at the edges if the team thinks more clearly in signals. Do not ban it where cancellation is the feature.',
    ],
    senior: [
      'Say the policy in product words first: “ignore stale searches”. Then name the operator.',
      'A senior knows which operators subscribe to an inner observable and what unsubscribe does to it.',
      'Do not recite the whole marble library. Four maps and teardown are the interview.',
    ],
    variations: [
      'When would you use exhaustMap on a “pay” button?',
      'What does shareReplay(1) keep alive?',
      'How is toSignal’s initial value different from the first emission?',
    ],
    quiz: {
      prompt: 'A search box fires a request per keystroke. You want only the latest query’s response. Which operator belongs on the request?',
      options: ['mergeMap', 'switchMap', 'exhaustMap', 'concatMap'],
      answer: 1,
      explain:
        'switchMap unsubscribes from the previous inner observable when a new query arrives, so a slow earlier response cannot overwrite the latest one.',
    },
  },
  {
    id: 'ng-routing',
    moduleId: 'angular',
    topic: 'Routing',
    title: 'Routing, guards, and interceptors',
    hook: 'The URL is state. Guards decide if the transition may finish. Interceptors sit on HTTP, not on the route.',
    difficulty: 'intermediate',
    experience: ['1-3', '3-5'],
    companies: ['Walmart', 'Amazon', 'Flipkart', 'Swiggy', 'Zomato'],
    minutes: 9,
    xp: 25,
    definition:
      'The router maps a URL to a component tree and a set of providers. A functional guard returns a boolean, a UrlTree, or a promise or observable of those. A functional interceptor sees every HTTP request created by HttpClient and may replace it.',
    why: 'Deep links, auth redirects, and “the token is attached to the API call” are daily work. Mixing them up — doing auth in an interceptor by navigating, or attaching tokens in a guard — is the bug.',
    analogy:
      'The router is the building directory. A guard is the person at the floor door who may send you back to reception. An interceptor is the mailroom that stamps every letter. The mailroom does not decide which floor you are allowed to stand on.',
    how: 'loadComponent lazy-loads the page. canActivate runs before the route activates. A UrlTree cancels the navigation and sends the user elsewhere. provideHttpClient(withInterceptors([authInterceptor])) registers HTTP middleware. The interceptor clones the request with a header and passes it to next. It does not run for router navigations.',
    whenToUse:
      'Guard a route whose whole screen requires auth. Intercept requests that need the auth header. Put feature providers on the route. Use resolvers sparingly when the page cannot render without data and you accept the wait.',
    whenNot:
      'Do not hide a button with a guard and leave the API open. The guard is UX. The server is the security boundary. Do not use an interceptor to navigate. Do not resolve every list if the component can show a skeleton and load itself.',
    realWorld:
      'An orders route checks a session and redirects to login with the return URL. The API interceptor adds the bearer token and, on 401, clears the session once. The component still handles a 403 on a single order the user does not own.',
    exampleTitle: 'A guard returns a redirect',
    code: `export const authGuard: CanActivateFn = () => {
  const session = inject(Session);
  return session.signedIn() ? true : inject(Router).createUrlTree(['/login']);
};`,
    exampleExplain:
      'Returning a UrlTree is a redirect, not a boolean false. false cancels and leaves the user where they were, which is often the wrong product behavior.',
    visual: {
      kind: 'steps',
      title: 'Navigation and HTTP are different pipes',
      caption: 'Say which pipe you are in before you name the API.',
      steps: [
        { label: 'URL', detail: 'The source of truth for “which screen”.' },
        { label: 'Guard', detail: 'May allow, cancel, or redirect the navigation.' },
        { label: 'Component', detail: 'Loaded, often lazily, with that route’s providers.' },
        { label: 'Interceptor', detail: 'Stamps or retries HTTP. It is not a guard.' },
      ],
    },
    interviewer:
      'I ask where the token is attached, and where the redirect lives. If you put both in one place, I ask what happens to a request fired from a screen that was already open when the token expired.',
    followUps: [
      'What is the difference between canActivate and canMatch?',
      'How do you lazy-load a route’s providers with the component?',
      'How do you unit-test a functional guard?',
    ],
    mistakes: [
      'Returning false and expecting a redirect.',
      'Attaching the token in every service by hand, and missing one.',
      'A resolver that blocks the navigation on a slow, optional panel.',
    ],
    bestPractices: [
      'URLs for screens a user might refresh.',
      'Functional guards and interceptors, inject() inside them.',
      'Server-side authorization, always. The guard is a courtesy.',
    ],
    production: [
      'Preserve the return URL. Losing it trains people to hate login.',
      'One 401 handler, not five. Parallel 401s should not open five login redirects.',
      'Preloading a likely route is fine. Preloading the entire app on startup is not lazy.',
    ],
    senior: [
      'Security talk does not stop at the guard. Say what the API checks.',
      'Route-level providers plus lazy components are the feature boundary I want to hear.',
      'Know canDeactivate for a dirty form. It is the guard people forget until they lose a user’s draft.',
    ],
    variations: [
      'How do child routes inherit params?',
      'What does a functional interceptor return?',
      'How do you cancel a navigation?',
    ],
    quiz: {
      prompt: 'Where should a bearer token be added to API calls?',
      options: [
        'In a route guard',
        'In an HTTP interceptor',
        'Only in the template',
        'In the router’s loadComponent factory',
      ],
      answer: 1,
      explain:
        'Interceptors see HttpClient requests. Guards see navigations. The token is an HTTP concern. The redirect to login is a routing concern.',
    },
  },
  {
    id: 'ng-forms',
    moduleId: 'angular',
    topic: 'Forms',
    title: 'Forms, including signal forms',
    hook: 'A form is state, validation, and a submit. Angular 21 adds an experimental signal-based way to do that. Reactive forms are still the fluent interview baseline.',
    difficulty: 'intermediate',
    experience: ['0-1', '1-3', '3-5'],
    companies: ['Walmart', 'Amazon', 'Swiggy', 'Zomato', 'Flipkart'],
    minutes: 9,
    xp: 25,
    definition:
      'Reactive forms model the form as a tree of controls you update and validate in code. Template-driven forms bind to directives in the template. Signal forms, experimental in Angular 21, wrap a writable signal in form() and validate with a schema. The model stays the signal.',
    why: 'Checkout and auth are form interviews. You are judged on validation, disabled submit, error text, and whether the model survives a failed request.',
    analogy:
      'The model is the clipboard. Controls are the boxes on the clipboard. Validation is the clerk who refuses to file it. Signal forms try to make the clipboard a signal so the rest of the signals world can read it without a second copy.',
    how: 'A FormGroup holds controls. valueChanges emits on edits. Validators run synchronously unless you add async ones. On submit you stop if invalid, then send getRawValue if you need disabled fields. Signal forms use form(model, schema) from @angular/forms/signals. The schema calls required and email on paths. The template binds [formField]. The same signal you passed in is the source of truth.',
    whenToUse:
      'Use reactive forms for production flows you must defend in an interview today. Try signal forms on new, non-critical UI if your version is 21 or newer and you accept experimental change. Use template-driven forms only for something truly tiny.',
    whenNot:
      'Do not mix two form systems on one form. Do not depend on an experimental API in a library you publish. Do not validate only by disabling the button. Still show the reason.',
    realWorld:
      'A login form validates required and email, announces the error, and keeps the password field filled if the server returns 401. Clearing the form on failure is how you punish the user for your error message.',
    exampleTitle: 'Experimental, and worth knowing',
    code: `import { email, form, required } from '@angular/forms/signals';

readonly model = signal({ email: '', name: '' });
readonly profile = form(this.model, (path) => {
  required(path.name);
  email(path.email);
});`,
    exampleExplain:
      'The model signal is the data. form() adds field state such as valid and errors. This API is marked experimental. Also be ready to write the same form with FormBuilder.',
    visual: {
      kind: 'compare',
      title: 'Which form style to say out loud',
      caption: 'Lead with the model and the error. Name the API second.',
      left: {
        title: 'Reactive forms',
        points: ['Stable interview baseline', 'Explicit control tree', 'You own the subscriptions'],
      },
      right: {
        title: 'Signal forms',
        points: ['Experimental in v21', 'Model is a signal', 'Schema holds the rules'],
      },
    },
    interviewer:
      'I ask you to build a login in your head: fields, errors, submit, failed response. Then I ask what is experimental about signal forms. Knowing that it is experimental is part of the senior answer.',
    followUps: [
      'What is the difference between value and getRawValue?',
      'How do you show a server error on one field?',
      'When would you use an async validator?',
    ],
    mistakes: [
      'Clearing the form when the request fails.',
      'Disabling submit with no error text.',
      'Shipping experimental signal forms as if they were the stable forms API.',
    ],
    bestPractices: [
      'Errors next to the field and in the submit result.',
      'Keep the user’s input on failure.',
      'One model. Do not copy values into a second object that can drift.',
    ],
    production: [
      'Autocomplete attributes still matter. The framework will not invent them.',
      'Double submit: ignore a second click while the promise is in flight.',
      'If you adopt signal forms, isolate them so an API change does not rewrite checkout.',
    ],
    senior: [
      'Say experimental out loud. Interviewers who shipped 21 will notice if you do not.',
      'The hard part of forms is the failure states, not the binding syntax.',
      'A form that cannot be understood without the framework debugger is too clever.',
    ],
    variations: [
      'How do typed reactive forms change FormGroup?',
      'What does a ControlValueAccessor bridge?',
      'How would you test the validation schema?',
    ],
    quiz: {
      prompt: 'What should you tell an interviewer about Angular 21 signal forms?',
      options: [
        'They replaced reactive forms and the old API is gone.',
        'They are an experimental forms API built on signals. Reactive forms remain the stable tool.',
        'They only work with zone.js.',
        'They validate on the server automatically.',
      ],
      answer: 1,
      explain:
        'Signal forms shipped as experimental in Angular 21. You can study them and try them. You do not pretend the stable forms chapter ended.',
    },
  },
  {
    id: 'ng-perf',
    moduleId: 'angular',
    topic: 'Performance',
    title: 'Performance and architecture',
    hook: 'A fast Angular app is a small main bundle, lazy features, and a list that does not create a thousand watchers for off-screen rows.',
    difficulty: 'advanced',
    experience: ['3-5'],
    companies: ['Google', 'Walmart', 'Amazon', 'Flipkart', 'Swiggy'],
    minutes: 9,
    xp: 25,
    definition:
      'Angular performance work is bundle boundaries, change-detection cost, and DOM weight. Architecture work is how features depend on each other: routes, providers, and a design system, not a forest of shared singletons.',
    why: 'Senior interviews leave the API and ask why the app feels slow, or how you would split a monolith. The answer is measurements plus boundaries.',
    analogy:
      'The main bundle is the kit you carry into every room. Lazy routes are kits left in the rooms. A thousand-row list is bringing the entire warehouse onto the counter. Virtualize: keep the warehouse, put twenty boxes on the counter.',
    how: 'loadComponent and route providers keep a feature out of the initial script. @defer loads a heavy widget when it is near. A virtual scroll or a paginated query keeps DOM nodes near the size of the viewport. Signals limit which views recompute. OnPush and a careful input design still matter while data is not signal-based. Track lists with a stable id.',
    whenToUse: 'Measure first: a trace, a bundle report, a long task. Then cut the thing the trace named. Optimize the LCP image and the initial route before you optimize a settings page.',
    whenNot:
      'Do not virtualize a list of five. Do not micro-frontend a team of four. Do not cache every HTTP call for an hour because one call was slow.',
    realWorld:
      'An orders page should load the shell, defer the heavy chart, page the table, and keep the search feature’s store on the route. The admin feature should not be in the main bundle because the header imported a type from a barrel that also imported admin.',
    exampleTitle: 'Defer what the first paint does not need',
    code: `@defer (on viewport) {
  <app-forecast-chart [orders]="orders()" />
} @placeholder {
  <p>Chart loads as you scroll.</p>
}`,
    exampleExplain:
      'The chart’s code can arrive later. The placeholder holds the layout so the page does not jump. The orders signal is still the data, whenever the chart is ready.',
    visual: {
      kind: 'steps',
      title: 'A senior performance pass',
      caption: 'In this order. Skipping to “memoize” is how teams miss the bundle.',
      steps: [
        { label: 'Measure', detail: 'Trace, bundle analyzer, a mid-range phone.' },
        { label: 'Initial route', detail: 'What must exist before the first useful paint?' },
        { label: 'Lazy and defer', detail: 'Everything else, on a real boundary.' },
        { label: 'Lists', detail: 'Page or virtualize. Track by id.' },
      ],
    },
    interviewer:
      'I ask how you would speed up a slow dashboard. I want the measurement, then two likely causes: the bundle and the DOM. Micro-frontends are a follow-up I expect you to be cautious about.',
    followUps: [
      'What does a barrel file do to lazy loading?',
      'When is a micro-frontend justified?',
      'How do you find a component that refreshes too often?',
    ],
    mistakes: [
      'Importing a feature from a shared barrel and pulling it into main.',
      'Rendering every row of a 5,000 line table.',
      'A global store so large that every signal read wakes half the app.',
    ],
    bestPractices: [
      'Route boundaries match team boundaries where you can.',
      'Design-system components stay dumb and light.',
      'One state owner per feature, destroyed with the route.',
    ],
    production: [
      'Budgets in CI for the initial bundle. A number that fails the build beats a quarterly audit.',
      'Track by identity in @for. Tracking by index recreates DOM state on insert.',
      'Third-party charts and maps are the usual defer candidates. Treat them as guests, not as roommates of the shell.',
    ],
    senior: [
      'Architecture is what you do not let import what. Say that.',
      'Micro-frontends buy independent deploy and cost a design system, routing, and shared dependency story. Refuse them when the pain is only a folder layout.',
      'The upgrade answer: zoneless, standalone, and signals reduce accidental work. They do not shrink a photo.',
    ],
    variations: [
      'How does @defer differ from a lazy route?',
      'What is the cost of a default change-detection strategy on a huge tree?',
      'How would you split state between a URL, a signal, and a server cache?',
    ],
    quiz: {
      prompt: 'A feature you lazy-load still appears in the main bundle. What is a common cause?',
      options: [
        'Signals are too precise.',
        'Some eager file imports it, often through a barrel.',
        'Guards always download every route.',
        'Tailwind includes TypeScript.',
      ],
      answer: 1,
      explain:
        'Lazy loading only works if the eager graph does not import the feature. Barrels hide that import. Check the bundle, then break the import.',
    },
  },
];

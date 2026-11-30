import { Lesson } from '../app/core/models';
import { curryPreset, debouncePreset, flattenPreset, promiseAllPreset } from './presets';

export const CODING_LESSONS: Lesson[] = [
  {
    id: 'code-debounce',
    moduleId: 'coding',
    topic: 'Functions',
    title: 'Debounce',
    hook: 'Debounce waits until the calls stop. The timer id in the closure is the whole trick.',
    difficulty: 'intermediate',
    experience: ['0-1', '1-3', '3-5'],
    companies: ['Amazon', 'Flipkart', 'Swiggy', 'Adobe', 'Atlassian'],
    minutes: 8,
    xp: 25,
    presetId: debouncePreset.id,
    definition:
      'A debounced function delays the call until a quiet period has passed. Each new call resets the timer. Only the last call in a burst runs.',
    why: 'Search boxes, resize handlers, and autosave use it so you do not do expensive work on every keystroke.',
    analogy:
      'A friend who says “tell me when you are actually done talking”. Every new sentence resets their patience. They act once, on the last sentence.',
    how: 'Close over a timer id. On each call, clear the previous timer and start another. When it fires, call the original function with the latest arguments. Hold this with apply if the original function cares about the receiver.',
    whenToUse: 'Use debounce when you want the final value: search input, window resize end, a form autosave.',
    whenNot:
      'Do not debounce a “pay” click. Do not debounce the leading edge of a scroll-linked animation if you needed throttle, which runs on a cadence during the burst.',
    realWorld:
      'A typeahead debounces 200ms, then starts a request, and switchMap cancels the previous request if a new pause completes. Debounce reduces calls. switchMap handles the ones that still overlap.',
    exampleTitle: 'One timer, reset every call',
    code: debouncePreset.code,
    exampleExplain:
      'Three saves share one timer. The log “scheduled once” prints immediately. “saved 1” prints after the wait. Run it in the playground.',
    visual: {
      kind: 'steps',
      title: 'Reset, reset, then run',
      caption: 'Throttle would have run on a schedule during the burst. Debounce waits for silence.',
      steps: [
        { label: 'Call', detail: 'Clear the old timer if there is one.' },
        { label: 'Schedule', detail: 'Remember the new timer id in the closure.' },
        { label: 'Quiet', detail: 'If nothing resets it, the original function runs.' },
        { label: 'Throttle', detail: 'The sibling tool: run at most once per window, while calls continue.' },
      ],
    },
    interviewer:
      'I ask you to implement it, then I ask how throttle differs, then I ask what a component must do on destroy. Clear the timer, or a detached view still saves.',
    followUps: [
      'How do you add a leading-edge option?',
      'What must happen when the component is destroyed?',
      'Why might debounce plus switchMap both be present?',
    ],
    mistakes: [
      'Creating a new debounced function on every keystroke, so nothing is shared.',
      'Forgetting to clear the timer on teardown.',
      'Calling the function with the wrong this.',
    ],
    bestPractices: [
      'One debounced function per input, created once.',
      'Name the wait in milliseconds at the call site.',
      'Pair it with cancellation of the work it starts.',
    ],
    production: [
      '200ms is a starting point for search, not a law. Test it with a slow typist and a fast one.',
      'An autosave debounce should still flush on navigation, or the last edit is lost.',
      'Do not debounce the accessibility announcements themselves into silence.',
    ],
    senior: [
      'Mention the closure and the teardown. Both are the production bug.',
      'Know the difference from throttle without looking it up.',
      'If the work is a request, talk about the request’s cancellation too.',
    ],
    variations: [
      'Implement throttle.',
      'How would you unit-test this with fake timers?',
      'What is the leading versus trailing edge?',
    ],
    quiz: {
      prompt: 'A user types three characters with 10ms gaps. The debounce wait is 40ms. How many times does the inner function run?',
      options: ['Three times', 'Once, after the burst goes quiet', 'Never', 'On a background thread'],
      answer: 1,
      explain:
        'Each call resets the timer. Only the last schedule survives long enough to fire.',
    },
  },
  {
    id: 'code-delegation',
    moduleId: 'coding',
    topic: 'DOM',
    title: 'Event delegation',
    hook: 'Listen on the parent. Ask which child the event came from. New children do not need new listeners.',
    difficulty: 'intermediate',
    experience: ['0-1', '1-3', '3-5'],
    companies: ['Amazon', 'Adobe', 'Atlassian', 'Flipkart'],
    minutes: 8,
    xp: 25,
    definition:
      'Event delegation uses bubbling. One listener on an ancestor handles events from many descendants by inspecting event.target.',
    why: 'A list that grows would otherwise attach and detach listeners forever. One listener is easier to remove and cheaper to set up.',
    analogy:
      'One receptionist for a floor, instead of a receptionist at every desk. When someone calls, the receptionist asks which desk. You do not hire a new receptionist when a new desk arrives.',
    how: 'The event goes from the target up through ancestors. A listener on the list sees clicks from buttons inside it. closest("[data-id]") walks from the target to the element that carries the data, because the user may have clicked an icon inside the button.',
    whenToUse: 'Use it for lists, tables, and toolbars rendered from data. Use it when rows are added and removed often.',
    whenNot:
      'Do not delegate a focus trap’s keyboard handling into a puzzle if a real control would do it. Do not rely on bubbling for an event that does not bubble, such as focus, without the capture option. focus does not bubble. focusin does.',
    realWorld:
      'A message list listens on the thread, not on each bubble. Clicking retry reads the message id from the button. When a new message is appended, it is already covered.',
    exampleTitle: 'One listener, many rows',
    code: `list.addEventListener('click', (event) => {
  const row = event.target.closest('[data-id]');
  if (!row || !list.contains(row)) return;
  console.log(row.dataset.id);
});`,
    exampleExplain:
      'closest handles clicks on children of the row. The contains check ignores events that bubbled from outside if the listener were higher up. Remove this one listener on destroy.',
    visual: {
      kind: 'steps',
      title: 'The event walks upward',
      caption: 'You are not missing the click. You are catching it on the way past.',
      steps: [
        { label: 'Target', detail: 'The node that was actually hit. Often an icon.' },
        { label: 'Bubble', detail: 'Ancestors see the same event.' },
        { label: 'closest', detail: 'Find the row that owns the data.' },
        { label: 'Act', detail: 'One code path for every row.' },
      ],
    },
    interviewer:
      'I ask you to handle clicks on a list that re-renders. Then I ask why you used closest. Then I ask which events do not bubble.',
    followUps: [
      'What is the difference between target and currentTarget?',
      'How do you stop a click from also activating a parent handler?',
      'How does this look in Angular’s template, where the framework already delegates?',
    ],
    mistakes: [
      'Reading event.target.dataset.id when the target is the icon inside the button.',
      'A listener per row, re-bound on every render, and not removed.',
      'Assuming focus bubbles.',
    ],
    bestPractices: [
      'Data attributes for the id, not a walk through innerText.',
      'Guard with closest and a contains check.',
      'Remove the listener when the view dies.',
    ],
    production: [
      'Angular and React already delegate at a root for their own handlers. You still use this pattern in raw DOM and in large static containers.',
      'A delegated handler that does heavy work on mousemove will defeat the point. Filter the event.',
      'Do not put secrets in data attributes. They are visible.',
    ],
    senior: [
      'Mention currentTarget is the element you bound, target is the origin.',
      'Know the non-bubbling events. It is a common follow-up.',
      'In a framework, the equivalent is one handler on the list component, with the id passed from the row.',
    ],
    variations: [
      'How would you delegate keyboard activation?',
      'What does once: true do?',
      'How do you delegate across a shadow DOM boundary?',
    ],
    quiz: {
      prompt: 'Why call closest("[data-id]") instead of reading event.target.dataset.id?',
      options: [
        'closest is faster than bubbling.',
        'The real target may be a child inside the row that carries the id.',
        'dataset only exists on document.',
        'Clicks do not have a target.',
      ],
      answer: 1,
      explain:
        'The user clicks the icon, not the element you put the attribute on. closest walks up to the row. target.dataset would be empty.',
    },
  },
  {
    id: 'code-flatten',
    moduleId: 'coding',
    topic: 'Functions',
    title: 'Flatten a nested array',
    hook: 'Walk the list. If an item is an array, flatten it first. Order stays left to right.',
    difficulty: 'beginner',
    experience: ['0-1', '1-3'],
    companies: ['Amazon', 'Walmart', 'Flipkart', 'Microsoft'],
    minutes: 7,
    xp: 25,
    presetId: flattenPreset.id,
    definition:
      'Flattening turns a nested array into a one-level array by visiting items in order and expanding arrays where they stand.',
    why: 'It is a small recursion question that shows whether you think about order, depth, and the stack.',
    analogy:
      'A box that may contain numbers or smaller boxes. You empty it left to right. When you find a box, you empty that box before continuing. You do not shuffle.',
    how: 'If the item is an array, flatten it and append the result. If it is not, append it. An explicit stack avoids deep recursion if the interviewer asks about a nesting depth of ten thousand. Say which one you wrote.',
    whenToUse: 'Use it as a warm-up and as a way to talk about recursion versus an explicit stack.',
    whenNot: 'In production code, Array.flat exists. Do not hand-roll it unless you are in an interview or you need a custom rule for what counts as nested.',
    realWorld:
      'A comment tree you must render as a screen-reader-friendly outline is the product version: walk depth-first, keep the depth, do not throw away the structure if the UI needs both.',
    exampleTitle: 'Recurse, then append',
    code: flattenPreset.code,
    exampleExplain:
      'flatten([1, [2, [3]], 4]) visits 1, then the inner list, then 4. The inner list yields 2 and then 3. The result is [1, 2, 3, 4].',
    visual: {
      kind: 'steps',
      title: 'Left to right, boxes before the next item',
      caption: 'The stack grows with depth, not with the count of numbers alone.',
      steps: [
        { label: '1', detail: 'Not an array. Append.' },
        { label: '[2, [3]]', detail: 'Flatten this before moving on.' },
        { label: '3', detail: 'Innermost. Returns to the middle list.' },
        { label: '4', detail: 'After the nested list is done.' },
      ],
    },
    interviewer:
      'I ask for the order, then I ask what happens on a very deep nest. Mention the call stack and an explicit stack as the alternative. Ask whether they want a depth limit. That question is the senior move.',
    followUps: [
      'How would you flatten only one level?',
      'What if the array contains array-like objects?',
      'How do you avoid a stack overflow?',
    ],
    mistakes: [
      'Pushing a nested array without expanding it.',
      'Using the spread on a huge inner array without mentioning the cost.',
      'Forgetting that an empty array contributes nothing and is not an error.',
    ],
    bestPractices: [
      'State whether depth is infinite or limited.',
      'Preserve order. Say that you did.',
      'Prefer the built-in in production.',
    ],
    production: [
      'A recursive flatten on user-generated trees needs a depth cap. Data can be malicious or accidental.',
      'If the items are objects, decide whether you clone them. Flattening the list does not deep-clone.',
      'Iterative versions are easier to cancel mid-way on a huge tree.',
    ],
    senior: [
      'Clarify the input before coding: mixed types, depth, sparse holes.',
      'Mention Array.flat and then implement the teaching version. Knowing the platform is not cheating.',
      'Talk about stack depth as a real limit, not a trivia note.',
    ],
    variations: [
      'Flatten an object tree into a list of paths.',
      'Implement flatMap.',
      'Write the iterative stack version.',
    ],
    quiz: {
      prompt: 'What is the result of flattening [1, [2, [3]], 4] depth-first, left to right?',
      options: ['[1, 2, 3, 4]', '[4, 3, 2, 1]', '[1, [2, [3]], 4]', '[1, 2, 3]'],
      answer: 0,
      explain:
        'Each nested array is expanded where it stands, before the items that follow it. Nothing is reversed.',
    },
  },
  {
    id: 'code-all',
    moduleId: 'coding',
    topic: 'Async',
    title: 'Implement Promise.all',
    hook: 'Wait until every input settles. If one rejects, reject. Keep the original order even if a later one finishes first.',
    difficulty: 'intermediate',
    experience: ['1-3', '3-5'],
    companies: ['Amazon', 'Microsoft', 'Google', 'Walmart'],
    minutes: 9,
    xp: 25,
    presetId: promiseAllPreset.id,
    definition:
      'Promise.all returns a promise that fulfills with an array of results in input order, or rejects with the first rejection.',
    why: 'It checks that you can coordinate concurrent work without scrambling results, and that you know what you are not doing: cancelling the others.',
    analogy:
      'You sent several coat-check tickets and you want the coats back in the order you asked, not in the order the attendants happen to walk over. If one ticket is invalid, you report failure. The other attendants may still be walking. You did not tell them to stop.',
    how: 'Create a results array and a remaining count. Wrap each input in Promise.resolve so plain values work. On fulfillment, write results[index] and decrement. When the count hits zero, resolve. On rejection, reject the outer promise. An empty input resolves to an empty array immediately.',
    whenToUse: 'Use the real Promise.all in production. Implement it in interviews and to understand order and fail-fast.',
    whenNot: 'Do not use all when one failure should not hide the other results. That is allSettled. Do not assume the other requests abort.',
    realWorld:
      'Loading a product and its reviews together: if reviews 404, you may still want the product. That is not Promise.all. Two required pieces of a checkout quote, where either failure should stop the quote, is Promise.all.',
    exampleTitle: 'Index, not push',
    code: promiseAllPreset.code,
    exampleExplain:
      'Writing by index keeps order even when the second item is a plain value and finishes in the same turn. The empty-list case resolves immediately or the caller waits forever.',
    visual: {
      kind: 'steps',
      title: 'Slots, then a countdown',
      caption: 'push would scramble order. The countdown decides when you are done.',
      steps: [
        { label: 'Slots', detail: 'results[index] = value. Never push.' },
        { label: 'Count', detail: 'Decrement on fulfillment. Resolve at zero.' },
        { label: 'Reject', detail: 'First rejection rejects the outer promise.' },
        { label: 'Empty', detail: 'Resolve [] immediately or you hang.' },
      ],
    },
    interviewer:
      'I let you finish, then I ask whether the other promises are cancelled. The correct answer is no. Then I ask about the empty array. People hang forever on that case.',
    followUps: [
      'How would you add a concurrency limit?',
      'What does allSettled change?',
      'How do you abort the underlying fetches?',
    ],
    mistakes: [
      'Using push and losing order.',
      'Forgetting the empty input.',
      'Rejecting more than once and assuming that throws.',
    ],
    bestPractices: [
      'Promise.resolve each item.',
      'Write by index.',
      'State the cancellation limitation.',
    ],
    production: [
      'Use the platform’s Promise.all. Your version is for understanding.',
      'If you need cancellation, pass one AbortSignal into each fetch and abort it in a finally if you no longer care.',
      'A concurrency pool is the follow-up when the list can be thousands.',
    ],
    senior: [
      'Mention that reject after resolve is ignored because a promise settles once. Still avoid calling both.',
      'Talk about allSettled as a product choice, not only an API.',
      'Know the empty-array edge without being prompted if you can.',
    ],
    variations: [
      'Implement allSettled.',
      'Implement a pool of size N.',
      'What does Promise.race do differently?',
    ],
    quiz: {
      prompt: 'Two promises are passed to your all. The second fulfills first. Where does its value go?',
      options: [
        'results[0], because it finished first',
        'results[1], the input index',
        'It is discarded until the first finishes',
        'It rejects the group',
      ],
      answer: 1,
      explain:
        'Completion order is not result order. Store by the original index so the output matches the input.',
    },
  },
  {
    id: 'code-curry',
    moduleId: 'coding',
    topic: 'Functions',
    title: 'Curry',
    hook: 'Collect arguments until you have enough, then call the original function.',
    difficulty: 'intermediate',
    experience: ['1-3', '3-5'],
    companies: ['Amazon', 'Microsoft', 'Adobe'],
    minutes: 7,
    xp: 25,
    presetId: curryPreset.id,
    definition:
      'Currying turns a function of several arguments into a chain of functions that each take some of those arguments and return the next function, until the original can run.',
    why: 'It is a classic functions question. It also shows whether you understand arity and closures. In real code, partial application shows up more often than textbook curry.',
    analogy:
      'An order slip with three blanks. Each call fills the next blank and hands the slip back, until the last blank is full and the kitchen starts.',
    how: 'Return a function that gathers arguments. If the gathered list is at least fn.length, call fn. Otherwise return another function that gathers more and tries again. fn.length does not count rest parameters or defaults the way people assume. Say that.',
    whenToUse: 'Use it in interviews, and use a small partial (bind or a wrapper) in production when it makes a callback’s signature match.',
    whenNot: 'Do not curry a public API for style. Do not use fn.length if the function uses a rest parameter. Length will be 0.',
    realWorld:
      'A more useful cousin is partial application: fix the auth client, return a function that only needs the order id. You do not need the full curry machinery for that.',
    exampleTitle: 'Enough arguments, then call',
    code: curryPreset.code,
    exampleExplain:
      'add.length is 3. curry(add)(1) returns a function. (2) returns another. (3) runs add and returns 6. You can also allow curry(add)(1, 2)(3) if you gather ...args the way this version does.',
    visual: {
      kind: 'steps',
      title: 'The slip fills up',
      caption: 'Each function closes over the arguments collected so far.',
      steps: [
        { label: '(1)', detail: 'Not enough. Return a function holding [1].' },
        { label: '(2)', detail: 'Still short. Hold [1, 2].' },
        { label: '(3)', detail: 'Length reached. Call add.' },
        { label: 'Arity', detail: 'fn.length is the blank count. Rest params break that assumption.' },
      ],
    },
    interviewer:
      'I ask you to support both one-at-a-time and batches. Then I ask about fn.length and default parameters. Mention the limitation before they do if you can.',
    followUps: [
      'What is the difference between curry and partial application?',
      'How does bind relate?',
      'What is fn.length for a rest parameter?',
    ],
    mistakes: [
      'Forgetting previously gathered arguments.',
      'Calling fn on the first argument always.',
      'Trusting length for every function.',
    ],
    bestPractices: [
      'Gather with rest syntax.',
      'Compare against the arity you documented.',
      'Prefer a named partial in application code.',
    ],
    production: [
      'Curried functions are harder to type and to read in stack traces. Use them where the callback shape is the point.',
      'A tiny wrapper (id) => save(client, id) is usually clearer.',
      'Do not curry a function whose missing argument should throw immediately.',
    ],
    senior: [
      'Say “arity” and the length caveat. That is the follow-up.',
      'Know that this is about closures again. The gathered array is the backpack.',
      'Offer partial application as the production alternative without being dismissive of the exercise.',
    ],
    variations: [
      'Implement partial.',
      'Curry with a placeholder for skipped arguments.',
      'How would you type this in TypeScript?',
    ],
    quiz: {
      prompt: 'curry(add)(1)(2)(3) finally calls add when:',
      options: [
        'On the first call, ignoring 2 and 3',
        'When the gathered arguments reach add’s arity',
        'On a timer',
        'Only if the arguments are strings',
      ],
      answer: 1,
      explain:
        'Each call either returns another collector or, once enough arguments are gathered, invokes the original function.',
    },
  },
  {
    id: 'code-machine',
    moduleId: 'coding',
    topic: 'Machine coding',
    title: 'How to survive a machine-coding round',
    hook: 'A star rating or a tabs widget is a product slice. Clarify, then accessibility, then state. The pixels are last.',
    difficulty: 'intermediate',
    experience: ['0-1', '1-3', '3-5'],
    companies: ['Atlassian', 'Adobe', 'Flipkart', 'Swiggy', 'Amazon'],
    minutes: 10,
    xp: 25,
    presetId: 'dom-button',
    definition:
      'A machine-coding round asks you to build a small UI that works with the keyboard, has visible state, and does not fall apart on edge cases. The grader clicks, tabs, and resizes.',
    why: 'Frontend roles use this instead of a pure algorithm. A pretty widget that is only a mouse click fails.',
    analogy:
      'You are opening a tiny shop for an hour. Agree what you sell, put a sign on the door, make sure someone who cannot use the front window can still buy, and do not spend the hour painting the sign.',
    how: 'Spend the first minutes clarifying: mouse only or keyboard, one selection or many, controlled value or internal state, what “done” looks like. Pick native elements. Keep state in one place. Render from state. Handle empty, disabled, and a value outside the range. Narrate while you type.',
    whenToUse: 'Any widget round: stars, autocomplete, tabs, modal, infinite list, todo. The outline does not change.',
    whenNot: 'Do not start with animations. Do not build a generic framework. Do not silently drop the keyboard requirement because the clock is loud.',
    realWorld:
      'A star rating is a radiogroup. Arrow keys move the value. The name is “Rate this product”. The value is one number. You do not need five click handlers with five sources of truth.',
    exampleTitle: 'The first ten minutes',
    code: `Clarify: keyboard? max? controlled?
State: one number, value
UI: radiogroup of buttons, or radio inputs
A11y: name, roving tabindex or real radios
Edges: 0, max, disabled
Then style`,
    exampleExplain:
      'Write this at the top of the file if you need to. Interviewers like a plan they can correct before you build the wrong widget.',
    visual: {
      kind: 'steps',
      title: 'Order of work',
      caption: 'If you only finish the first four, you still pass more often than a polished mouse-only widget.',
      steps: [
        { label: 'Clarify', detail: 'Inputs, outputs, keyboard, edge cases.' },
        { label: 'State', detail: 'One model. Render is a function of it.' },
        { label: 'Semantics', detail: 'Real controls, names, focus.' },
        { label: 'Edges', detail: 'Empty, disabled, error, long text.' },
      ],
    },
    interviewer:
      'I watch whether you ask questions. I tab through the widget. I set the value to something nonsense. I ask you to add a disabled state without a rewrite. Structure beats flourish.',
    followUps: [
      'How do you test this in the time left?',
      'What would you lift into a design system later?',
      'How do you keep a list of a thousand items usable?',
    ],
    mistakes: [
      'Divs with click handlers and no keyboard path.',
      'State stored in the DOM and also in variables, disagreeing.',
      'No focus style, so keyboard users are invisible.',
    ],
    bestPractices: [
      'One state variable or signal.',
      'Native controls first.',
      'A visible focus ring you do not remove.',
    ],
    production: [
      'The playground’s DOM example is the smallest version of this: one node, one closure, one state. Widgets are that pattern grown up.',
      'Infinite lists virtualize the DOM and keep the data separate. Do not create a thousand nodes to prove the fetch worked.',
      'Write the keyboard map down. Tabs, arrows, escape, and home/end cover most widgets.',
    ],
    senior: [
      'Narrate tradeoffs: “I am using radio inputs so the keyboard is free. I can restyle them.”',
      'Ask if the value is controlled. It changes the API.',
      'Leave a note for the test you did not have time to run. Honesty scores well.',
    ],
    variations: [
      'Build an accessible tabs widget.',
      'Build an autocomplete with keyboard and a loading state.',
      'Build a modal with a focus trap and restore.',
    ],
    quiz: {
      prompt: 'You have 45 minutes to build a star rating. What do you lock first?',
      options: [
        'The animation of the hover fill',
        'The state model, the keyboard behavior, and the accessible name',
        'A generic component framework',
        'The hex colors',
      ],
      answer: 1,
      explain:
        'The grader can use a plain widget. They cannot use a beautiful one that has no keyboard path and two sources of truth.',
    },
  },
];

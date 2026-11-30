import { Lesson } from '../app/core/models';
import { closurePreset, eventLoopPreset, thisPreset } from './presets';

export const JS_LESSONS: Lesson[] = [
  {
    id: 'js-execution',
    moduleId: 'javascript',
    topic: 'Execution',
    title: 'Execution context',
    hook: 'A function call is not “the code running”. It is a new context with its own bindings, and a this.',
    difficulty: 'intermediate',
    experience: ['0-1', '1-3', '3-5'],
    companies: ['Google', 'Microsoft', 'Amazon', 'Flipkart'],
    minutes: 9,
    xp: 25,
    definition:
      'An execution context is the environment for a piece of running JavaScript: a variable environment, a lexical environment, and a this binding. The call stack is the list of contexts that are still running.',
    why: 'Scope, closures, and hoisting are all consequences of how a context is created. If you can describe a call, the later topics stop being magic.',
    analogy:
      'Each function call is a desk you pull up. The desk has drawers for that call’s variables. The desk sits on a stack of desks. When you return, your desk is taken away, unless a closure is still holding one drawer.',
    how: 'Before a function runs, the engine creates its environment and sets up bindings (parameters, local variables, inner functions). Then it runs the body. A nested call pushes another context. Return pops it. The global script is a context too.',
    whenToUse: 'Use this model to explain a stack trace, a recursive blow-up, or why a variable “does not exist yet”.',
    whenNot: 'Do not describe the whole engine when someone asked why a button fired twice. Start from the event.',
    realWorld:
      'A stack trace in production is a list of contexts. The top is the throw. The ones below are the callers that have not returned. That is the model, not a metaphor you abandon.',
    exampleTitle: 'Two desks',
    code: `function outer() {
  const label = 'outer';
  function inner() {
    console.log(label);
  }
  inner();
}
outer();`,
    exampleExplain:
      'outer’s context exists while inner runs, so inner can read label. When both return, those contexts are gone unless something kept inner.',
    visual: {
      kind: 'memory',
      title: 'The call stack is a pile of desks',
      caption: 'Only the top desk runs. The ones under it are waiting for a return.',
      steps: [
        { label: 'script', detail: 'The file starts. One context.' },
        { label: 'outer()', detail: 'Pushed. label is created here.' },
        { label: 'inner()', detail: 'Pushed. It reads label from the outer desk.' },
        { label: 'return', detail: 'inner pops, then outer pops. The stack is quiet.' },
      ],
    },
    interviewer:
      'I ask what gets created when a function is called. I want the context and the stack, in plain words. If you jump to “closure” before the call exists, I bring you back.',
    followUps: [
      'What is the difference between the call stack and the heap?',
      'Why does deep recursion throw?',
      'What is a stack trace showing you?',
    ],
    mistakes: [
      'Saying variables live “in the function” as if one function had one set of variables. Each call has its own.',
      'Confusing the event queue with the call stack.',
      'Thinking a return deletes every variable the function ever touched. Closures are the exception.',
    ],
    bestPractices: [
      'Name functions. Stack traces of anonymous arrows are a tax.',
      'Keep call chains shallow enough to say out loud.',
      'When debugging, point at the frame, then the variable.',
    ],
    production: [
      'A RangeError: Maximum call stack size is unbounded recursion or a circular call, not a memory leak.',
      'Source maps exist so these frames name your functions, not the bundle. Ship them to the error tracker, not to the public site if policy forbids it.',
      'Hot functions that allocate a closure per call show up in profiles. The context model tells you why.',
    ],
    senior: [
      'I listen for “each invocation”. Candidates who say “the function’s variables” lose recursive bugs.',
      'You do not need the spec’s Environment Record vocabulary. You need to be precise about lifetime.',
      'Tie this to a stack trace you have actually read.',
    ],
    variations: [
      'What does “use strict” change about this in a plain call?',
      'How is an eval context different, and why should you not care in production?',
      'What is a tail call, and can you rely on it in JS engines today?',
    ],
    quiz: {
      prompt: 'What does the call stack hold while a function is running?',
      options: [
        'Only the global variables',
        'The active execution contexts, with the running one on top',
        'Promises that have not resolved',
        'The DOM nodes the function created',
      ],
      answer: 1,
      explain:
        'Each call pushes a context. The top one is running. Promises and DOM nodes live elsewhere.',
    },
  },
  {
    id: 'js-scope',
    moduleId: 'javascript',
    topic: 'Scope',
    title: 'Scope is where a name resolves',
    hook: 'A name is looked up where it is written, through the nest of functions, not through the caller.',
    difficulty: 'beginner',
    experience: ['0-1', '1-3', '3-5'],
    companies: ['Microsoft', 'Amazon', 'Walmart', 'Flipkart'],
    minutes: 8,
    xp: 25,
    definition:
      'Scope is the set of bindings a piece of code can see. JavaScript functions create scope. Blocks create scope for let and const. Lookup walks outward to the parent scope where the function was written.',
    why: 'This is why two files can both have a variable called value, and why a callback sees the variables of the function that created it, not the function that called it.',
    analogy:
      'Asking “where is the stapler?” starts at your desk, then your room, then the office. You do not start at the desk of whoever shouted your name. Call site is not lookup site.',
    how: 'When the engine evaluates an identifier, it searches the current environment, then the outer one, and so on, until global. If nothing has it, you get a ReferenceError. Assignment to an undeclared name in sloppy mode creates a global. In strict mode it throws.',
    whenToUse: 'Use the smallest scope that still reads clearly. Block-scope loop indexes. Module scope for shared helpers.',
    whenNot: 'Do not hide everything in a 200-line function to “keep it local”. Do not use var in new code.',
    realWorld:
      'A bug where every button logs the last id is a scope bug: one binding, shared by every listener. let inside the loop, or forEach’s callback, gives each listener its own binding.',
    exampleTitle: 'Lookup follows the nest',
    code: `const unit = 'px';
function format(value) {
  const unit = 'rem';
  return value + unit;
}
console.log(format(2));`,
    exampleExplain:
      'format’s unit shadows the outer one. The call does not matter. The write location does. The log is “2rem”.',
    visual: {
      kind: 'steps',
      title: 'Walk outward until the name exists',
      caption: 'Shadowing means the walk stops early. The outer binding is still there.',
      steps: [
        { label: 'Inner block', detail: 'let and const in the nearest braces.' },
        { label: 'Function', detail: 'Parameters and locals of the function that wrote this code.' },
        { label: 'Module', detail: 'The file’s top level. Not a shared global bucket.' },
        { label: 'Global', detail: 'Last resort. A leak, not a design.' },
      ],
    },
    interviewer:
      'I ask whether lookup uses the call stack or the place the function was defined. Lexical scope is the whole answer. Then I ask about the loop-and-setTimeout bug.',
    followUps: [
      'What is the difference between lexical scope and dynamic scope?',
      'What does a module keep off the global object?',
      'How does shadowing cause a bug that tests still pass?',
    ],
    mistakes: [
      'var in a for loop, shared by every timeout.',
      'Assuming a callback sees the caller’s locals.',
      'A temporary const with the same name as an outer one, so you update the wrong binding.',
    ],
    bestPractices: [
      'const by default, let when you reassign, never var.',
      'Small functions so the scope chain is obvious.',
      'Modules, not globals, for shared state.',
    ],
    production: [
      'A leaked global is a production incident waiting for two bundles to disagree on its name.',
      'Enable strict mode by using modules. You already should be.',
      'Linters that ban var and unused vars pay for themselves in interviews and in incidents.',
    ],
    senior: [
      'If you cannot point at the binding a line writes, you do not understand the bug yet.',
      'Closures are scope plus lifetime. Teach scope first or the closure talk is fog.',
      'I trust a candidate who draws the blocks more than one who recites “lexical”.',
    ],
    variations: [
      'What is a temporal dead zone, in scope terms?',
      'How do catch bindings work?',
      'What does a class body scope look like for private fields?',
    ],
    quiz: {
      prompt: 'A function defined in file A is called from file B. Its free variables resolve against:',
      options: [
        'File B’s locals',
        'The scopes where the function was written',
        'Only the global object',
        'The caller’s this',
      ],
      answer: 1,
      explain:
        'Scope is lexical. The call site chooses this for a normal function. It does not choose which variables the body sees.',
    },
  },
  {
    id: 'js-closure',
    moduleId: 'javascript',
    topic: 'Closures',
    title: 'Closures',
    hook: 'A closure is a function plus the variables it still needs after the outer call has returned.',
    difficulty: 'intermediate',
    experience: ['0-1', '1-3', '3-5'],
    companies: ['Google', 'Microsoft', 'Amazon', 'Atlassian', 'Flipkart'],
    minutes: 10,
    xp: 25,
    presetId: closurePreset.id,
    definition:
      'A closure is created when a function uses bindings from an outer scope and outlives that scope’s call. The bindings stay alive because the function still points at them.',
    why: 'Callbacks, factories, debounce, and private state are closures. So are a lot of memory leaks and stale values.',
    analogy:
      'The outer function packs a backpack and hands it to the inner function. The outer call can leave. The backpack stays with whoever is holding the inner function.',
    how: 'Each call of the outer function creates its own bindings. The returned function remembers that environment, not a copy of the values at return time. Later mutations are visible. A new call packs a new backpack.',
    whenToUse:
      'Use a closure for a counter, a debounce timer, or a callback that must see the id from this iteration. Prefer a block-scoped let per iteration.',
    whenNot:
      'Do not close over a huge object just to use one field if that keeps a component’s entire props graph alive. Do not use a closure as a substitute for a named module when the state should be shared and tested.',
    realWorld:
      'A debounce holds a timer id in a closure so the next keystroke can cancel the previous one. That timer is the feature. It is also why a debounced handler must be the same function across renders, or you cancel nothing and leak timers.',
    exampleTitle: 'Two backpacks',
    code: closurePreset.code,
    exampleExplain:
      'a and b do not share count. Each makeCounter() call created a new one. The log is 1, then 2, then 1.',
    visual: {
      kind: 'closure',
      title: 'Two counters, two backpacks',
      caption: 'Press them. The functions look the same. The variables are not.',
    },
    interviewer:
      'I ask you to predict a and b, then I ask what would change if count were global. Then I ask for a stale closure you have seen in a UI.',
    followUps: [
      'Does a closure copy the value or keep the binding?',
      'How do you make one counter shared by two functions on purpose?',
      'How can a closure leak memory in a single-page app?',
    ],
    mistakes: [
      'Thinking the value is frozen at the time the inner function was created.',
      'Creating the closure inside a loop with var.',
      'Recreating a debounced function every render, so the timer never accumulates.',
    ],
    bestPractices: [
      'Close over the smallest binding you need.',
      'Name the factory after the state it hides: makeCounter, debounce.',
      'If the closed-over value must be fresh, pass it as an argument instead.',
    ],
    production: [
      'Removing a DOM node does not drop a closure that a global timer or subscription still holds.',
      'In Angular and React, a stale callback usually closed over an old id. Read the latest value from a signal, a ref, or an argument.',
      'Log the identity of the handler if a debounce “never fires”. You may have three of them.',
    ],
    senior: [
      'The question “is it a copy?” separates people who used closures from people who read about them.',
      'Privacy via closure is real, and it is awkward to inspect. A class with a private field is often clearer.',
      'I want one production bug in the answer. A textbook counter is not enough at 3–5 years.',
    ],
    variations: [
      'Rewrite the counter as a class with a private field. What changed?',
      'How does a once() helper use a closure?',
      'What does an IIFE have to do with this, historically?',
    ],
    quiz: {
      prompt: 'makeCounter() is called twice. What do the two returned functions share?',
      options: [
        'The same count binding',
        'Nothing about count. Each call created its own.',
        'The global object as this',
        'A copied number frozen at 0',
      ],
      answer: 1,
      explain:
        'Each invocation creates a new environment. The functions close over different count bindings. Mutations are shared only if they closed over the same one.',
    },
  },
  {
    id: 'js-hoisting',
    moduleId: 'javascript',
    topic: 'Hoisting',
    title: 'Hoisting and the temporal dead zone',
    hook: 'Declarations are prepared before the line runs. Initializations are not. That gap has a name.',
    difficulty: 'intermediate',
    experience: ['0-1', '1-3'],
    companies: ['Amazon', 'Microsoft', 'Walmart', 'Flipkart'],
    minutes: 8,
    xp: 25,
    definition:
      'Hoisting means the binding is created when the scope starts, not when the line is reached. var is initialized to undefined. function declarations are initialized with the function. let and const are uninitialized until their line, and touching them early throws. That wait is the temporal dead zone.',
    why: 'Interview output questions are mostly this plus scope. It also explains why a const cannot be used above its line even though “JavaScript hoists”.',
    analogy:
      'The name tag is on the desk before the meeting (the binding). For let, the tag is face down until the line that introduces it. Peeking early is an error. For var, the tag says “undefined” until the assignment.',
    how: 'During context creation, bindings are instantiated. var and function declarations are initialized then. let and const stay uninitialized. Execution then runs top to bottom and performs the initializers when it reaches them.',
    whenToUse: 'Rely on function declarations when you want a helper callable above its line in the same scope. Prefer const written before use so a human can read downward.',
    whenNot: 'Do not rely on var hoisting. Do not spread a file out so that a reader must know the dead zone to follow it.',
    realWorld:
      'A circular import can look like a temporal dead zone: you read a binding before the other module finished initializing it. The error is real. The fix is to break the cycle, not to reorder randomly.',
    exampleTitle: 'Three different “before”s',
    code: `console.log(typeof declaredLater);
function declaredLater() {}
let value = 1;`,
    exampleExplain:
      'typeof declaredLater is "function" because the function declaration was initialized with the scope. A let above its line would throw, and typeof does not save you from the dead zone.',
    visual: {
      kind: 'compare',
      title: 'Created is not the same as ready',
      caption: 'All three are hoisted. Only one of them is safe to touch early.',
      left: {
        title: 'var / function',
        points: ['Binding exists immediately', 'var starts as undefined', 'function starts ready'],
      },
      right: {
        title: 'let / const',
        points: ['Binding exists immediately', 'Uninitialized until the line', 'Early access throws'],
      },
    },
    interviewer:
      'I ask you to correct the sentence “let is not hoisted”. It is hoisted and uninitialized. That correction is the difference between a blog recap and an answer.',
    followUps: [
      'What does typeof an undeclared variable return, versus a let in the dead zone?',
      'Are class declarations in the dead zone?',
      'How is a function expression different from a function declaration here?',
    ],
    mistakes: [
      'Saying let is not hoisted.',
      'Using var because “it is more flexible”.',
      'A function expression assigned to const, then called above the line.',
    ],
    bestPractices: [
      'Declare at the top of the block if the block is long.',
      'Function declarations for real helpers. const arrows for callbacks.',
      'No var in new code. Let the linter say it so you do not have to.',
    ],
    production: [
      'Dead-zone errors in the field are often circular modules. The stack points at the import, not at a let.',
      'Do not “fix” them by turning the import into a dynamic import without understanding the cycle.',
      'Build tools that concatenate scripts can change what “top of the scope” means. Modules are the boundary you want.',
    ],
    senior: [
      'I mark the answer down if it treats hoisting as a quirk to memorize rather than initialization order.',
      'The practical rule you give a team matters: const, declare before use, functions named.',
      'Know one case where function hoisting still surprises you: a function declaration inside a block is not the old sloppy behavior.',
    ],
    variations: [
      'What happens with var inside a block?',
      'How does hoisting interact with the debugger stepping above a line?',
      'What is initialized first in a module body?',
    ],
    quiz: {
      prompt: 'What happens if you read a let before its line in the same block?',
      options: [
        'You get undefined.',
        'You get the value from the outer scope.',
        'A ReferenceError, because the binding is in the temporal dead zone.',
        'The declaration quietly moves to the top and initializes.',
      ],
      answer: 2,
      explain:
        'The binding exists, but it is uninitialized until the declaration line. Reading it throws. That is different from var, which would be undefined.',
    },
  },
  {
    id: 'js-event-loop',
    moduleId: 'javascript',
    topic: 'Event loop',
    title: 'The event loop',
    hook: 'JavaScript runs one task on the stack. The browser decides what is allowed to run next.',
    difficulty: 'intermediate',
    experience: ['0-1', '1-3', '3-5'],
    companies: ['Google', 'Amazon', 'Adobe', 'Flipkart', 'Microsoft'],
    minutes: 11,
    xp: 25,
    presetId: eventLoopPreset.id,
    definition:
      'The event loop takes a task, runs it until the stack is empty, runs all pending microtasks, may paint, then takes the next task. Promises schedule microtasks. setTimeout schedules a task.',
    why: 'This is the question behind “why did my log print in that order?”, “why did the UI freeze?”, and “why did a promise beat a timeout of 0?”.',
    analogy:
      'You are a cook with one pair of hands (the stack). A promise is a note you must read before you accept the next ticket. A timeout is a new ticket. You do not read the new ticket while a note is still on the counter. You also cannot chop forever and still look at tickets.',
    how: 'Call stack first. When it empties, the microtask queue (promise reactions, queueMicrotask, MutationObserver) drains completely, including microtasks queued by microtasks. Then the browser may render. Then a macrotask runs: timeout, events, I/O. A long task blocks all of it.',
    whenToUse:
      'Use the model to order logs, to explain a janky scroll, and to decide between a promise and a timeout. Yield with smaller tasks if you must process a huge list.',
    whenNot:
      'Do not use setTimeout(fn, 0) as a correctness tool. It is a race with rendering and other tasks. Do not drain unbounded microtasks; a promise that queues another promise forever never returns to the browser.',
    realWorld:
      'A chart that parses a giant JSON on the main thread freezes input, because input is also a task waiting behind you. Move the parse to a worker. The event loop cannot paint while you occupy the stack.',
    exampleTitle: 'Say the order before you run it',
    code: eventLoopPreset.code,
    exampleExplain:
      '1 and 2 are synchronous. The promise is a microtask, so it prints third. The timeout is a task, so it prints fourth. Delay 0 does not mean “now”.',
    visual: {
      kind: 'event-loop',
      title: 'Stack, then notes, then tickets',
      caption: 'Play the classic order. Rendering, if it happens, sits after microtasks and before the next timer.',
    },
    interviewer:
      'I ask for the output, then I add a promise inside the timeout and ask again. I also ask what freezes the page. “JavaScript is asynchronous” is not an answer.',
    followUps: [
      'What is a microtask versus a task?',
      'Where does requestAnimationFrame sit relative to paint?',
      'What happens if a microtask queues another microtask forever?',
    ],
    mistakes: [
      'Believing setTimeout(0) runs immediately after the line.',
      'Thinking promises run in parallel. They resume later, still on one thread.',
      'Doing heavy work in a promise callback and calling it “async”, so it must be fine.',
    ],
    bestPractices: [
      'Keep tasks short enough that a frame can happen.',
      'Use workers for CPU work, promises for waiting on I/O.',
      'In UI code, write to a signal or setState after the await, so the view has a reason to update.',
    ],
    production: [
      'Long tasks show up in traces as “Long task”. That is the event loop failing to get a turn.',
      'A promise chain that logs after paint bugs is often a microtask starving the frame. Look for recursive then.',
      'Angular’s old zone patched these queues to trigger change detection. Zoneless apps update because signals and events say so, not because a timeout happened.',
    ],
    senior: [
      'Draw three boxes: stack, microtasks, tasks. Candidates who only say “event loop” without a box cannot debug ordering.',
      'Mention paint. The senior version of this answer includes the frame.',
      'Know that Node’s timers and poll phase are a different diagram. Do not recite the browser model as if it were Node.',
    ],
    variations: [
      'Where does queueMicrotask sit?',
      'What runs first, a click handler or a promise already queued?',
      'How would you yield during a 50ms loop?',
    ],
    quiz: {
      prompt: 'A script logs “A”, schedules a timeout of 0 that logs “B”, and schedules a resolved promise that logs “C”. What is the order?',
      options: ['A, B, C', 'A, C, B', 'C, A, B', 'B, C, A'],
      answer: 1,
      explain:
        'A runs now. When the stack is empty, the promise microtask logs C. The timeout task logs B after that.',
    },
  },
  {
    id: 'js-promises',
    moduleId: 'javascript',
    topic: 'Promises',
    title: 'Promises',
    hook: 'A promise is a value that is not ready, plus a rule for what to do when it settles. It does not start work by itself.',
    difficulty: 'intermediate',
    experience: ['0-1', '1-3', '3-5'],
    companies: ['Amazon', 'Microsoft', 'Walmart', 'Swiggy', 'Zomato'],
    minutes: 9,
    xp: 25,
    presetId: 'promise-all',
    definition:
      'A promise is an object representing the eventual result of work. It is pending, then fulfilled or rejected. then and catch schedule reactions as microtasks. The work itself is whatever function you passed to the executor or to fetch.',
    why: 'Every interview async question sits on this: chaining, error handling, and the fact that a promise is eager if the executor already ran.',
    analogy:
      'A coat-check ticket. The ticket is not the coat. Handing someone the ticket (returning a promise) does not mean the coat is ready. They attach a note (then) for when it is.',
    how: 'The executor runs immediately, synchronously, when the promise is constructed. resolve and reject settle it once. Reactions run later as microtasks. A throw inside then rejects the chain. A value returned from then fulfills the next promise. A returned promise is adopted.',
    whenToUse:
      'Use promises for a single future value: one request, one timeout you wrap, one computation a worker will post back. Use Promise.all when you need every result and fail-fast is acceptable. Use allSettled when you need a report of each.',
    whenNot:
      'Do not use a promise for a stream of clicks. That is an event or an observable. Do not chain ten thens when async/await reads as the sequence you mean. Do not swallow rejections.',
    realWorld:
      'A checkout that loads shipping and tax together wants Promise.all, and a single error surface if either fails. A dashboard of widgets wants allSettled so one 500 does not blank the page.',
    exampleTitle: 'The executor already ran',
    code: `const order = new Promise((resolve) => {
  console.log('start');
  resolve('ok');
});
order.then((value) => console.log(value));
console.log('end');`,
    exampleExplain:
      '“start” and “end” print before “ok”. Creating the promise ran the executor now. The reaction waited for a clean stack.',
    visual: {
      kind: 'steps',
      title: 'Settle once, react later',
      caption: 'The ticket is created immediately. The pickup is a microtask.',
      steps: [
        { label: 'new Promise', detail: 'Executor runs now, on the stack.' },
        { label: 'resolve', detail: 'State becomes fulfilled. It will not change again.' },
        { label: 'then', detail: 'The reaction is queued as a microtask.' },
        { label: 'Stack empty', detail: 'The reaction runs and may return another promise.' },
      ],
    },
    interviewer:
      'I ask what prints first, then what Promise.all does with a rejection, then how you would keep order. Mention that you do not cancel the siblings unless you add that yourself.',
    followUps: [
      'What is the difference between all, allSettled, race, and any?',
      'How do you turn a callback API into a promise?',
      'What is an unhandled rejection?',
    ],
    mistakes: [
      'Forgetting to return the promise inside then, so the chain looks sequential and is not.',
      'Catching an error and not rethrowing, so the UI shows success.',
      'Assuming Promise.all cancels the other requests.',
    ],
    bestPractices: [
      'Await or return every promise. No floating work.',
      'Put a boundary where errors become UI, and log the cause there.',
      'allSettled for partial failure, all when the group is one operation.',
    ],
    production: [
      'Track unhandled rejections. They are failed requests you did not design a screen for.',
      'Add AbortSignal if the user can navigate away. Promises do not cancel fetch by themselves.',
      'Timeouts are a product decision. A hung promise is a spinner that never ends.',
    ],
    senior: [
      'Say “the executor is synchronous”. It changes how people wrap old APIs.',
      'Cancellation is not part of the promise. It is a second channel, usually AbortController.',
      'Never map a list to promises and forget the await on Promise.all. You shipped a fire-and-forget fan-out.',
    ],
    variations: [
      'How do you implement Promise.all?',
      'What does .finally observe, and what does it return?',
      'How do promise reactions interact with a thrown error in an async function?',
    ],
    quiz: {
      prompt: 'When does the executor function passed to new Promise run?',
      options: [
        'As a microtask, after the current stack',
        'Immediately, when the promise is constructed',
        'On the next animation frame',
        'Only after someone calls then',
      ],
      answer: 1,
      explain:
        'The executor runs synchronously. then is what gets scheduled later. Waiting for a listener would be an observable, not a promise.',
    },
  },
  {
    id: 'js-async',
    moduleId: 'javascript',
    topic: 'Async',
    title: 'async and await',
    hook: 'await is syntax for a promise reaction. It pauses the function, not the thread.',
    difficulty: 'intermediate',
    experience: ['0-1', '1-3', '3-5'],
    companies: ['Amazon', 'Microsoft', 'Swiggy', 'Walmart', 'Google'],
    minutes: 8,
    xp: 25,
    definition:
      'An async function always returns a promise. await pauses that function until the promise settles, then resumes it as a microtask. The caller continues immediately with the returned promise.',
    why: 'It is the readable form of a chain, and it is the source of “why did the lines under await run later?” and “why did my loop wait one request at a time?”.',
    analogy:
      'You hand the coat-check ticket to a colleague (await) and go sit down. The shop does not close. You personally are waiting. Everyone else keeps working. When your name is called, you resume mid-errand.',
    how: 'Hitting await wraps the rest of the function as a continuation. The function returns its promise to the caller right then. On fulfillment, the continuation runs. A rejected promise throws at the await, which you catch with try/catch. Awaiting a non-promise wraps it as a resolved one.',
    whenToUse:
      'Use await for a sequence: create, then redirect, then toast. Use Promise.all inside an async function when the steps do not depend on each other.',
    whenNot:
      'Do not await inside a loop if the iterations are independent. You serialized the work. Do not use async for a function that must return a raw boolean to a non-promise API without the caller knowing.',
    realWorld:
      'Saving a form is sequential: validate, POST, then route. Loading the two dropdowns above the form is parallel. Mix them: await the all() of the dropdowns, then let the user submit, then await the save.',
    exampleTitle: 'Sequential on purpose',
    code: `async function save(order) {
  const res = await fetch('/api/orders', { method: 'POST', body: JSON.stringify(order) });
  if (!res.ok) throw new Error('Could not save');
  return res.json();
}`,
    exampleExplain:
      'The caller receives a promise as soon as save hits the first await. The throw becomes a rejection. Nobody has to call then unless they want to.',
    visual: {
      kind: 'steps',
      title: 'The function pauses. The thread does not.',
      caption: 'Other clicks, timers, and paints can run while this function is sitting at await.',
      steps: [
        { label: 'Call', detail: 'The async function starts on the stack.' },
        { label: 'await', detail: 'It returns a pending promise to the caller and steps aside.' },
        { label: 'Later', detail: 'The continuation is a microtask. try/catch can see a rejection.' },
        { label: 'Return', detail: 'The returned value fulfills the promise the caller already holds.' },
      ],
    },
    interviewer:
      'I ask whether await blocks the browser. Then I show a loop of awaits and ask you to parallelize it. Then I ask where the error goes if nobody awaits the caller.',
    followUps: [
      'What is returned to the caller at the moment of the first await?',
      'How do you run N requests with a concurrency limit?',
      'What happens if you await a value that is not a promise?',
    ],
    mistakes: [
      'await in a loop of independent requests.',
      'An async event handler whose rejection nobody catches.',
      'Thinking the lines after await are somehow on another thread.',
    ],
    bestPractices: [
      'try/catch around the awaits that can fail, close to the UI decision.',
      'Promise.all for independent work, a loop of await for work that must be ordered.',
      'Return the promise. Let the caller decide to await.',
    ],
    production: [
      'A forgotten await on a save is a navigation that races the request. Lint floating promises if you can.',
      'Show a pending state only around the await the user is waiting on. Nested awaits do not each need a spinner.',
      'If you disable a button until the promise settles, settle it in finally, including on throw.',
    ],
    senior: [
      '“It pauses the function” is the sentence. “It blocks JavaScript” is the wrong one.',
      'Talk about backpressure. Firing 200 awaits at once is not free just because they are concurrent.',
      'async is contagious. A function that awaits should be async, and its caller should know it returns a promise.',
    ],
    variations: [
      'How does for await...of differ from awaiting a loop?',
      'What is top-level await good for in a module?',
      'How do you convert this function back to then, and why might you?',
    ],
    quiz: {
      prompt: 'Does await stop the rest of the page from running?',
      options: [
        'Yes. JavaScript cannot do anything else until the promise fulfills.',
        'No. It pauses only this function. The thread can run other tasks.',
        'Yes, but only for fetch.',
        'No, because async functions run on a worker automatically.',
      ],
      answer: 1,
      explain:
        'The function yields. The call stack can clear, paints can happen, and other handlers can run. The continuation resumes later on the same thread.',
    },
  },
  {
    id: 'js-this',
    moduleId: 'javascript',
    topic: 'this',
    title: 'this is the call’s receiver',
    hook: 'For a normal function, this is decided by how you call it, not by where you wrote it.',
    difficulty: 'intermediate',
    experience: ['0-1', '1-3', '3-5'],
    companies: ['Amazon', 'Microsoft', 'Adobe', 'Flipkart'],
    minutes: 9,
    xp: 25,
    presetId: thisPreset.id,
    definition:
      'this is a binding set at the call. A method call obj.fn() sets this to obj. A bare call sets this to undefined in strict mode. call, apply, and bind set it explicitly. An arrow function does not get its own this. It uses the this of the enclosing scope.',
    why: 'Detached handlers, class callbacks, and “undefined is not an object” on this.save are the same bug. Interviews love it because the rule is small and the failures are real.',
    analogy:
      'this is who you mean by “I” in a sentence. It depends on who is speaking to whom right now. An arrow function is a quoted sentence: “I” still means whoever said it in the outer sentence.',
    how: 'The call expression supplies the receiver. obj.method() is a call with receiver obj. const fn = obj.method; fn() drops the receiver. Arrow functions ignore that machinery and capture the surrounding this when they are created.',
    whenToUse:
      'Use a method when the function should talk about the object. Use an arrow for a callback that should keep the surrounding this, such as a class field that is passed to a child.',
    whenNot:
      'Do not bind in render on every pass if you can use a class field arrow once. Do not use a normal function as a DOM listener and expect the component as this unless you bound it.',
    realWorld:
      'Passing a component method to an event listener detaches it. In strict mode this is undefined and this.props throws. A class-field arrow, or an explicit wrapper, keeps the instance.',
    exampleTitle: 'Same function, three calls',
    code: thisPreset.code,
    exampleExplain:
      'The method call has a receiver. The detached call does not. bind returns a new function that puts the receiver back. Play it in the playground.',
    visual: {
      kind: 'steps',
      title: 'Look at the call, then at arrows',
      caption: 'Arrows are the exception. Everything else is the call site.',
      steps: [
        { label: 'obj.fn()', detail: 'Receiver is obj.' },
        { label: 'fn()', detail: 'No receiver. Strict mode: undefined.' },
        { label: 'fn.call(obj)', detail: 'You named the receiver.' },
        { label: 'Arrow', detail: 'No new this. It closed over the outer one.' },
      ],
    },
    interviewer:
      'I write the three calls and ask you to predict them. Then I ask how an arrow is different. I do not need the spec’s Reference type. I need the prediction.',
    followUps: [
      'What does bind return?',
      'How does this work inside a class constructor?',
      'What is this inside an event listener on a DOM node?',
    ],
    mistakes: [
      'Thinking this is lexical for every function.',
      'Extracting a method and calling it later without bind.',
      'Using an arrow as a method and then wondering why this is not the object.',
    ],
    bestPractices: [
      'Prefer explicit arguments over this when the function is a free utility.',
      'If you need this, keep the call in method form or bind once.',
      'In classes, arrow fields for callbacks you hand away. Methods for everything else.',
    ],
    production: [
      'A stack trace of “cannot read properties of undefined” at this.something is almost always a detached method.',
      'Frameworks bind component methods, or they use arrows, so you stop seeing this. Know which one yours does.',
      'Do not bind() inside a hot pointer move. You allocate a function per event.',
    ],
    senior: [
      'Give the rule in one breath, then the arrow exception, then a UI bug. That is the whole answer.',
      'Mention strict mode. Sloppy global this is a legacy story. Modules are strict.',
      'If you reach for self = this, you are writing 2014. An arrow or a parameter is clearer.',
    ],
    variations: [
      'What is this in a derived class before super()?',
      'How does this behave in a getter?',
      'What does an arrow defined in an object literal capture?',
    ],
    quiz: {
      prompt: 'In a module, you copy obj.save to a variable and call the variable. What is this inside save?',
      options: [
        'obj',
        'undefined',
        'the global object',
        'the variable’s name',
      ],
      answer: 1,
      explain:
        'Modules are strict. A bare call has no receiver, so this is undefined. The function did not remember obj.',
    },
  },
  {
    id: 'js-prototype',
    moduleId: 'javascript',
    topic: 'Prototypes',
    title: 'Prototypes',
    hook: 'Objects delegate. If the property is not on the object, lookup walks the prototype chain.',
    difficulty: 'advanced',
    experience: ['1-3', '3-5'],
    companies: ['Google', 'Microsoft', 'Amazon'],
    minutes: 9,
    xp: 25,
    definition:
      'Every ordinary object has an internal prototype. Property reads walk the object, then its prototype, then that prototype’s prototype, until null. Methods usually live on the prototype so instances share one function.',
    why: 'Classes are syntax for constructor plus prototype. “Where does this method live?” and “why did my override not work?” are prototype questions.',
    analogy:
      'A prototype is a shared noticeboard behind each desk. If the note is not on your desk, you check the board. Changing the board changes what every desk sees, unless a desk already pinned its own note on top.',
    how: 'obj.method looks for method on obj. Missing, it looks on Object.getPrototypeOf(obj). A class method is installed on Constructor.prototype. Instances created with new have that prototype. Shadowing is an own property that hides the shared one. Writes normally create an own property. They do not mutate the prototype.',
    whenToUse:
      'Use classes or prototypes when many objects should share behavior. Use Object.create when you intentionally want a delegate. Use a Map when you wanted a dictionary, not an object with a chain.',
    whenNot:
      'Do not use a prototype chain as a place to store per-instance state. Do not mutate Object.prototype. Do not use for...in and assume you only see own keys.',
    realWorld:
      'A bug where every model suddenly has a method you added to the prototype is a shared-noticeboard bug. Patching a library prototype to fix one screen leaks into every screen.',
    exampleTitle: 'Shared method, own field',
    code: `class Tray {
  items = [];
  add(item) { this.items.push(item); }
}
const a = new Tray();
const b = new Tray();
a.add('pen');
console.log(b.items.length);`,
    exampleExplain:
      'add lives once, on Tray.prototype. items is an own property because it is a class field, initialized per instance. b.items.length is 0. If items had been on the prototype, both trays would share one array.',
    visual: {
      kind: 'prototype',
      title: 'Look on the desk, then the board',
      caption: 'The method is shared. The array must not be.',
      steps: [
        { label: 'instance', detail: 'Own fields: items.' },
        { label: 'Tray.prototype', detail: 'Shared methods: add.' },
        { label: 'Object.prototype', detail: 'toString and the usual object methods.' },
        { label: 'null', detail: 'The walk stops. The property is missing.' },
      ],
    },
    interviewer:
      'I ask where a class method is stored, and what happens if the field is on the prototype by mistake. I want the shared array bug described without prompting.',
    followUps: [
      'What is the difference between an own property and an inherited one?',
      'What does new do, in three steps?',
      'How is a class different from a factory that returns closures?',
    ],
    mistakes: [
      'Putting mutable state on the prototype.',
      'Forgetting new, so this is wrong and nothing useful is returned.',
      'Mutating a built-in prototype “just for this feature”.',
    ],
    bestPractices: [
      'Instance state on the instance. Behavior on the prototype or in the module.',
      'hasOwn or Object.hasOwn when you mean own keys.',
      'Prefer a Map to an object if the keys are data.',
    ],
    production: [
      'A polyfill that writes to a prototype needs a check and a comment. It is global behavior.',
      'Structured clone and JSON do not keep the prototype. The other side gets a plain object. Map class instances back on purpose.',
      'Performance: megamorphic prototype walks show up in hot code. It is rare. Measure before you flatten a hierarchy for speed.',
    ],
    senior: [
      'Say “read walks, write usually shadows”. That one line fixes a lot of wrong mental models.',
      'Composition over a deep class tree. Prototypes are not an invitation to six levels.',
      'Know that private fields are not prototype properties. They do not show up in the walk people expect.',
    ],
    variations: [
      'What does Object.create(null) change?',
      'How do getters on the prototype behave on read?',
      'What is the prototype of an arrow function versus a class?',
    ],
    quiz: {
      prompt: 'Where does a class method live?',
      options: [
        'Copied onto every instance',
        'On the constructor’s prototype, shared by instances',
        'On the global object',
        'Inside the instance’s closure only',
      ],
      answer: 1,
      explain:
        'Instances delegate to Constructor.prototype, where the methods were installed. Own properties are the fields and anything you assigned later.',
    },
  },
  {
    id: 'js-memory',
    moduleId: 'javascript',
    topic: 'Memory',
    title: 'Memory and leaks you can explain',
    hook: 'Garbage collection drops values nobody can reach. A leak is a reference you forgot you were holding.',
    difficulty: 'advanced',
    experience: ['1-3', '3-5'],
    companies: ['Google', 'Amazon', 'Adobe', 'Microsoft'],
    minutes: 8,
    xp: 25,
    definition:
      'The heap stores objects. The stack stores the current frames. A value stays alive while a root — a global, a running frame, or something those reach — can reach it. Garbage collection reclaims the rest.',
    why: 'Single-page apps live a long time. A listener, a timer, or a cache that keeps a detached DOM node will grow until the tab falls over. Interviews ask because production asks.',
    analogy:
      'A coat is thrown away only if nobody still has a ticket, a photo, or a hand on it. The leak is the extra photo you forgot in a drawer. The coat looks unused. It is still reachable.',
    how: 'Mark-and-sweep, in spirit: start from roots, mark everything reachable, sweep the rest. Closures, event listeners, timers, Maps, and detached DOM nodes are the usual roots people forget. Removing a node from the document does not free it if your array still points at it.',
    whenToUse:
      'Use this model when a page gets slower the longer it stays open, or when a heap snapshot shows the same component retained after navigation.',
    whenNot:
      'Do not micro-optimize allocations before you have a snapshot. Creating short-lived objects is normal. The collector expects them.',
    realWorld:
      'An Angular or React page that subscribes to a stream in a component and never unsubscribes will keep the component, and everything it closed over, for the life of the stream. takeUntilDestroyed or an abort on destroy is the ticket you throw away.',
    exampleTitle: 'The node left the document and stayed in the array',
    code: `const cache = [];
function remember(node) {
  cache.push(node);
}
remember(document.createElement('div'));`,
    exampleExplain:
      'The div is not in the document. It is still reachable from cache, which is reachable from the module. It will not be collected.',
    visual: {
      kind: 'memory',
      title: 'Reachable means alive',
      caption: 'Detached is not the same as collectable.',
      steps: [
        { label: 'Root', detail: 'Module scope, globals, and the current stack.' },
        { label: 'Closure', detail: 'A live function keeps its backpack.' },
        { label: 'Listener', detail: 'A node keeps its listeners. A listener may keep the node.' },
        { label: 'Timer', detail: 'setInterval is a root until you clear it.' },
      ],
    },
    interviewer:
      'I ask what makes an object collectible, then I ask for two SPA leaks you have fixed or would look for. I want listeners, timers, or caches, not “I set it to null just in case”.',
    followUps: [
      'What is the difference between a memory leak and a large but legitimate cache?',
      'How do you confirm a leak in devtools?',
      'What does a WeakMap let you do?',
    ],
    mistakes: [
      'Assuming removeChild frees the node.',
      'An unbounded cache keyed by objects that keep growing.',
      'setInterval in a component with no clear on destroy.',
    ],
    bestPractices: [
      'Subscribe and unsubscribe in the same component.',
      'Cap caches. A cache without a max size is a leak with a friendly name.',
      'WeakMap when the key’s life should not be extended by the metadata.',
    ],
    production: [
      'Take a heap snapshot, navigate, snapshot again, and compare retained detached DOM.',
      'Logging entire props or responses inside a long-lived array is a leak you added for debugging.',
      'Workers have their own heaps. Terminating the worker drops them. Forgetting to terminate does not.',
    ],
    senior: [
      'Talk about roots and reachability. “GC cleans unused variables” is too vague if the variable is a forgotten listener.',
      'A senior also says when not to care: short pages, small objects, no evidence.',
      'Weak references are a tool for caches, not a default. They make lifetime harder to explain.',
    ],
    variations: [
      'How can a closure keep a DOM node alive?',
      'What is a detached DOM node in a snapshot?',
      'How do you leak memory with a Map of callbacks?',
    ],
    quiz: {
      prompt: 'You remove a div from the document, but an array in a module still holds it. Can it be garbage-collected?',
      options: [
        'Yes, because it is detached.',
        'No, because the array is still a path from a root.',
        'Yes, if you set its text to empty.',
        'Only after a timeout.',
      ],
      answer: 1,
      explain:
        'Detached means it is not in the document. Collection requires that no root can reach it. The module array can.',
    },
  },
  {
    id: 'js-es6',
    moduleId: 'javascript',
    topic: 'ES6+',
    title: 'Modern syntax that shows up in interviews',
    hook: 'The new syntax is mostly a clearer way to say scope, objects, and async. Know what it desugars to.',
    difficulty: 'beginner',
    experience: ['0-1', '1-3', '3-5'],
    companies: ['Walmart', 'Swiggy', 'Zomato', 'Flipkart', 'Microsoft'],
    minutes: 8,
    xp: 25,
    definition:
      'Modern JavaScript adds block scope, destructuring, modules, classes, promises, optional chaining, nullish coalescing, and private fields. Each one maps to a rule you can already explain.',
    why: 'Interviews use the syntax as shorthand. You get asked what ?. does, what ?? does that || does not, and whether a default parameter changes arguments.',
    analogy:
      'It is new signage in a building you already know. Optional chaining is a hallway that ends quietly instead of throwing a door at you. ?? is a sign that treats 0 as a real room number, not as “missing”.',
    how: 'a?.b reads a, and stops as undefined if a is null or undefined, otherwise reads b. a ?? b uses b only when a is null or undefined, not when a is 0 or "". Modules are files with their own scope and live bindings. Destructuring is a pattern on the right-hand value after it is evaluated.',
    whenToUse:
      'Use ?. on boundaries you do not control, such as an API field that may be absent. Use ?? when 0 or empty string are valid. Use modules always.',
    whenNot:
      'Do not sprinkle ?. so deeply that a bug becomes a silent undefined. Do not use || to default a number that might be 0. Do not destructure a value you have not checked if a missing shape should be loud.',
    realWorld:
      'A price of 0 must render. value || "—" turns a free item into a dash. value ?? "—" keeps the zero. That bug ships in every commerce UI once.',
    exampleTitle: 'Zero is a value',
    code: `const price = 0;
console.log(price || 'missing');
console.log(price ?? 'missing');
console.log(order?.buyer?.city);`,
    exampleExplain:
      '|| treats 0 as missing. ?? does not. Optional chaining on order stops safely if order or buyer is nullish, and it does not catch a typo further than you chained.',
    visual: {
      kind: 'compare',
      title: 'Two defaults, different holes',
      caption: 'Pick the operator based on which values are real.',
      left: {
        title: '||',
        points: ['Replaces any falsy value', '0, "", and false count as missing', 'Fine for strings that cannot be empty'],
      },
      right: {
        title: '??',
        points: ['Replaces only null and undefined', 'Keeps 0 and ""', 'The one you want for numbers'],
      },
    },
    interviewer:
      'I ask for the output of 0 ?? 1 versus 0 || 1, then a short optional chain. I am checking that modern syntax did not make the values fuzzy.',
    followUps: [
      'What is a live binding in an ES module?',
      'How is a default parameter evaluated?',
      'What do private fields not show up as?',
    ],
    mistakes: [
      'Using || for numeric defaults.',
      'Optional chaining past a required field, hiding a contract break.',
      'Destructuring undefined props with no default and a confused error.',
    ],
    bestPractices: [
      '?? for nullish defaults, || only when every falsy value means “absent”.',
      'Destructure at the edge of a function, with defaults.',
      'Modules and named exports. Default exports only when there is truly one thing.',
    ],
    production: [
      'A silent ?. on a required API field turns an outage into blank UI. Log when a required shape is missing.',
      'Do not transpile away your ability to read the bundle. Ship browsers that can run your syntax, or know what the output looks like.',
      'Private fields are not “secure”. They are a language boundary. The network still sees the JSON.',
    ],
    senior: [
      'Syntax is not seniority. Knowing when ?. hides a bug is.',
      'I like a candidate who rewrites a clever chain as two boring lines when the next reader will suffer.',
      'Map, Set, and structuredClone belong in this answer as much as arrows do.',
    ],
    variations: [
      'What does structuredClone preserve that JSON does not?',
      'How does optional call a?.() work?',
      'What is the difference between a Map and an object for string keys you do not control?',
    ],
    quiz: {
      prompt: 'A product price is 0. Which expression shows 0 instead of the fallback?',
      options: ['price || "—"', 'price ?? "—"', 'price ? price : "—"', 'Boolean(price) && price'],
      answer: 1,
      explain:
        '?? only falls through for null or undefined. || and a truthiness check both treat 0 as missing.',
    },
  },
];

import { Preset } from '../app/core/models';

export const eventLoopPreset: Preset = {
  id: 'event-loop',
  name: 'Event loop',
  blurb: 'Sync logs, a promise, and a timeout. Say the order before you run it.',
  mode: 'console',
  code: `console.log('1 sync');
setTimeout(() => console.log('4 timeout'), 0);
Promise.resolve().then(() => console.log('3 promise'));
console.log('2 sync');`,
  steps: [
    {
      line: 1,
      say: 'The script is on the call stack. This log runs now.',
      memory: 'Output: 1 sync. Stack: script.',
    },
    {
      line: 2,
      say: 'setTimeout registers a macrotask. The callback does not run yet, even with a delay of 0.',
      memory: 'Macrotask queue: timeout callback.',
    },
    {
      line: 3,
      say: 'then registers a microtask. Microtasks wait until the current stack is empty, and they run before timers.',
      memory: 'Microtask queue: promise reaction.',
    },
    {
      line: 4,
      say: 'The second log runs immediately. Then the stack goes empty.',
      memory: 'Output: 1 sync, 2 sync.',
    },
    {
      line: 3,
      say: 'The microtask flushes next. The promise log prints before the timer.',
      memory: 'Output adds 3 promise. Microtask queue empty.',
    },
    {
      line: 2,
      say: 'Only now does the browser run the timer callback.',
      memory: 'Output adds 4 timeout.',
    },
  ],
};

export const closurePreset: Preset = {
  id: 'closure',
  name: 'Closures',
  blurb: 'Two counters. One function shape. Two private variables.',
  mode: 'console',
  code: `function makeCounter() {
  let count = 0;
  return () => ++count;
}
const a = makeCounter();
const b = makeCounter();
console.log(a(), a(), b());`,
  steps: [
    {
      line: 1,
      say: 'makeCounter is created. Calling it later is what makes the backpack.',
      memory: 'No count exists yet.',
    },
    {
      line: 5,
      say: 'The first call creates count = 0 and returns a function that still points at that count.',
      memory: 'Heap: count A = 0. The frame can finish; the variable stays.',
    },
    {
      line: 6,
      say: 'The second call creates a different count. Closures do not share variables unless they closed over the same one.',
      memory: 'Heap: count A = 0, count B = 0.',
    },
    {
      line: 7,
      say: 'a() increments A to 1, a() increments A to 2, b() increments B to 1.',
      memory: 'Output: 1, 2, 1.',
    },
  ],
};

export const thisPreset: Preset = {
  id: 'this-keyword',
  name: 'this',
  blurb: 'The receiver is decided at the call, not at the declaration.',
  mode: 'console',
  code: `const user = {
  name: 'Asha',
  say() {
    return this ? this.name : 'no receiver';
  },
};
const detached = user.say;
console.log('method', user.say());
console.log('detached', detached());
console.log('bound', user.say.bind(user)());`,
  steps: [
    {
      line: 1,
      say: 'The object stores the function. It does not freeze this.',
      memory: 'user.say is a function value.',
    },
    {
      line: 8,
      say: 'user.say() sets the receiver to user. this.name is Asha.',
      memory: 'Output: method Asha.',
    },
    {
      line: 9,
      say: 'The function was pulled off the object. In strict mode this is undefined, so the guard returns "no receiver".',
      memory: 'Output: detached no receiver.',
    },
    {
      line: 10,
      say: 'bind creates a new function whose receiver is locked to user.',
      memory: 'Output: bound Asha.',
    },
  ],
};

export const debouncePreset: Preset = {
  id: 'debounce',
  name: 'Debounce',
  blurb: 'Three calls, one save. The timer is the feature.',
  mode: 'console',
  code: `function debounce(fn, wait) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), wait);
  };
}
let calls = 0;
const save = debounce(() => {
  calls += 1;
  console.log('saved', calls);
}, 40);
save();
save();
save();
console.log('scheduled once');`,
  steps: [
    {
      line: 1,
      say: 'debounce closes over timer. Every returned function shares that one timer slot.',
      memory: 'timer is undefined until the first call.',
    },
    {
      line: 14,
      say: 'The first save schedules work. The next two cancel it and schedule again.',
      memory: 'Only the last timer remains.',
    },
    {
      line: 17,
      say: 'This log runs now, on the stack. The save has not happened.',
      memory: 'Output: scheduled once.',
    },
    {
      line: 11,
      say: 'After the wait, one callback runs. calls is 1, not 3.',
      memory: 'Output: saved 1.',
    },
  ],
};

export const flattenPreset: Preset = {
  id: 'flatten',
  name: 'Flatten',
  blurb: 'Nested arrays, one walk, order preserved.',
  mode: 'console',
  code: `function flatten(list) {
  const out = [];
  for (const item of list) {
    if (Array.isArray(item)) out.push(...flatten(item));
    else out.push(item);
  }
  return out;
}
console.log(flatten([1, [2, [3]], 4]));`,
  steps: [
    {
      line: 1,
      say: 'Each call gets its own out array. Recursion is just another call with a smaller list.',
      memory: 'Stack will grow with nesting, not with length alone.',
    },
    {
      line: 4,
      say: 'A nested array is flattened first, then spread into the parent result. Order stays left to right.',
      memory: 'Innermost [3] returns [3], then [2, 3], then the outer list.',
    },
    {
      line: 9,
      say: 'Numbers pass through. The final list is flat.',
      memory: 'Output: [1, 2, 3, 4].',
    },
  ],
};

export const promiseAllPreset: Preset = {
  id: 'promise-all',
  name: 'Promise.all',
  blurb: 'Wait for every job, keep the original order.',
  mode: 'console',
  code: `function promiseAll(items) {
  return new Promise((resolve, reject) => {
    const results = [];
    let left = items.length;
    if (left === 0) resolve([]);
    items.forEach((item, index) => {
      Promise.resolve(item).then((value) => {
        results[index] = value;
        left -= 1;
        if (left === 0) resolve(results);
      }, reject);
    });
  });
}
promiseAll([Promise.resolve('a'), 'b']).then((value) => console.log(value));`,
  steps: [
    {
      line: 3,
      say: 'results is filled by index, not by push. A later promise can resolve first without scrambling order.',
      memory: 'results slots: empty, empty.',
    },
    {
      line: 7,
      say: 'Promise.resolve lets plain values sit beside real promises.',
      memory: 'Both items become promises.',
    },
    {
      line: 8,
      say: 'Whichever finishes first writes its own index. left counts completions.',
      memory: 'When left hits 0, resolve once.',
    },
    {
      line: 11,
      say: 'A rejection rejects the outer promise. This version does not cancel the other jobs.',
      memory: 'Say that limitation out loud. Interviewers listen for it.',
    },
  ],
};

export const curryPreset: Preset = {
  id: 'curry',
  name: 'Curry',
  blurb: 'Collect arguments until the original function has enough.',
  mode: 'console',
  code: `function curry(fn) {
  return function curried(...args) {
    if (args.length >= fn.length) return fn(...args);
    return (...next) => curried(...args, ...next);
  };
}
function add(a, b, c) {
  return a + b + c;
}
console.log(curry(add)(1)(2)(3));`,
  steps: [
    {
      line: 2,
      say: 'curried closes over the arguments gathered so far.',
      memory: 'fn.length is 3 because add has three parameters.',
    },
    {
      line: 4,
      say: 'Too few arguments returns another function, it does not call add yet.',
      memory: 'After (1) and (2), args is still short.',
    },
    {
      line: 10,
      say: 'The third call crosses the length check and add runs.',
      memory: 'Output: 6.',
    },
  ],
};

export const domPreset: Preset = {
  id: 'dom-button',
  name: 'DOM + closure',
  blurb: 'A button that remembers its count. Click it in the preview.',
  mode: 'dom',
  code: `const button = document.createElement('button');
button.textContent = 'Clicks: 0';
let count = 0;
button.addEventListener('click', () => {
  count += 1;
  button.textContent = 'Clicks: ' + count;
});
document.body.append(button);`,
  steps: [
    {
      line: 1,
      say: 'The button is a DOM node. It is not on the page until something appends it.',
      memory: 'Heap: one button element.',
    },
    {
      line: 3,
      say: 'count lives outside the listener. The listener closes over it.',
      memory: 'count = 0, still reachable after this script ends.',
    },
    {
      line: 8,
      say: 'Appending the node makes it paintable. Clicks later call the same listener.',
      memory: 'Each click reads and writes the same count.',
    },
  ],
};

export const PRESETS: Preset[] = [
  eventLoopPreset,
  closurePreset,
  thisPreset,
  debouncePreset,
  flattenPreset,
  promiseAllPreset,
  curryPreset,
  domPreset,
];

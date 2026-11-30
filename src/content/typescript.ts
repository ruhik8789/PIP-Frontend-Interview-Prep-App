import { Lesson } from '../app/core/models';

export const TS_LESSONS: Lesson[] = [
  {
    id: 'ts-types',
    moduleId: 'typescript',
    topic: 'Types',
    title: 'Types and interfaces',
    hook: 'A type is a description of values you allow. It disappears at runtime. The checks happen before the code ships.',
    difficulty: 'beginner',
    experience: ['0-1', '1-3', '3-5'],
    companies: ['Microsoft', 'Amazon', 'Walmart', 'Atlassian'],
    minutes: 8,
    xp: 25,
    definition:
      'TypeScript checks that values match the shapes you declared. Interfaces and type aliases can both name an object shape. Interfaces merge. Type aliases can name unions, tuples, and mapped forms more directly.',
    why: 'A UI state with three illegal combinations will compile into a bug. A union that only allows the legal ones moves the bug to the editor, where it is cheap.',
    analogy:
      'An interface is a form the front desk accepts. A type alias is the same form, plus the ability to say “either this form or that one”. Neither form is still in the visitor’s pocket when they walk in. Runtime is the building. The form was checked at the door.',
    how: 'The compiler erases the types and emits JavaScript. There is no interface left to inspect. If you need a check at runtime — an API response, a form, a message — you write a function that narrows, or a schema. The type and the runtime check should agree.',
    whenToUse:
      'Use an interface for an object other modules implement or extend. Use a type alias for a union, a function shape, or a mapped utility. Use a discriminated union for UI state.',
    whenNot:
      'Do not use any to silence a shape you do not understand. Do not use a type assertion (as) to “make it compile” on a server payload. Do not expect typeof on an interface.',
    realWorld:
      'A request state is not a bag of optional fields. It is { status: "idle" } | { status: "loading" } | { status: "error"; error: string } | { status: "ready"; data: Order }. The compiler then refuses to read data while loading.',
    exampleTitle: 'Make the illegal state unrepresentable',
    code: `type OrdersState =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'ready'; orders: Order[] };

function title(state: OrdersState) {
  if (state.status === 'ready') return String(state.orders.length);
  return state.status;
}`,
    exampleExplain:
      'After the status check, orders exists. In the other branches it does not. You did not use a cast. The union did the work.',
    visual: {
      kind: 'compare',
      title: 'Interface or alias',
      caption: 'You can describe most objects with either. Pick for the feature you need.',
      left: {
        title: 'interface',
        points: ['Object shapes', 'Declaration merging', 'Easy to extend'],
      },
      right: {
        title: 'type',
        points: ['Unions and tuples', 'Mapped types', 'A name for any type'],
      },
    },
    interviewer:
      'I ask interface versus type, then I ask you to model a screen that is loading or ready. If you reach for optional fields and an any, we stay on this question.',
    followUps: [
      'What is structural typing?',
      'What does as const do on a route table?',
      'Why is a type assertion different from a check?',
    ],
    mistakes: [
      'any on a JSON response.',
      'Optional fields that can be combined into nonsense.',
      'Casting in a submit handler instead of narrowing.',
    ],
    bestPractices: [
      'Unions for state machines.',
      'unknown at boundaries, then narrow.',
      'Share the type between the template and the loader.',
    ],
    production: [
      'Generated types from an OpenAPI spec beat hand-copied interfaces that drift.',
      'A cast is a comment that says “trust me”. Review them like risky code.',
      'strict, strictNullChecks, and no implicit any. Turn them on before the codebase is large.',
    ],
    senior: [
      'The point of the type is the states you can no longer represent.',
      'I would rather see a small union than a clever conditional type nobody can read.',
      'Tell me where the type is a lie because the runtime did not check it.',
    ],
    variations: [
      'What is the difference between unknown and any?',
      'How does satisfies differ from a variable annotation?',
      'When do excess property checks fire?',
    ],
    quiz: {
      prompt: 'You need a value that is either a loading flag or a list of orders, never both and never neither. What fits?',
      options: [
        'An interface with optional orders and optional loading',
        'A discriminated union on status',
        'any, and a comment',
        'A type assertion at the call site',
      ],
      answer: 1,
      explain:
        'A discriminated union makes the illegal combinations unrepresentable. Optional fields still allow { loading: true, orders: [] } and {}.',
    },
  },
  {
    id: 'ts-generics',
    moduleId: 'typescript',
    topic: 'Generics',
    title: 'Generics',
    hook: 'A generic is a type with a hole. The caller fills the hole. The function promises to keep the relationship.',
    difficulty: 'intermediate',
    experience: ['1-3', '3-5'],
    companies: ['Microsoft', 'Google', 'Amazon', 'Atlassian'],
    minutes: 8,
    xp: 25,
    definition:
      'A generic function or type takes a type parameter. It lets you say “I return the same type you gave me” without naming that type in advance.',
    why: 'Without generics, a reusable helper returns any or a wide union, and every caller casts. With them, a pick function returns the field’s type.',
    analogy:
      'A labeled box. The function says “whatever you put in, I hand the same kind back”. It does not need to know whether you packed tea or screws. It needs to not swap them.',
    how: 'You declare <T> and use T in the parameters and the return type. The compiler infers T from the arguments most of the time. Constraints (T extends { id: string }) limit what can fill the hole. Defaults exist for when the caller omits it.',
    whenToUse: 'Use a generic when the output type depends on the input type: identity, list helpers, component state, a typed event emitter.',
    whenNot:
      'Do not genericize a function that always returns void and does not relate types. A needless <T> is noise. Do not use a generic to avoid writing two clear overloads.',
    realWorld:
      'A design-system list component that takes items: T[] and a track function (item: T) => string keeps the template honest. The click callback receives T, not any.',
    exampleTitle: 'Keep the element type',
    code: `function first<T>(items: readonly T[]): T | undefined {
  return items[0];
}
const id = first([{ id: 'a' }, { id: 'b' }])?.id;`,
    exampleExplain:
      'T is inferred as { id: string }. id is string | undefined. Nobody wrote that type at the call.',
    visual: {
      kind: 'steps',
      title: 'The hole gets filled at the call',
      caption: 'Inference is the feature. Writing the type argument by hand is the exception.',
      steps: [
        { label: 'Declare', detail: '<T> names the hole.' },
        { label: 'Relate', detail: 'Use T in an argument and the return.' },
        { label: 'Constrain', detail: 'extends limits the hole when you need a field.' },
        { label: 'Infer', detail: 'The call fills T. The return narrows with it.' },
      ],
    },
    interviewer:
      'I ask you to type a function that wraps a value in { value: T }. Then I add a constraint. I am watching whether you reach for any halfway through.',
    followUps: [
      'When does inference fail and need a type argument?',
      'What is a generic constraint?',
      'How do you type a React or Angular children slot without generics theater?',
    ],
    mistakes: [
      'Returning T but accepting any inside the function, which lies.',
      'Constraints so wide they are T extends object and then a cast.',
      'Two type parameters that are always the same. Use one.',
    ],
    bestPractices: [
      'Name the parameter after its role if T is unclear: TItem, TError.',
      'Put the constraint where the function actually uses the field.',
      'Prefer inference. Write the argument when inference grabs the wrong union.',
    ],
    production: [
      'A public helper’s generic signature is API. Changing it breaks callers in confusing ways.',
      'If the generic leaks into every call site as an error novel, the abstraction is wrong.',
      'Test the types with a snippet that should fail. A type that accepts everything tests nothing.',
    ],
    senior: [
      'Generics are for relationships between types, not for looking advanced.',
      'I trust a candidate who deletes a generic and writes two functions when that is clearer.',
      'Know keyof and T[K] well enough to type a get(obj, key) without asserting.',
    ],
    variations: [
      'Type a function that returns a property given a key.',
      'What does a generic default buy you?',
      'How do conditional types use a generic?',
    ],
    quiz: {
      prompt: 'Why give first<T>() a type parameter instead of returning any?',
      options: [
        'So the function runs faster.',
        'So the caller keeps the element type without a cast.',
        'Because interfaces cannot be returned.',
        'So the value exists at runtime as T.',
      ],
      answer: 1,
      explain:
        'T relates the array’s element type to the return type. any would drop that relationship. T is erased at runtime.',
    },
  },
  {
    id: 'ts-utility',
    moduleId: 'typescript',
    topic: 'Utility types',
    title: 'Utility types',
    hook: 'Partial, Pick, Omit, and Record are small functions from types to types. Use them when the new type is a view of an old one.',
    difficulty: 'intermediate',
    experience: ['1-3', '3-5'],
    companies: ['Microsoft', 'Amazon', 'Walmart', 'Adobe'],
    minutes: 7,
    xp: 25,
    definition:
      'Utility types transform existing types. Partial<T> makes every field optional. Pick and Omit choose fields. Record<K, V> is an object with keys K and values V. ReturnType and Parameters read a function’s shape.',
    why: 'A form’s draft and the server’s entity are related. Deriving one from the other means a new field is added once, not in three hand-copied interfaces.',
    analogy:
      'The entity is a full passport. Partial is the same passport with every box allowed to be blank, which is a draft, not a person you can board. Pick is a photocopy of only the pages border control asked for.',
    how: 'They are mapped and conditional types in the standard library. Partial is { [K in keyof T]?: T[K] }. Assignability still flows structurally. A Partial<User> is not a User until the missing fields exist.',
    whenToUse: 'Use them for drafts, patches, public projections, and maps keyed by a union of routes or statuses.',
    whenNot:
      'Do not Partial a type and pass it where a full entity is required. Do not Omit as a way to fake private fields. Do not build a tower of utilities a teammate must expand in their head.',
    realWorld:
      'A PATCH body is Partial<Pick<Order, "address" | "note">>. The client cannot accidentally send id or status just because those fields exist on the entity.',
    exampleTitle: 'A patch that cannot smuggle status',
    code: `type OrderPatch = Partial<Pick<Order, 'address' | 'note'>>;
const patch: OrderPatch = { note: 'Leave at the door' };`,
    exampleExplain:
      'Pick chooses the editable fields. Partial allows a patch with only one of them. status is not in the type, so it is not in the payload unless someone asserts.',
    visual: {
      kind: 'compare',
      title: 'A view of a type, not a new idea',
      caption: 'If the utility chain needs a comment longer than the type, write a named interface.',
      left: {
        title: 'Derive',
        points: ['Patch types', 'Public projections', 'Maps of a union'],
      },
      right: {
        title: 'Write it out',
        points: ['The core domain entity', 'A union teammates must read daily', 'Anything with different docs per field'],
      },
    },
    interviewer:
      'I ask you to type a patch. I also ask what Partial does not do at runtime. It does not skip undefined fields in JSON by itself. You still filter the body.',
    followUps: [
      'What is the difference between Record<string, User> and a Map?',
      'How do you get the return type of a function?',
      'What does Readonly change for an array field?',
    ],
    mistakes: [
      'Thinking Partial validates the draft.',
      'Record<string, any> as a typed escape hatch. It is barely a type.',
      'Omit to hide a secret. The field is gone from the type and still on the object.',
    ],
    bestPractices: [
      'Name the derived type after its job: OrderPatch, PublicUser.',
      'Keep one entity type as the source.',
      'Use a schema if the wire format must be checked, not only the compile.',
    ],
    production: [
      'A Partial sent straight to the API will include keys whose values are undefined if you spread a form. Decide whether undefined clears a field.',
      'Generated clients already have these utilities. Do not wrap them again.',
      'Readonly is a compile-time fence. Object.freeze is the runtime one, and you rarely need it.',
    ],
    senior: [
      'Utility types are good servants. A file that is only Pick<Omit<Partial<...>>> is a design smell.',
      'I want to hear that types are erased, so the PATCH still needs a serializer.',
      'Know Required and NonNullable exist so you do not rewrite them badly.',
    ],
    variations: [
      'How would you type a dictionary of feature flags?',
      'What is the difference between optional and undefined in a mapped type?',
      'How does Extract differ from Pick?',
    ],
    quiz: {
      prompt: 'You have a full Order and want a body that may include address, note, or both, and nothing else. Which type matches?',
      options: [
        'Partial<Order>',
        'Partial<Pick<Order, "address" | "note">>',
        'Omit<Order, "address">',
        'Record<string, string>',
      ],
      answer: 1,
      explain:
        'Pick limits the keys. Partial makes them optional. Partial<Order> still allows every field, including ones the client must not patch.',
    },
  },
  {
    id: 'ts-guards',
    moduleId: 'typescript',
    topic: 'Narrowing',
    title: 'Narrowing and type guards',
    hook: 'A check that the compiler understands changes the type on the other side of the if. That is narrowing.',
    difficulty: 'intermediate',
    experience: ['1-3', '3-5'],
    companies: ['Microsoft', 'Amazon', 'Google', 'Walmart'],
    minutes: 8,
    xp: 25,
    definition:
      'Narrowing is TypeScript refining a union because of a check: typeof, in, equality on a discriminant, or a function whose return type is a type predicate, value is User.',
    why: 'Boundaries produce unknown or wide unions. Guards are how you enter the program without a cast. Interviews ask because API data is the real world.',
    analogy:
      'A bouncer checking an ID. After the check, the room can treat the person as a guest, not as “someone”. A type predicate is a bouncer the compiler trusts because you promised the stamp means something.',
    how: 'If you write if (state.status === "ready"), the branch narrows the union. A custom guard is a function (value): value is Cat => boolean. In the true branch, value is a Cat. The compiler does not re-check your function. If you lie, the lie spreads.',
    whenToUse: 'Use a guard at the edge: JSON, postMessage, form values, feature flags. Use discriminants for your own state so you rarely need a custom guard.',
    whenNot:
      'Do not write a predicate that only checks one field and then treats the object as the whole entity. Do not cast because the guard felt hard. The hardness is the point.',
    realWorld:
      'A websocket message is unknown. A guard checks type === "order.updated" and the presence of an id before the reducer accepts it. A bad message is logged and dropped, not asserted.',
    exampleTitle: 'Trust the branch, not a cast',
    code: `function isOrder(value: unknown): value is { id: string } {
  return typeof value === 'object' && value !== null && 'id' in value && typeof value.id === 'string';
}`,
    exampleExplain:
      'unknown has no fields. After isOrder(value) is true, value.id is a string. The predicate is only as honest as the checks inside it.',
    visual: {
      kind: 'steps',
      title: 'From unknown to a shape',
      caption: 'Each check deletes possibilities. A cast deletes the compiler instead.',
      steps: [
        { label: 'unknown', detail: 'The boundary. No property access yet.' },
        { label: 'typeof / in', detail: 'Built-in checks the compiler already believes.' },
        { label: 'Discriminant', detail: 'status === "ready" narrows your own unions.' },
        { label: 'Predicate', detail: 'A named function for a check you will reuse.' },
      ],
    },
    interviewer:
      'I give you unknown and ask you to read a field safely. I want a guard or a series of checks. as Order is the answer we talk about as a risk.',
    followUps: [
      'What is a discriminated union?',
      'How do assertion functions differ from predicates?',
      'What does in narrow that typeof does not?',
    ],
    mistakes: [
      'A predicate that returns true without checking.',
      'Checking a field’s truthiness and calling it validation.',
      'Narrowing a copy and then using the original.',
    ],
    bestPractices: [
      'Parse at the edge, once. The inside of the app uses the narrow type.',
      'Prefer discriminants over a pile of optional fields.',
      'Share guards with tests that pass bad objects.',
    ],
    production: [
      'A schema library (Zod, Valibot, or the platform’s) is a guard with an error report. Hand-rolled predicates drift.',
      'Log the dropped message. A silent guard hides a producer bug.',
      'Do not narrow with a try/catch around property access. That catches too much.',
    ],
    senior: [
      'The senior habit is one trusted boundary and boring code inside it.',
      'I ask what happens when the producer adds a field. A good guard ignores unknown fields on purpose.',
      'Assertion functions (asserts value is X) are for invariants. They throw. Predicates are for branches.',
    ],
    variations: [
      'How do you narrow an array from unknown?',
      'What is Exclude used for after a guard?',
      'How does control-flow analysis treat an early return?',
    ],
    quiz: {
      prompt: 'A function returns value is Order. What is true in the branch where it returned true?',
      options: [
        'The value was cloned into an Order.',
        'TypeScript treats the value as Order. The honesty of that depends on your checks.',
        'The value is an Order at runtime even if you returned true unconditionally.',
        'The function’s return type exists at runtime.',
      ],
      answer: 1,
      explain:
        'A predicate guides the compiler. It does not create a runtime brand unless your code checked the value. A lying predicate is still a lie.',
    },
  },
  {
    id: 'ts-advanced',
    moduleId: 'typescript',
    topic: 'Advanced',
    title: 'Advanced types, used sparingly',
    hook: 'Conditional and mapped types are for libraries and a few domain helpers. Feature code should stay readable.',
    difficulty: 'advanced',
    experience: ['3-5'],
    companies: ['Google', 'Microsoft', 'Amazon'],
    minutes: 8,
    xp: 25,
    definition:
      'A mapped type walks keys to build a new object type. A conditional type picks a branch with T extends U ? A : B. keyof lists the keys. Template literal types build string unions.',
    why: 'They are how utility types exist, and how a typed route builder or event map stays honest. They are also how a codebase becomes a puzzle.',
    analogy:
      'A mapped type is a mailroom that stamps every envelope in a tray with the same change. A conditional type is a clerk who sends the envelope left or right based on a rule. You want a mailroom, not a maze of clerks, in a feature folder.',
    how: 'keyof Order is the union of its keys. A mapped type { [K in keyof T]: ... } rebuilds each property. infer pulls a type out of a pattern, which is how ReturnType reads a function. Distribution means a naked type parameter in a conditional maps over each union member.',
    whenToUse: 'Use them inside a small typed helper: event names, route params, a form’s error map. Export a simple result type.',
    whenNot:
      'Do not make feature developers read three conditional types to pass a prop. Do not infer your way out of a model that should have been a union.',
    realWorld:
      'An analytics helper track<K extends keyof Events>(name: K, payload: Events[K]) makes the payload depend on the event name. The mapped catalog is the advanced part. The call site is one line.',
    exampleTitle: 'The payload follows the event name',
    code: `type Events = { 'order.placed': { id: string }; 'nav.click': { to: string } };
function track<K extends keyof Events>(name: K, payload: Events[K]) {
  return { name, payload };
}`,
    exampleExplain:
      'track("nav.click", { to: "/bag" }) is legal. Passing an order id to nav.click is not. The relationship is the feature.',
    visual: {
      kind: 'steps',
      title: 'Hide the cleverness inside the helper',
      caption: 'The call site should look like ordinary TypeScript.',
      steps: [
        { label: 'Catalog', detail: 'A plain object type teammates can read.' },
        { label: 'keyof', detail: 'The legal names fall out of the catalog.' },
        { label: 'Index', detail: 'Events[K] picks the matching payload.' },
        { label: 'Call', detail: 'Inference fills K from the string you typed.' },
      ],
    },
    interviewer:
      'At 3–5 years I ask you to type an event map or to explain Partial in terms of a mapped type. I also ask when you would refuse to write one. Judgment is the senior signal.',
    followUps: [
      'What does infer do?',
      'What is distributive conditional behavior?',
      'How would you stop a union from distributing?',
    ],
    mistakes: [
      'A conditional type in a component file that nobody dares edit.',
      'Using any inside the clever helper, which defeats it.',
      'Recreating Pick by hand and getting the optional modifiers wrong.',
    ],
    bestPractices: [
      'Name intermediate types.',
      'Put advanced types next to a usage example.',
      'Prefer a generated type or a simple union if the helper is only used once.',
    ],
    production: [
      'Compile-time tricks do not validate JSON. Pair the event map with a runtime list if the name comes from the network.',
      'Error messages are part of the API. A custom helper that errors in a novel is not done.',
      'Keep TypeScript version bumps tested. Inference changes can light up a clever file.',
    ],
    senior: [
      'I am more impressed by the helper you did not write.',
      'If you mention distribution, also mention a case that bit you, or skip the jargon.',
      'The interview answer ends with the call site, not the most nested infer.',
    ],
    variations: [
      'How do template literal types model route paths?',
      'What is the difference between keyof and a string index?',
      'How does a mapped type preserve readonly?',
    ],
    quiz: {
      prompt: 'Where should a conditional type live in an app?',
      options: [
        'Inline in every component that needs a slight variation',
        'Inside a small helper whose call site stays simple',
        'As a replacement for runtime validation',
        'On every public function, by default',
      ],
      answer: 1,
      explain:
        'Advanced types earn their place when they make many call sites simpler and safer. They are a poor default in feature code, and they do not check runtime values.',
    },
  },
];

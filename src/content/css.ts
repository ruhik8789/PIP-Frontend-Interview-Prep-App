import { Lesson } from '../app/core/models';

export const CSS_LESSONS: Lesson[] = [
  {
    id: 'css-flex',
    moduleId: 'css',
    topic: 'Flexbox',
    title: 'Flexbox as a one-direction deal',
    hook: 'Flexbox distributes free space along one axis. If you need both rows and columns to mean something, you wanted grid.',
    difficulty: 'beginner',
    experience: ['0-1', '1-3', '3-5'],
    companies: ['Atlassian', 'Adobe', 'Microsoft', 'Swiggy'],
    minutes: 8,
    xp: 25,
    definition:
      'A flex container lays out its children along a main axis and aligns them on the cross axis. Free space is what justify-content and flex-grow spend.',
    why: 'Toolbars, nav rows, and “push this to the end” are free-space problems. Flexbox solves them without coordinates.',
    analogy:
      'A flex row is a bench. justify-content decides how people spread along the bench. align-items decides whether they sit on the seat or stand on it. The bench is still one direction.',
    how: 'The container sets flex-direction, gaps, and alignment. Each item can grow, shrink, and refuse to go below its content size. The default min-width: auto is why a long word overflows a flex child instead of shrinking.',
    whenToUse: 'Use flex for a single row or column: nav, a card’s footer, a centered stack, a split header.',
    whenNot:
      'Do not use flex to build a page grid of cards that must line up in two dimensions. That is grid. Do not nest five flex containers to fake a table.',
    realWorld:
      'A header with a logo, a flexible search field, and an icon button is flex: the search has flex: 1 and min-width: 0 so it can shrink inside the row.',
    exampleTitle: 'Let the middle actually shrink',
    code: `.bar { display: flex; align-items: center; gap: 12px; }
.search { flex: 1; min-width: 0; }
.search input { width: 100%; }`,
    exampleExplain:
      'min-width: 0 opts the item out of the default “do not shrink below my content” rule. Without it, the input refuses to shrink and the row overflows.',
    visual: {
      kind: 'flex',
      title: 'Move the free space',
      caption: 'Change the axis and the alignment. Watch which direction the gap belongs to.',
    },
    interviewer:
      'I ask you to center something, then I ask why a flex child overflowed. I am listening for min-width: auto and for the moment you admit you want grid instead.',
    followUps: [
      'What is the difference between justify-content and align-items?',
      'What does flex: 1 expand to?',
      'Why does margin-left: auto still show up in codebases?',
    ],
    mistakes: [
      'flex-grow without a basis, then surprise at the width.',
      'Using flex-wrap and expecting columns to line up.',
      'Forgetting gap and using margins that double up.',
    ],
    bestPractices: [
      'gap instead of child margins.',
      'min-width: 0 on text that must shrink.',
      'Name the axis in your head before you write the CSS.',
    ],
    production: [
      'A design-system stack component should be flex-direction: column with a gap prop, not a pile of margins.',
      'Test a long untranslated string. Flex bugs hide in short English.',
      'Safe-area padding belongs on the container, not on each icon.',
    ],
    senior: [
      'If the layout has two meaningful axes, stop and switch to grid. Flex-inside-flex is how accidental complexity starts.',
      'flex: 1 is flex-grow: 1; flex-shrink: 1; flex-basis: 0%. Say the basis out loud when the result looks wrong.',
      'Alignment questions are usually about the cross axis. Draw it.',
    ],
    variations: [
      'How do you reorder with the order property, and why is that an accessibility risk?',
      'What does align-content do that align-items does not?',
      'How do you make a sticky footer with flex on the body?',
    ],
    quiz: {
      prompt: 'A flex row overflows because a child input will not shrink. What is the usual fix?',
      options: [
        'justify-content: stretch',
        'min-width: 0 on the flex item that should shrink',
        'float the input left',
        'position: absolute on the row',
      ],
      answer: 1,
      explain:
        'Flex items default to min-width: auto, so their minimum is the content size. min-width: 0 lets them shrink below that.',
    },
  },
  {
    id: 'css-grid',
    moduleId: 'css',
    topic: 'Grid',
    title: 'Grid for layouts that line up',
    hook: 'Grid is for rows and columns at the same time. You describe the tracks, then you place items, or you let them flow.',
    difficulty: 'intermediate',
    experience: ['0-1', '1-3', '3-5'],
    companies: ['Adobe', 'Atlassian', 'Microsoft', 'Google'],
    minutes: 9,
    xp: 25,
    definition:
      'CSS grid creates a two-dimensional layout of tracks. Items occupy cells. 1fr is a share of the free space after fixed tracks and gaps are accounted for.',
    why: 'Cards, dashboards, and forms with aligned labels are grid problems. Flex can fake one row of them and then the columns drift.',
    analogy:
      'Grid is graph paper. You decide the columns before you place the stickers. Flex is a row of people shuffling for space. Both are useful. They are not the same tool.',
    how: 'grid-template-columns defines tracks. Items go into the next free cell unless you set column and row. minmax(0, 1fr) lets a track shrink instead of overflowing on long content.',
    whenToUse: 'Use grid for page shells, card galleries, and form rows where columns must share an edge.',
    whenNot:
      'Do not use grid for a single centered dialog. Do not use it to vertically center one button. That is flex or even just padding.',
    realWorld:
      'A settings page with a fixed label column and a fluid control column is two tracks: 16rem and minmax(0, 1fr). The alignment survives translation.',
    exampleTitle: 'Cards that wrap without a media-query maze',
    code: `.cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 16px;
}`,
    exampleExplain:
      'auto-fill keeps making 220px tracks until the row is full, then the tracks share leftover space. You did not write a breakpoint.',
    visual: {
      kind: 'grid',
      title: 'Change the tracks',
      caption: 'The items do not know the column count. The container does.',
    },
    interviewer:
      'I ask for a responsive card grid with no breakpoint. Then I ask what 1fr means if an item has a huge image. I want minmax and min-width: 0 in the answer.',
    followUps: [
      'What is the difference between auto-fill and auto-fit?',
      'How do you overlap two grid items?',
      'When do you use subgrid?',
    ],
    mistakes: [
      '1fr tracks that overflow because the default min is auto.',
      'Naming twelve areas for a layout that is just two columns.',
      'Using grid gaps and then wondering why margin collapse vanished. It does not apply between grid items.',
    ],
    bestPractices: [
      'Prefer auto-fit or auto-fill before a pile of media queries.',
      'Put gap on the grid, not margins on the cards.',
      'minmax(0, 1fr) when the content can be wider than the track.',
    ],
    production: [
      'Subgrid is how nested cards inherit the parent’s rows. Check your browser support before you promise it.',
      'A dashboard that is 12 columns usually only uses 2 or 3. Do not cargo-cult the 12.',
      'Test zoom at 200%. Tracks that used pixels may need rem or minmax.',
    ],
    senior: [
      'Grid for the page, flex for the components inside the cells. That sentence prevents a lot of nesting.',
      'If designers want “the cards to be equal height”, grid already does that per row. Do not write a JS equalizer.',
      'Explicit placement is for the shell. Auto-placement is for unknown lists.',
    ],
    variations: [
      'How do you make one card span two columns only when there is room?',
      'What does dense auto-placement do to reading order?',
      'How is subgrid different from display: contents?',
    ],
    quiz: {
      prompt: 'You need a gallery of cards, at least 220px wide, that wraps and shares leftover space. Which rule fits?',
      options: [
        'display: flex; flex-wrap: wrap;',
        'grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));',
        'float: left; width: 33%;',
        'position: absolute on each card',
      ],
      answer: 1,
      explain:
        'auto-fill and minmax create as many equal tracks as fit. Flex wrap will not line the rows up as columns.',
    },
  },
  {
    id: 'css-position',
    moduleId: 'css',
    topic: 'Positioning',
    title: 'Positioning and the containing block',
    hook: 'absolute is not “relative to the page”. It is relative to the nearest positioned ancestor.',
    difficulty: 'intermediate',
    experience: ['0-1', '1-3', '3-5'],
    companies: ['Adobe', 'Amazon', 'Flipkart', 'Zomato'],
    minutes: 8,
    xp: 25,
    definition:
      'position changes which box an element is laid out against. relative keeps its place and shifts it. absolute takes it out of flow and anchors it to the containing block. fixed anchors it to the viewport, unless a transformed ancestor makes a new one. sticky is relative until a threshold, then fixed inside its scroll container.',
    why: 'Dropdowns, badges, and sticky headers are the bugs people bring to interviews when they say “CSS is haunted”. The haunt is the containing block.',
    analogy:
      'absolute is pinning a note to the nearest corkboard. If no board is marked, you pin it to the page. A transform on a parent quietly installs a new corkboard.',
    how: 'An element with position absolute looks up the ancestor chain for one that is not position: static, or one that transforms, filters, or contains in a way that forms a containing block. top and left are offsets from that box.',
    whenToUse:
      'Use absolute for a badge inside a card that is position: relative. Use fixed for something that must follow the viewport. Use sticky for section headers inside a scroller.',
    whenNot:
      'Do not build a page out of absolute coordinates. Do not use fixed inside a transformed modal and expect the viewport. Do not sticky an element whose parent is overflow: hidden with no extra height.',
    realWorld:
      'A menu that escapes a card should be portaled to the body, or the card’s overflow and transform will clip it and trap its containing block. This shows up in every component library.',
    exampleTitle: 'Name the corkboard',
    code: `.card { position: relative; }
.badge {
  position: absolute;
  top: 8px;
  right: 8px;
}`,
    exampleExplain:
      'The card is the containing block because it is positioned. The badge does not consume a flex or grid cell.',
    visual: {
      kind: 'steps',
      title: 'Which box is the anchor?',
      caption: 'Walk the ancestors before you add another z-index.',
      steps: [
        { label: 'static', detail: 'The default. Not a containing block for absolute children.' },
        { label: 'relative', detail: 'Still in flow. Becomes the anchor if you set it.' },
        { label: 'absolute / fixed', detail: 'Out of flow. fixed can be recaptured by transform.' },
        { label: 'sticky', detail: 'In flow until the stick offset, then pinned in its scroller.' },
      ],
    },
    interviewer:
      'I describe a dropdown clipped by a parent and ask why. The strong answer mentions overflow, containing blocks, and a portal. z-index: 9999 is the answer I hope you outgrow.',
    followUps: [
      'What creates a stacking context?',
      'Why does transform: translateZ(0) change fixed positioning?',
      'How is sticky different from fixed?',
    ],
    mistakes: [
      'absolute with no positioned ancestor, so it jumps to a distant box.',
      'sticky that never sticks because the parent is only as tall as the item.',
      'z-index on an element that does not form a stacking context you think it does.',
    ],
    bestPractices: [
      'Put position: relative on the component that owns the badge.',
      'Prefer a portal for overlays that must escape overflow.',
      'Use inset utilities instead of four offsets when the intent is “stretch”.',
    ],
    production: [
      'Mobile browser chrome resizes the viewport. Test fixed footers with the keyboard open.',
      'A stacking bug between two teams is usually two stacking contexts, not one number.',
      'Will-change and transform are performance tools that also change geometry rules. Document them.',
    ],
    senior: [
      'If you cannot point at the containing block, you are guessing. Draw the ancestor chain.',
      'Overlays are a platform: focus trap, scroll lock, escape, and a portal. Position is the easy part.',
      'Sticky tables need the scroll container identified. It is often not the window.',
    ],
    variations: [
      'How do you center with absolute and inset?',
      'What does position: relative do if you never set top?',
      'How do popovers and the top layer change this story?',
    ],
    quiz: {
      prompt: 'An absolutely positioned badge lands at the corner of the page instead of the card. What is missing?',
      options: [
        'A z-index on the badge',
        'A positioned ancestor, usually position: relative on the card',
        'display: block on the badge',
        'float: right on the card',
      ],
      answer: 1,
      explain:
        'Absolute looks for the nearest positioned ancestor. With none, the initial containing block is the page.',
    },
  },
  {
    id: 'css-specificity',
    moduleId: 'css',
    topic: 'Cascade',
    title: 'Specificity without the panic',
    hook: 'When two rules match, the cascade picks a winner. Specificity is only one column in that decision.',
    difficulty: 'intermediate',
    experience: ['0-1', '1-3', '3-5'],
    companies: ['Google', 'Microsoft', 'Adobe', 'Atlassian'],
    minutes: 9,
    xp: 25,
    definition:
      'The cascade resolves conflicting declarations by origin and importance, then context (including layers), then specificity, then source order. Specificity is a tuple: inline styles, IDs, classes/attributes/pseudo-classes, and elements/pseudo-elements.',
    why: 'Most “CSS is random” bugs are two rules and a winner you did not expect. If you can score the selector, you can stop adding !important.',
    analogy:
      'It is a card game with rounds. Importance and origin play first. Layers play next. Specificity is the round people remember because they can count the dots. Source order is the tie-break.',
    how: 'Each selector gets a weight. An ID beats any number of classes. A class beats any number of elements. :where() adds no specificity. :is() takes the most specific argument. Later rules win only when the earlier rounds tied.',
    whenToUse:
      'Score a selector when a utility seems to lose, or when a component style leaks. Prefer a single class and a layer over a longer selector.',
    whenNot:
      'Do not raise specificity to win a fight you can win by deleting the other rule. Do not use IDs in component CSS. Do not reach for !important to beat your own stylesheet.',
    realWorld:
      'A design system puts reset and tokens in a low layer and components in a higher layer. Utilities live in the highest layer. Fights between layers replace fights between selectors.',
    exampleTitle: 'A class that loses, and why',
    code: `/* 0,1,0 — one class */
.button { background: white; }
/* 0,1,1 — class + element, wins */
button.button { background: navy; }`,
    exampleExplain:
      'The second selector is not “more recent” that matters first. It is more specific. If you only remember source order, you will mis-debug this.',
    visual: {
      kind: 'specificity',
      title: 'Score a selector',
      caption: 'Teaching calculator for simple selectors. :is, :where, and :not need extra rules.',
    },
    interviewer:
      'I write two selectors and ask which wins. Then I ask how you would stop this class of bug in a design system. Layers, one class per component, and no IDs are the senior answer.',
    followUps: [
      'Where does !important sit in the cascade?',
      'What does @layer change?',
      'Why does a utility lose to a single element rule from a library?',
    ],
    mistakes: [
      'Adding another class forever instead of finding the winner.',
      'Styling with IDs.',
      '!important in a component, which no utility can beat without another !important.',
    ],
    bestPractices: [
      'One class, low specificity, layers for the system.',
      ':where() for resets so they are easy to override.',
      'Read the winning rule in devtools instead of guessing.',
    ],
    production: [
      'Ban ID selectors in the stylelint config.',
      'Third-party widgets that ship !important get a wrapper and a documented escape hatch.',
      'When you delete a component, delete its global overrides. They outlive the feature.',
    ],
    senior: [
      'Specificity is a maintenance cost. The best selector is one you can override with one class.',
      'Cascade layers are the first new CSS feature I would actually mandate on a large app.',
      'If two teams fight in the cascade, the fix is ownership of the layer, not a longer selector.',
    ],
    variations: [
      'How specific is :not(.x)?',
      'What does @scope change?',
      'How do shadow DOM styles interact with the page cascade?',
    ],
    quiz: {
      prompt: 'Which selector wins against .card button if both set color and neither is !important?',
      options: [
        'button',
        '.card .title',
        '#main .card button',
        'a',
      ],
      answer: 2,
      explain:
        'The ID makes the third selector win regardless of how many classes the others have. That is why IDs in CSS age badly.',
    },
  },
  {
    id: 'css-responsive',
    moduleId: 'css',
    topic: 'Responsive',
    title: 'Responsive layout without a breakpoint shrine',
    hook: 'Start from the content. Add a breakpoint when the layout actually breaks, not when a framework template says 768.',
    difficulty: 'intermediate',
    experience: ['0-1', '1-3', '3-5'],
    companies: ['Swiggy', 'Zomato', 'Flipkart', 'Walmart', 'Adobe'],
    minutes: 8,
    xp: 25,
    definition:
      'Responsive design lets the same content adapt to the space it is given, using fluid type and tracks, media queries for large changes, and container queries when the component’s box matters more than the viewport.',
    why: 'A phone and a desktop are not the only two widths. A card in a sidebar is narrow on a large screen. Viewport breakpoints cannot see that.',
    analogy:
      'Packing a bag: the object decides how it folds (the component), the suitcase size is the container, and the airline’s size limit is the viewport. You need all three, not one magic width.',
    how: 'Fluid layouts use minmax, clamp, and flex/grid wrap. Media queries change the page shell. Container queries let a card switch to a row when its container, not the window, is wide enough.',
    whenToUse:
      'Use a container query for a component reused in a sidebar and a main column. Use a viewport query for the app shell: nav collapsing, a second column appearing.',
    whenNot:
      'Do not hide critical actions at a breakpoint with display: none and no alternative. Do not serve a different document to a “mobile” user agent.',
    realWorld:
      'A product tile is a column in a narrow grid cell and a row in a wide recommendation strip. The tile queries its container. The page query only decides how many columns exist.',
    exampleTitle: 'The card cares about its box',
    code: `.tile { container-type: inline-size; }
@container (min-width: 420px) {
  .tile-body { display: flex; gap: 16px; }
}`,
    exampleExplain:
      'container-type opts the element into being measured. The query is against that box, so the same tile works in a drawer.',
    visual: {
      kind: 'steps',
      title: 'Decide which width you mean',
      caption: 'Most responsive bugs are “we queried the wrong box”.',
      steps: [
        { label: 'Content', detail: 'Let text wrap and images scale before you add a query.' },
        { label: 'Container', detail: 'The component’s own box. Cards, tiles, toolbars.' },
        { label: 'Viewport', detail: 'The page shell. Navigation, number of columns, page padding.' },
        { label: 'Preference', detail: 'reduced-motion, contrast, and dark scheme are queries too.' },
      ],
    },
    interviewer:
      'I ask when a container query beats a media query. If you say “mobile first” and stop, I ask about a card in a sidebar on a 1440px screen.',
    followUps: [
      'What does clamp() let you do with type?',
      'How do you test a responsive page beyond resizing the desktop window?',
      'What is the difference between dvh and vh?',
    ],
    mistakes: [
      'Breakpoints copied from a tutorial, unrelated to this content.',
      'Hover-only actions with no touch equivalent.',
      'Font sizes in px that ignore the user’s default size.',
    ],
    bestPractices: [
      'Content-driven breakpoints, named in the shell, not in every component.',
      'rem for type, and allow zoom.',
      'Container queries for reusable components.',
    ],
    production: [
      'Test 320px, a tablet split-screen, and 200% zoom. Those three catch the real bugs.',
      'dvh for full-height mobile panels, because the URL bar lies to vh.',
      'Do not disable zoom. It is an accessibility feature, and a Core Web Vitals foot-gun if you fight it.',
    ],
    senior: [
      'A responsive system is a few layout components, not a hundred media queries in feature CSS.',
      'If a designer’s mobile and desktop are different products, say so. One stylesheet will not reconcile two information architectures.',
      'Prefer intrinsic layouts (wrap, minmax) so the page is fine at the width you forgot.',
    ],
    variations: [
      'How do you art-direct a hero with picture?',
      'What does overflow-wrap do that you wish white-space did?',
      'How should a data table behave on a narrow screen?',
    ],
    quiz: {
      prompt: 'A card component must switch layout when it is wide, even inside a desktop sidebar. What should it query?',
      options: [
        'The viewport with min-width: 1024px',
        'Its own container',
        'The device user-agent string',
        'The body font size only',
      ],
      answer: 1,
      explain:
        'The sidebar is wide-viewport and narrow-container. A viewport query cannot see the card’s box. A container query can.',
    },
  },
  {
    id: 'css-modern',
    moduleId: 'css',
    topic: 'Modern CSS',
    title: 'Modern CSS you will be asked to defend',
    hook: 'Nesting, :has(), layers, and motion are interview topics because they change how a codebase stays calm.',
    difficulty: 'advanced',
    experience: ['1-3', '3-5'],
    companies: ['Google', 'Adobe', 'Atlassian', 'Microsoft'],
    minutes: 9,
    xp: 25,
    definition:
      'Modern CSS pushes state and layout back into the stylesheet: :has() for parent state, cascade layers for ownership, nesting for locality, and motion that listens to the user’s preference.',
    why: 'These features remove JavaScript that existed only to toggle a parent class or to fight specificity. They also create new ways to ship an unreadable stylesheet if you nest everything.',
    analogy:
      ':has() is a parent who can see what the child is holding. Layers are labeled shelves so two cooks stop stacking plates on each other. Motion is seasoning. Some guests asked for none.',
    how: 'A rule like .card:has(input:focus) styles the card when a child input is focused, with no focus listener. @layer orders whole stylesheets. Nesting compiles to normal selectors, and the specificity is still the specificity of the result. A motion query turns animations off for people who asked.',
    whenToUse:
      'Use :has() for small, local UI state such as “card contains an invalid field”. Use layers at the boundary of reset, tokens, components, and utilities. Use nesting one or two levels deep.',
    whenNot:
      'Do not replace component state with a maze of :has(). Do not nest so deep that the selector becomes a novel. Do not animate layout properties on large trees. Do not ignore prefers-reduced-motion.',
    realWorld:
      'A form card that shakes or highlights when it contains :invalid can be CSS. The decision to submit, the error text, and the focus move stay in the component, because they are behavior.',
    exampleTitle: 'Parent state without a listener',
    code: `.field:has(:invalid) { border-color: #b42318; }
@media (prefers-reduced-motion: reduce) {
  .toast { animation: none; }
}`,
    exampleExplain:
      'The border is presentation. The reduced-motion query is a requirement, not a flourish. Keep the actual error message in the DOM either way.',
    visual: {
      kind: 'compare',
      title: 'Stylesheet or JavaScript?',
      caption: 'If it is paint, CSS. If it is a decision, a focus move, or a network call, code.',
      left: {
        title: 'Leave in CSS',
        points: [':has() for a highlight', 'Layers for ownership', 'Transform animations'],
      },
      right: {
        title: 'Keep in code',
        points: ['Submitting', 'Moving focus', 'Anything you must test as logic'],
      },
    },
    interviewer:
      'I ask for one example of :has() you would allow and one you would reject. I also ask where !important went after you adopted layers. The point is judgment, not the spec recital.',
    followUps: [
      'What does @scope do?',
      'How do you debug a layer order?',
      'Which properties can you animate without causing layout?',
    ],
    mistakes: [
      'Deep nesting that hides a monster selector.',
      'Animating box-shadow and width on a list of 100 cards.',
      'A beautiful transition on a control that must not move for vestibular reasons.',
    ],
    bestPractices: [
      'Nesting for locality, flat selectors for anything shared.',
      'Motion is opt-in to the user’s preference.',
      'Performance: composite transform and opacity, and measure if you are unsure.',
    ],
    production: [
      'Put reduced-motion in the design system’s animation mixin so a feature cannot forget it.',
      'content-visibility: auto on long lists is a bigger win than a new selector trick.',
      'Keep a browser-support note next to :has() if you still ship to a browser that lacks it.',
    ],
    senior: [
      'The modern feature is not the flex. The modern feature is a stylesheet a new teammate can override on purpose.',
      'I would rather have boring layers than clever specificity.',
      'Animation is a product decision. “The prototype had it” is not a requirement.',
    ],
    variations: [
      'How do anchor positioning and popovers change dropdown CSS?',
      'What is the cost of a huge :has() selector?',
      'How do you structure design tokens so themes do not fork components?',
    ],
    quiz: {
      prompt: 'A user has prefers-reduced-motion: reduce. What should your toast animation do?',
      options: [
        'Run faster so it is over sooner.',
        'Stop, or reduce to a fade that does not imply movement, according to the design system.',
        'Ignore the setting. It is only a hint.',
        'Disable the whole stylesheet.',
      ],
      answer: 1,
      explain:
        'The preference is a request to avoid non-essential motion. Honor it in the component that owns the animation.',
    },
  },
];

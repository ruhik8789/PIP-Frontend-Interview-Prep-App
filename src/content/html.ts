import { Lesson } from '../app/core/models';

export const HTML_LESSONS: Lesson[] = [
  {
    id: 'html-semantic',
    moduleId: 'html',
    topic: 'Semantics',
    title: 'Semantic HTML',
    hook: 'The browser, the screen reader, and the search engine all read the tags before the paint.',
    difficulty: 'beginner',
    experience: ['0-1', '1-3', '3-5'],
    companies: ['Google', 'Microsoft', 'Adobe', 'Atlassian'],
    minutes: 8,
    xp: 25,
    definition:
      'Semantic HTML uses elements that describe the role of the content: button, nav, main, h1, not a div with a click handler.',
    why: 'Roles, keyboard behavior, and an outline come free when the element matches the job. You stop rebuilding what the platform already ships.',
    analogy:
      'A semantic page is a building with labeled rooms. A div soup is a warehouse where every door says “box”. People can still walk through it. They cannot tell the exit from a closet.',
    how: 'The parser builds a DOM of elements. Each element has a default role, states, and often keyboard behavior. CSS does not change that role. JavaScript can, but then you own the whole contract.',
    whenToUse:
      'Use the element that already means the thing: a for navigation, button for actions, form for data you will submit, headings for the outline.',
    whenNot:
      'Do not pick a tag only because it has a default style. A list is not a nav. A heading is not a way to get bold text.',
    realWorld:
      'In a dashboard, the skip link, main landmark, and one h1 per view are what make a redesign survivable for keyboard users. The CSS can change every quarter. The landmarks should not.',
    exampleTitle: 'A page that already has an outline',
    code: `<a href="#main">Skip to content</a>
<header>
  <nav aria-label="Primary">...</nav>
</header>
<main id="main">
  <h1>Orders</h1>
  <article>
    <h2>Order 1842</h2>
  </article>
</main>`,
    exampleExplain:
      'The skip link, the named nav, and the headings are the interface for someone who is not looking at your layout.',
    visual: {
      kind: 'compare',
      title: 'Same pixels, different document',
      caption: 'If you removed the CSS, the semantic page would still read as a page.',
      left: {
        title: 'Div soup',
        points: ['Clickable divs', 'No heading outline', 'Keyboard support is your bug'],
      },
      right: {
        title: 'Semantic',
        points: ['button and a', 'h1 then h2', 'Landmarks come free'],
      },
    },
    interviewer:
      'I ask this to see if you reach for a button before a div. I follow up with “what breaks if this is a div?” The answer is keyboard, role, and form submit.',
    followUps: [
      'What is the difference between article and section?',
      'Can a page have more than one h1?',
      'How do you name two nav elements on the same page?',
    ],
    mistakes: [
      'Using a div with a click listener as a control.',
      'Skipping heading levels because the design only had one font size.',
      'Wrapping a whole card in an anchor and also putting a button inside it.',
    ],
    bestPractices: [
      'One main landmark per view.',
      'Every control is a real control.',
      'Headings describe the section, not the visual size.',
    ],
    production: [
      'Lint jsx-a11y or the Angular equivalent in CI. Do not leave it as a review comment.',
      'When design hands you a clickable card, decide what is the link and what is a separate action.',
      'Document landmark names in the design system so two navs are not both called navigation.',
    ],
    senior: [
      'Semantics are an API. Changing a button to a div is a breaking change for assistive tech, even if the screenshot matches.',
      'If you need a role attribute to fix a div, ask why the div exists.',
      'Teach juniors to read the accessibility tree, not only the DOM.',
    ],
    variations: [
      'What does the accessibility tree add on top of the DOM?',
      'How would you mark up a breadcrumb?',
      'When is role="presentation" legitimate?',
    ],
    quiz: {
      prompt: 'A designer wants a div that looks like a button and runs JavaScript on click. What do you ship?',
      options: [
        'A div with a click listener and a pointer cursor.',
        'A button, styled to match, with the action in the click handler.',
        'An anchor with href="#" so it is focusable.',
        'A span with tabindex="0" and no key handler.',
      ],
      answer: 1,
      explain:
        'A button is already in the tab order, activates with Enter and Space, and exposes the button role. The other options each drop part of that contract.',
    },
  },
  {
    id: 'html-a11y',
    moduleId: 'html',
    topic: 'Accessibility',
    title: 'Name, role, and value',
    hook: 'A control is accessible when software can tell what it is, what it is called, and what state it is in.',
    difficulty: 'beginner',
    experience: ['0-1', '1-3', '3-5'],
    companies: ['Microsoft', 'Atlassian', 'Adobe', 'Google'],
    minutes: 9,
    xp: 25,
    definition:
      'Name, role, and value are the three facts a screen reader needs: the accessible name, the role such as button or checkbox, and the current value or state.',
    why: 'Sighted users get those facts from shape and color. Everyone else gets them from the accessibility tree. If a fact is only in the color, it is missing.',
    analogy:
      'A light switch on the wall has a label (name), you know it is a switch (role), and you can tell if it is on (value). A blank panel that changes color is not a switch.',
    how: 'The browser maps DOM elements to accessibility nodes. The name comes from content, a label, or aria-label. The role comes from the element, unless you override it. The value comes from properties like checked, expanded, or the text of an input.',
    whenToUse:
      'Use ARIA when the native element cannot express the widget. Prefer the native element first. aria-expanded on a real button is a normal pattern. A div with role="button" is a last resort.',
    whenNot:
      'Do not add a role that duplicates the element. A button does not need role="button". Do not use aria-label when visible text already names the control, unless you are adding extra context.',
    realWorld:
      'An icon-only cart button needs an accessible name: “Cart, 2 items”. The badge is not enough, because a number with no name is just a number.',
    exampleTitle: 'A button whose name is not the icon',
    code: `<button type="button" aria-expanded="false" aria-controls="filters">
  Filters
</button>
<label>
  Email
  <input type="email" autocomplete="email" required />
</label>`,
    exampleExplain:
      'The button’s name is “Filters”. The expanded state is separate. The input’s name comes from the label text, which is the pattern you want in forms.',
    visual: {
      kind: 'steps',
      title: 'How a name gets computed',
      caption: 'The browser walks a specific order. You do not get to invent a new one.',
      steps: [
        { label: 'aria-labelledby', detail: 'Points at other elements. Highest priority.' },
        { label: 'aria-label', detail: 'A string, useful for icon buttons, easy to let drift from the UI.' },
        { label: 'Contents or label', detail: 'The visible text, or the label element associated with an input.' },
        { label: 'title', detail: 'A weak fallback. Do not rely on it as the name.' },
      ],
    },
    interviewer:
      'I want the order of the accessible name computation, and a story about an icon button. If you say “I add ARIA everywhere”, I will ask you to remove some.',
    followUps: [
      'What is the difference between aria-label and aria-labelledby?',
      'How do you test the accessibility tree?',
      'What does aria-live do, and when is it annoying?',
    ],
    mistakes: [
      'Placeholder text used as the only label. It disappears when you type.',
      'Color as the only error signal.',
      'aria-hidden="true" on a focused control, which hides it from the tree while it still takes focus.',
    ],
    bestPractices: [
      'Visible label, then name. They should match.',
      'Keyboard path for every action a mouse can do.',
      'Check focus order after you change the visual order with CSS.',
    ],
    production: [
      'Run Axe or the browser accessibility pane on the happy path and the error path.',
      'Put focus management in the dialog component once, not in every feature.',
      'Treat a contrast failure as a defect, not a polish ticket.',
    ],
    senior: [
      'ARIA is a repair kit. The senior move is deleting it because the HTML was fixed.',
      'Custom widgets need a keyboard spec before they need a visual spec.',
      'If design and engineering disagree, the accessibility tree is the tie-breaker, not the screenshot.',
    ],
    variations: [
      'How do you label a toggle that has no text?',
      'What is a focus trap, and where is it wrong?',
      'How should toast messages be announced?',
    ],
    quiz: {
      prompt: 'An input has placeholder="Email" and no label. What is the durable fix?',
      options: [
        'Leave the placeholder. It is the label.',
        'Add a visible label element associated with the input.',
        'Add title="Email" and ship it.',
        'Set aria-hidden on the input so the placeholder is quieter.',
      ],
      answer: 1,
      explain:
        'The placeholder is a hint, and it vanishes as the user types. A label stays, and it gives the input its accessible name.',
    },
  },
  {
    id: 'html-forms',
    moduleId: 'html',
    topic: 'Forms',
    title: 'Forms that survive an interview',
    hook: 'A form is a contract: names, values, validation, and a way to submit without a mouse trick.',
    difficulty: 'intermediate',
    experience: ['0-1', '1-3', '3-5'],
    companies: ['Amazon', 'Walmart', 'Flipkart', 'Swiggy'],
    minutes: 9,
    xp: 25,
    definition:
      'An HTML form collects named values and submits them. Constraint validation, autocomplete, and the submit event are part of the platform, not extras.',
    why: 'Native form behavior gives you Enter-to-submit, autofill, and a validation API. Rebuilding it in click handlers drops those, usually on mobile first.',
    analogy:
      'A paper form has labeled blanks and one place to sign. If the blanks have no names, the clerk cannot file it. name attributes are the filing labels.',
    how: 'Submit fires on the form, not on the button, when the user presses Enter inside a field. The browser then runs constraint validation unless you use novalidate. Prevent the default only when JavaScript will send the data.',
    whenToUse:
      'Use a real form for search, login, checkout, and filters that should work with Enter. Use the right input type so mobile keyboards and autofill match.',
    whenNot:
      'Do not use a form when there is nothing to submit, such as a toolbar of independent buttons. Do not disable the submit button as your only validation strategy.',
    realWorld:
      'Checkout fields need autocomplete tokens (name, email, street-address, cc-number) or the browser cannot fill them. That is a conversion bug, not a nice-to-have.',
    exampleTitle: 'Submit is a form event',
    code: `<form novalidate (submit)="save($event)">
  <label>
    Work email
    <input name="email" type="email" autocomplete="email" required />
  </label>
  <button type="submit">Save</button>
</form>`,
    exampleExplain:
      'type="submit" is the default for a button inside a form. A button with no type can submit by accident. Set type="button" on buttons that must not submit.',
    visual: {
      kind: 'steps',
      title: 'What happens on Enter',
      caption: 'Follow the event. Most form bugs are “we listened on the wrong node”.',
      steps: [
        { label: 'Input', detail: 'Enter inside a text field looks for a form.' },
        { label: 'Submit event', detail: 'The form fires submit. The button’s click may also fire.' },
        { label: 'Validation', detail: 'Required, type, and pattern run unless you opted out.' },
        { label: 'Your handler', detail: 'preventDefault, then read FormData or your model.' },
      ],
    },
    interviewer:
      'I ask why the form submits when someone hits Enter, and what autocomplete you would put on an address. I am checking that you have shipped a form, not only styled inputs.',
    followUps: [
      'What does FormData give you that reading each input does not?',
      'How do you show an error without removing the browser’s message entirely?',
      'What is the difference between disabled and readonly?',
    ],
    mistakes: [
      'button without type="button" inside a form, so it submits.',
      'Click handler on the button and no submit handler, so Enter does nothing.',
      'Disabling paste on a password field. It fights password managers.',
    ],
    bestPractices: [
      'One form, one purpose.',
      'Errors next to the field, also summarized if there are many.',
      'Do not clear the form on a failed request.',
    ],
    production: [
      'Server validation is the source of truth. HTML validation is a courtesy.',
      'Watch for double submit. Disable the button after the request starts, and ignore a second submit.',
      'Autofill can change a field without a trusted input event. Read the value at submit time.',
    ],
    senior: [
      'A form library is justified when fields are dynamic. It is not justified for two inputs.',
      'Name the failure states: offline, 409 conflict, validation, slow. Each one is a different UI.',
      'If marketing wants a multi-step wizard, the URL should still move. Refresh cannot erase the user’s work.',
    ],
    variations: [
      'How do you build a form that works before JavaScript loads?',
      'How should a file input be labeled?',
      'What does enterkeyhint change on mobile?',
    ],
    quiz: {
      prompt: 'A “Cancel” control inside a form keeps submitting the form. Why?',
      options: [
        'Cancel must be an anchor.',
        'The button’s default type inside a form is submit.',
        'The form is missing novalidate.',
        'Inputs cannot sit next to two buttons.',
      ],
      answer: 1,
      explain:
        'A button in a form defaults to type="submit". Cancel needs type="button", or it should live outside the form.',
    },
  },
  {
    id: 'html-rendering',
    moduleId: 'html',
    topic: 'Rendering',
    title: 'How the browser paints a page',
    hook: 'HTML does not jump onto the screen. It becomes a tree, then a layout, then pixels.',
    difficulty: 'intermediate',
    experience: ['1-3', '3-5'],
    companies: ['Google', 'Amazon', 'Adobe', 'Flipkart'],
    minutes: 10,
    xp: 25,
    definition:
      'The critical rendering path is the work from bytes to pixels: parse HTML, build the DOM and CSSOM, make a render tree, layout, paint, and composite.',
    why: 'Interview performance questions are usually “which step got expensive?” You cannot answer that if every slow page is just “the bundle”.',
    analogy:
      'A kitchen ticket becomes a list of dishes (DOM), a set of recipes (CSSOM), a plate layout (layout), the actual cooking (paint), and a pass across the counter (composite). Burning one step does not look like burning another.',
    how: 'HTML parsing can pause on a classic script without defer or async, because that script might call document.write or change the tree. CSS blocks rendering, because the browser will not paint with a half-built CSSOM and then restyle everything.',
    whenToUse:
      'Tell this story when someone asks why a script tag in the head feels slow, or why a huge DOM makes scrolling heavy.',
    whenNot:
      'Do not blame the rendering path for a 3-second API. Measure. Network time and main-thread JavaScript are different bills.',
    realWorld:
      'A product grid that creates 2,000 nodes will spend its time in layout and paint. Virtualize the list. Do not start by rewriting the CSS color tokens.',
    exampleTitle: 'Scripts that do not block the parser',
    code: `<link rel="stylesheet" href="/styles.css" />
<script type="module" src="/main.js"></script>
<img src="/hero.webp" alt="Linen sofa" width="1200" height="800" />`,
    exampleExplain:
      'Module scripts defer by default. Width and height let the browser reserve space so the image does not shove the layout down when it arrives.',
    visual: {
      kind: 'pipeline',
      title: 'Bytes to pixels',
      caption: 'A simplified browser. Rendering usually happens after JavaScript tasks yield.',
      steps: [
        { label: 'HTML', detail: 'Tokens become DOM nodes. A blocking script pauses this.' },
        { label: 'CSSOM', detail: 'CSS becomes rules. No CSSOM, no confident first paint.' },
        { label: 'Render tree', detail: 'Visible nodes plus computed style. display:none drops out.' },
        { label: 'Layout', detail: 'Geometry. Reading offsetWidth can force this early.' },
        { label: 'Paint', detail: 'Pixels for text, borders, shadows.' },
        { label: 'Composite', detail: 'Layers, often on the GPU. Transform and opacity like this step.' },
      ],
    },
    interviewer:
      'I ask you to order the steps, then I change one fact: the script is async, or the image has no dimensions. I want you to say which step moves.',
    followUps: [
      'What is the difference between async and defer?',
      'What is a reflow, in one sentence?',
      'Why is transform cheaper than top for an animation?',
    ],
    mistakes: [
      'Reading layout in a loop (offsetHeight) and writing style in the same loop.',
      'Animating width, height, or top on a large tree.',
      'Shipping images without dimensions and calling the jump a “font issue”.',
    ],
    bestPractices: [
      'defer or type="module" for application scripts.',
      'Reserve space for media.',
      'Animate transform and opacity when you can.',
    ],
    production: [
      'Record a performance trace before you optimize. Look for long Recalculate Style and Layout.',
      'Split “first paint” from “interactive”. They fail for different reasons.',
      'A third-party tag in the head is a rendering bug you are renting.',
    ],
    senior: [
      'The senior answer names the step and the evidence. “It feels slow” is not a design review.',
      'Virtualization, content-visibility, and smaller DOM trees beat clever selectors.',
      'If JavaScript holds the main thread, the rendering path never gets a turn. Say that.',
    ],
    variations: [
      'What does content-visibility change?',
      'How does a preload hint differ from prefetch?',
      'Why can a font delay text?',
    ],
    quiz: {
      prompt: 'Which change most directly avoids a layout shift when a hero image loads?',
      options: [
        'Add loading="lazy" and nothing else.',
        'Set width and height (or aspect-ratio) so the browser reserves the box.',
        'Move the image to a CSS background.',
        'Put the image script at the bottom of the body.',
      ],
      answer: 1,
      explain:
        'The reserved box is the layout. Lazy loading changes when bytes arrive. It does not reserve space by itself.',
    },
  },
  {
    id: 'html-seo',
    moduleId: 'html',
    topic: 'SEO',
    title: 'SEO a frontend engineer actually owns',
    hook: 'Search engines need a title, a description of the page, and text they can fetch. The rest is hygiene.',
    difficulty: 'beginner',
    experience: ['0-1', '1-3'],
    companies: ['Amazon', 'Flipkart', 'Zomato', 'Swiggy'],
    minutes: 7,
    xp: 25,
    definition:
      'Technical SEO for frontend work means unique titles, meta descriptions, crawlable links, meaningful headings, and indexable text.',
    why: 'A single-page app can look finished and still be invisible if the URL never changes or the primary content only appears after a client render that the crawler does not wait for.',
    analogy:
      'A shop window with no sign, no street number, and the door painted on is not a shop. The title is the sign. The URL is the street number. A real link is the door.',
    how: 'Crawlers fetch a URL, read HTML, follow anchors with real hrefs, and use the title and headings as clues. Client-side route changes do not create those URLs unless the router does.',
    whenToUse:
      'Care on public pages: marketing, docs, product listings, articles. Each one needs its own title and a URL that loads the right content.',
    whenNot:
      'Do not spend SEO effort on authenticated app screens. Do not hide text in images when you need it indexed.',
    realWorld:
      'An e-commerce listing page should update the document title and canonical URL when filters change the result set you want indexed. Infinite combinations of filters usually should not all be indexed.',
    exampleTitle: 'One URL, one title',
    code: `<title>Linen sofa — Pip Market</title>
<link rel="canonical" href="https://example.com/sofas/linen" />
<main>
  <h1>Linen sofa</h1>
  <p>A three-seat sofa in undyed linen.</p>
</main>`,
    exampleExplain:
      'The h1 and the title agree. The canonical says which URL is the one to keep when query variants exist.',
    visual: {
      kind: 'steps',
      title: 'What a crawler can use',
      caption: 'If a fact exists only inside a click handler, assume it is invisible.',
      steps: [
        { label: 'URL', detail: 'Stable, shareable, and it loads the same screen on refresh.' },
        { label: 'Title', detail: 'Unique per page. It is the blue link.' },
        { label: 'Text', detail: 'Headings and paragraphs, not text baked into a canvas.' },
        { label: 'Links', detail: 'href, not a div with a router.navigate on click only.' },
      ],
    },
    interviewer:
      'For a frontend role I ask what you would check if organic traffic dropped after a rewrite. I want titles, status codes, canonicals, and whether the content is in the first HTML.',
    followUps: [
      'What is a canonical URL for?',
      'How do you handle SEO in a client-rendered app?',
      'What is the difference between a 301 and a client-side redirect?',
    ],
    mistakes: [
      'Every route sharing one title: “Pip”.',
      'Buttons that look like links and have no href.',
      'Indexing every filter combination and splitting your ranking.',
    ],
    bestPractices: [
      'Title and h1 say the same thing in plainer words.',
      'Real links for anything you want discovered.',
      'One indexable URL per page you care about.',
    ],
    production: [
      'Server-render or prerender public pages if the content is the product.',
      'Check the view-source of a product URL, not only the finished screen.',
      'Status codes matter. A soft 404 that returns 200 is a bug.',
    ],
    senior: [
      'SEO work is mostly information architecture. The meta description will not save a page with no demand.',
      'Agree with marketing which filter URLs are canonical before anyone writes a sitemap.',
      'Client-side redirects do not pass equity the way an HTTP redirect does. Say so early.',
    ],
    variations: [
      'What does a sitemap do that internal links do not?',
      'How should pagination be exposed?',
      'What is Open Graph for, if it is not ranking?',
    ],
    quiz: {
      prompt: 'A product page is only reachable by clicking a card that calls router.navigate. What is the SEO risk?',
      options: [
        'The CSS bundle gets too large.',
        'Crawlers may never see a real link to that URL.',
        'Headings cannot be styled.',
        'Canonical tags stop working on mobile.',
      ],
      answer: 1,
      explain:
        'Discovery follows links. A click handler is not a link. Give the card a real href and let the router enhance it.',
    },
  },
  {
    id: 'html-media',
    moduleId: 'html',
    topic: 'Media',
    title: 'Images that do not wreck the page',
    hook: 'An image is a layout box, a network request, and a sentence for someone who cannot see it.',
    difficulty: 'beginner',
    experience: ['0-1', '1-3', '3-5'],
    companies: ['Adobe', 'Flipkart', 'Amazon', 'Zomato'],
    minutes: 8,
    xp: 25,
    definition:
      'Responsive images let the browser pick a file, width and height reserve the box, and alt text is the image’s accessible name or an empty string when the image is decorative.',
    why: 'Images are often the heaviest bytes and the most common layout shift. They are also the most common missing accessible name.',
    analogy:
      'Ordering a photo print: you say the frame size first (the box), then which resolution you need (srcset), and you write a caption (alt) if the photo carries meaning.',
    how: 'The browser uses srcset and sizes to choose a candidate before download when it can. It uses width and height to compute an aspect ratio and hold the layout. alt="" marks a decorative image so screen readers skip it.',
    whenToUse:
      'Use srcset for photos that appear at different sizes. Use alt with real words when the image carries information that is not repeated in text next to it.',
    whenNot:
      'Do not put a paragraph of SEO keywords in alt. Do not describe decorative icons. Do not lazy-load the one image that is the LCP element.',
    realWorld:
      'A restaurant card can lazy-load photos below the fold. The first screen’s hero should load eagerly, with dimensions, or it becomes your Largest Contentful Paint.',
    exampleTitle: 'Reserve the box, describe the meaning',
    code: `<img
  src="/dish-800.webp"
  srcset="/dish-400.webp 400w, /dish-800.webp 800w"
  sizes="(min-width: 800px) 400px, 100vw"
  width="800"
  height="600"
  alt="Bowl of ramen with a soft egg"
/>`,
    exampleExplain:
      'sizes tells the browser how wide the image will be in the layout. Without it, srcset is guessing.',
    visual: {
      kind: 'compare',
      title: 'Alt is a decision, not a caption habit',
      caption: 'Empty and missing are different. Missing is a bug. Empty is a choice.',
      left: {
        title: 'Decorative',
        points: ['alt=""', 'Repeated icon next to a text label', 'Screen readers skip it'],
      },
      right: {
        title: 'Informative',
        points: ['alt says the information', 'Do not start with “image of”', 'Do not repeat the adjacent paragraph'],
      },
    },
    interviewer:
      'I show an img with no alt and ask what a screen reader says. Then I ask which image you would not lazy-load. The answer is the one that is the largest paint on the first screen.',
    followUps: [
      'What does the picture element add that srcset does not?',
      'When do you use fetchpriority="high"?',
      'What is the difference between object-fit and the image’s width attribute?',
    ],
    mistakes: [
      'alt="image" or a filename.',
      'Lazy-loading the hero.',
      'A 4000px photo in a 300px card, with no srcset.',
    ],
    bestPractices: [
      'Dimensions on every image.',
      'Modern formats, sized candidates, and a sensible sizes.',
      'Alt reviewed like copy, because it is copy.',
    ],
    production: [
      'Measure LCP on a mid-range phone, not only on your laptop.',
      'CDN image resizing beats committing five hand-exported files, if the URL pattern is stable.',
      'Avatars can be lazy. The product photo on the detail page should not be.',
    ],
    senior: [
      'Ask design for the crop and the meaning of the image separately. They are different decisions.',
      'Background images cannot have alt. If the image is information, it should be an img.',
      'A missing width is a layout bug you will meet again in every template.',
    ],
    variations: [
      'How do you mark up a logo that is also a home link?',
      'What does decoding="async" change?',
      'When is an SVG sprite better than a row of img tags?',
    ],
    quiz: {
      prompt: 'A purely decorative icon sits next to the visible word “Search”. What alt should the icon image use?',
      options: [
        'alt="Search icon"',
        'alt=""',
        'No alt attribute at all',
        'alt="magnifying glass button image"',
      ],
      answer: 1,
      explain:
        'The word Search is already the name. An empty alt skips the decorative image. Omitting alt makes many screen readers announce the filename.',
    },
  },
];

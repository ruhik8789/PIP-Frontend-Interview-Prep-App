import { Lesson } from '../app/core/models';

export const SYSTEM_LESSONS: Lesson[] = [
  {
    id: 'sys-youtube',
    moduleId: 'system',
    topic: 'Feeds',
    title: 'Design the YouTube watch page',
    hook: 'Clarify the screen, then the states, then the data. Do not start with a database.',
    difficulty: 'advanced',
    experience: ['1-3', '3-5'],
    companies: ['Google', 'Amazon', 'Adobe', 'Flipkart'],
    minutes: 12,
    xp: 25,
    definition:
      'A frontend system design for a watch page covers the player shell, the metadata, recommendations, comments, and how each loads, fails, and stays fast on a phone.',
    why: 'Interviewers use it to see if you can scope a product, name tradeoffs, and talk about perceived performance. They are not asking you to invent Google’s backend.',
    analogy:
      'The page is a theater. The player is the stage and must open even if the lobby (recommendations) is late. Comments are the cafe downstairs. A fire in the cafe should not close the stage.',
    how: 'Start with questions: logged-in or not, mobile or TV, what “done” means. Draw the regions. Give each region its own request and error state. The player and the title are critical. Recommendations and comments are deferrable. The URL holds the video id so refresh and share work. Prefetch the next likely video’s metadata, not the whole file.',
    whenToUse: 'Use this shape for any media page: a critical object, a rail of related items, and a slow social tail.',
    whenNot: 'Do not design the transcoding pipeline unless they ask and you have time. Do not put every region behind one spinner.',
    realWorld:
      'The watch URL is /watch?v=id. The shell renders the player box with a fixed aspect ratio immediately. Title and channel come from one payload. Recommendations are a second request that can fail quietly. Comments paginate. Likes are optimistic and reconciled.',
    exampleTitle: 'Say this outline, then go deep where they point',
    code: `1. Clarify: web, mobile, logged in, autoplay?
2. Regions: player, title, actions, up next, comments
3. Critical path: player box + title
4. Defer: recommendations, comments
5. Failures: each region, not the whole page
6. URL is the video id`,
    exampleExplain:
      'This outline takes a minute and shows you will not boil the ocean. Then they will pick a region. Be ready on the player’s layout stability and on comment pagination.',
    visual: {
      kind: 'steps',
      title: 'A watch page is several products',
      caption: 'If one request fails, decide which regions can stand alone.',
      steps: [
        { label: 'Player', detail: 'Reserved box. The LCP. No layout jump.' },
        { label: 'Title', detail: 'Needed to understand the page. Small payload.' },
        { label: 'Up next', detail: 'Deferrable. Cache briefly. Do not block play.' },
        { label: 'Comments', detail: 'Paged, virtualized, and allowed to fail.' },
      ],
    },
    interviewer:
      'I interrupt after the outline and ask “the recommendations are slow”. I want the player to be unaffected, a skeleton in the rail, and a timeout. If you redesign the CDN, you skipped the frontend.',
    followUps: [
      'How do you stop the player from causing a layout shift?',
      'How would autoplay of the next video work without a surprise?',
      'How do you design Netflix browsing differently from this watch page?',
    ],
    mistakes: [
      'One giant response and one spinner.',
      'Comments rendered in full on first paint.',
      'No empty, offline, or private-video state.',
    ],
    bestPractices: [
      'Reserve the player’s aspect ratio.',
      'Independent loading states.',
      'The URL can reproduce the screen.',
    ],
    production: [
      'Prefetch metadata on hover for “up next”, and cancel it if they leave.',
      'Optimistic like with a rollback if the POST fails.',
      'A restricted video is a state, not a blank player.',
    ],
    senior: [
      'Netflix-style browsing is the sibling question: rows virtualized horizontally and vertically, artwork sized, and the hero treated as LCP.',
      'Mention accessibility: the player controls, captions, and a comments list that is not a div soup.',
      'Say what you are not designing. Scope is a senior signal.',
    ],
    variations: [
      'Design the home feed instead of the watch page.',
      'How do you handle a live stream’s chat?',
      'Where do you cache the recommendation rail?',
    ],
    quiz: {
      prompt: 'Recommendations are slow. What should the watch page do?',
      options: [
        'Hold the player until the rail returns.',
        'Play the video and show a skeleton or failure only in the rail.',
        'Navigate back to home.',
        'Retry forever on the main thread.',
      ],
      answer: 1,
      explain:
        'The rail is not the product. Isolating its failure is the design. Blocking the player couples a secondary request to the critical path.',
    },
  },
  {
    id: 'sys-shop',
    moduleId: 'system',
    topic: 'Commerce',
    title: 'Design a product listing and cart',
    hook: 'Listing, product, cart. Three screens, three caches, one rule: the price the user saw should not change silently at payment.',
    difficulty: 'advanced',
    experience: ['1-3', '3-5'],
    companies: ['Amazon', 'Flipkart', 'Walmart', 'Swiggy', 'Zomato'],
    minutes: 11,
    xp: 25,
    definition:
      'A commerce frontend covers a filterable listing, a product detail page, and a cart. It is about URL state, cache freshness, optimistic UI where it is safe, and a payment step that is not optimistic.',
    why: 'This is the system design that matches retail, food, and marketplace interviews. They want filters, inventory, and what happens when two tabs disagree.',
    analogy:
      'The listing is a market stall you can browse. The product page is picking an item up. The cart is your bag. Paying is the cashier, who checks the price again because the stall’s chalkboard may have changed.',
    how: 'Filters live in the query string so a listing is shareable and back-button friendly. The list is paged or infinite, virtualized if long, and each card has a stable id. Product detail is a separate route and cache entry. The cart is a small document, optimistic on quantity, and reconciled with the server. Checkout revalidates price and stock and explains a change. It does not assume the cart snapshot was a contract.',
    whenToUse: 'Use this split whenever browsing and paying have different freshness needs.',
    whenNot: 'Do not optimistic-update a payment. Do not store the cart only in memory if a refresh should keep it. Do not index every filter combination for SEO.',
    realWorld:
      'A food app listing uses location and filters in the URL, caches the list for a short time, and shows a stale banner if revalidation says the restaurant closed. The cart survives refresh. Placing the order is a single request with an idempotency key so a double tap does not order twice.',
    exampleTitle: 'Freshness depends on the step',
    code: `listing: cache, then revalidate
product: cache by id
cart: source of truth on the server, optimistic quantity
pay: revalidate price and stock, idempotent submit`,
    exampleExplain:
      'Say the freshness out loud. Interviewers relax when you do not treat a banana and a payment as the same kind of data.',
    visual: {
      kind: 'steps',
      title: 'Three screens, stricter as you go',
      caption: 'The closer the user is to money, the less you trust a cache.',
      steps: [
        { label: 'Listing', detail: 'URL filters. Page the results. Short cache.' },
        { label: 'Product', detail: 'Route by id. Gallery that does not shift layout.' },
        { label: 'Cart', detail: 'Optimistic quantity. Server document. Survives refresh.' },
        { label: 'Pay', detail: 'Revalidate. Explain changes. Idempotent submit.' },
      ],
    },
    interviewer:
      'I ask what happens if the price changes between cart and pay. I want a visible explanation and a revalidation, not a silent charge and not a cached price treated as law.',
    followUps: [
      'How do you model out-of-stock on the listing card?',
      'Where does an idempotency key come from?',
      'How would you design a dashboard of orders differently?',
    ],
    mistakes: [
      'Filters only in component state, so refresh clears them.',
      'Optimistic payment.',
      'A cart in localStorage as the only source of truth on a shared account.',
    ],
    bestPractices: [
      'URL for browse state.',
      'Ids on list rows.',
      'One submit in flight, with a key the server can dedupe.',
    ],
    production: [
      'Show the stale price and the new price when they differ. Do not just swap the number.',
      'Images on cards are the performance budget. Size them.',
      'A 409 from the server is a state in the UI, not a generic toast that says “error”.',
    ],
    senior: [
      'A notification system is the sibling: a badge that can be slightly stale, and a panel that revalidates. Do not block checkout on the badge.',
      'Mention inventory as a race. Two users can pass the button and one should get a kind failure.',
      'Dashboards are the reporting view of this data: aggregated, filterable, and not the same cache as the listing.',
    ],
    variations: [
      'Design search suggestions in the listing header.',
      'How do you handle a guest cart that merges on login?',
      'What do you virtualize, the listing or the cart?',
    ],
    quiz: {
      prompt: 'The user double-taps “Place order”. What should the design include?',
      options: [
        'Two orders, because they tapped twice.',
        'A disabled button while the request is in flight, and an idempotency key so a retry cannot duplicate the order.',
        'An optimistic receipt before the server agrees.',
        'A cache of the payment for 24 hours.',
      ],
      answer: 1,
      explain:
        'The UI prevents the casual double tap. The key makes a retry safe. Optimism is wrong for a charge. A long cache does not solve a duplicate.',
    },
  },
  {
    id: 'sys-chat',
    moduleId: 'system',
    topic: 'Realtime',
    title: 'Design a chat thread',
    hook: 'A thread is a window over a history, plus a socket for the newest line. It is not a list you replace on every message.',
    difficulty: 'advanced',
    experience: ['1-3', '3-5'],
    companies: ['Microsoft', 'Amazon', 'Swiggy', 'Zomato', 'Atlassian'],
    minutes: 10,
    xp: 25,
    definition:
      'A chat UI loads a page of history, subscribes to new messages, sends optimistically, and reconciles the server’s id and ordering. Older history loads upward without losing the user’s scroll.',
    why: 'It tests realtime thinking, scroll anchors, and failure. Food and delivery interviews use the same shape for an order status timeline.',
    analogy:
      'History is a stack of letters already in the drawer. The socket is the mail slot. You pin the drawer so a new letter does not make you lose your place if you were reading an old one. If you were already at the bottom, the new letter may slide into view.',
    how: 'The route holds the thread id. The first paint requests the latest page. A websocket or SSE appends. Each message has a client id until the server acks. Duplicates are ignored by id. If the user is scrolled up, show “new messages” instead of yanking the scroll. Reconnect with backoff and refetch the gap so a dropped socket does not open a hole.',
    whenToUse: 'Use optimistic send for text. Use a pending state, not optimism, for payments or “cancel my order” inside the same thread.',
    whenNot: 'Do not load the entire history. Do not animate every bubble if reduced motion is set. Do not trust the client clock for order.',
    realWorld:
      'A support chat shows the latest 50 messages, sticks to the bottom when you are already there, and lets you page upward. A failed send stays in the list with a retry. The agent’s typing indicator is ephemeral and is not written into history.',
    exampleTitle: 'Client id, then server id',
    code: `send(text) {
  const clientId = crypto.randomUUID();
  this.messages.update((list) => [...list, { clientId, text, status: 'pending' }]);
  this.socket.send({ clientId, text });
}`,
    exampleExplain:
      'The bubble appears now. The ack replaces pending with the server id. A duplicate event with the same id does not append twice. A timeout marks it failed.',
    visual: {
      kind: 'steps',
      title: 'History, slot, and the scroll pin',
      caption: 'The bug everyone has shipped is the scroll jump.',
      steps: [
        { label: 'Page', detail: 'Latest N messages, not the whole thread.' },
        { label: 'Subscribe', detail: 'New messages append. Dedupe by id.' },
        { label: 'Scroll', detail: 'Stick to bottom only if the user was there.' },
        { label: 'Gap', detail: 'On reconnect, refetch what you missed.' },
      ],
    },
    interviewer:
      'I ask what happens if the socket drops for ten seconds. I want a refetch of the gap, not “we hope the socket replays”. Then I ask about the scroll.',
    followUps: [
      'How do you paginate upward without a jump?',
      'Where do read receipts live?',
      'How is a notification badge different from the thread?',
    ],
    mistakes: [
      'Replacing the whole array and losing pending messages.',
      'Autoscrolling while the user is reading history.',
      'No dedupe, so a retry shows two bubbles.',
    ],
    bestPractices: [
      'Stable keys.',
      'Optimistic only for the text, with a visible failed state.',
      'Reconnect, then heal the gap.',
    ],
    production: [
      'Virtualize very long threads. Most support chats do not need it on day one. A delivery timeline does not.',
      'Back off reconnects. A thundering herd after a blip is a production incident.',
      'Announce new messages for assistive tech without re-reading the whole thread.',
    ],
    senior: [
      'Separate the transport from the list model. The UI test should not need a real socket.',
      'Ordering is the server’s sequence, not Date.now() on two laptops.',
      'A notification system is the out-of-thread cousin: badge, panel, and a link into this route.',
    ],
    variations: [
      'How would you add image messages?',
      'What changes for a group thread?',
      'How do you design presence without lying?',
    ],
    quiz: {
      prompt: 'The user is scrolled up reading history when a new message arrives. What should the UI do?',
      options: [
        'Always jump to the bottom.',
        'Keep their place and offer a way to jump to the new message.',
        'Drop the message until they refresh.',
        'Reload the entire thread.',
      ],
      answer: 1,
      explain:
        'Forcing the scroll loses their place. The message is already in the model. A cue lets them jump when they want.',
    },
  },
  {
    id: 'sys-cache',
    moduleId: 'system',
    topic: 'Platform',
    title: 'Caching, lazy loading, and micro-frontends',
    hook: 'Cache what can be stale. Lazy-load what can be late. Split teams only when a deploy boundary is the actual pain.',
    difficulty: 'advanced',
    experience: ['3-5'],
    companies: ['Amazon', 'Walmart', 'Google', 'Adobe', 'Atlassian'],
    minutes: 10,
    xp: 25,
    definition:
      'A frontend cache keeps a response or a computed view so the next screen is fast, with a rule for when it is wrong. Lazy loading delays code or data until it is needed. A micro-frontend is a separately deployed slice of the UI, with its own cost.',
    why: 'Senior interviews bundle these because “make it scale” is vague. The precise version is freshness, payload size, and team boundaries.',
    analogy:
      'A cache is leftovers labeled with a date. Lazy loading is not carrying every pan to the table. A micro-frontend is five kitchens. You only want five kitchens if five teams would otherwise wait on one stove. Five kitchens also means five ways to salt the soup.',
    how: 'Classify data: immutable assets (cache long), a product list (cache short, revalidate), a balance (do not cache blindly). HTTP cache headers, a memory cache in the app, and the CDN do different jobs. Lazy-load routes and heavy widgets. Preload the next likely route. A micro-frontend needs a shared design system, a single router story, shared auth, and a decision about shared dependencies. Without those, you have five apps and a stylesheet war.',
    whenToUse:
      'Cache public images and versioned scripts for a long time. Revalidate JSON the user expects to be recent. Lazy-load anything not on the first screen. Consider micro-frontends when independent release is worth the platform cost.',
    whenNot:
      'Do not cache a personalized price for a day. Do not lazy-load the component that is your LCP. Do not introduce micro-frontends to organize folders. Folders are free.',
    realWorld:
      'A marketplace shell is one app. The heavy seller-analytics chart is a deferred bundle. Product JSON revalidates on focus. Static assets are hashed and cached forever. A second team can own a route inside the same repo and pipeline long before they need a separate runtime.',
    exampleTitle: 'Label the leftovers',
    code: `logo.svg        cache for a year, filename is hashed
product list    cache for a minute, revalidate on focus
wallet balance  no stale display without a refresh time
admin chart     lazy route, not in the shopper bundle`,
    exampleExplain:
      'The interview answer is the table, not the word “Redis”. Redis might exist. The user-facing contract is this table.',
    visual: {
      kind: 'compare',
      title: 'Split code before you split runtimes',
      caption: 'Lazy routes solve bundle size. Micro-frontends solve deploy ownership. Do not mix up the pains.',
      left: {
        title: 'Lazy loading',
        points: ['Smaller initial script', 'One app, one design system', 'The usual answer'],
      },
      right: {
        title: 'Micro-frontend',
        points: ['Separate deploy', 'Shared shell contract', 'A platform you must staff'],
      },
    },
    interviewer:
      'I ask what you would cache on a product page, then I ask if you would split the company into micro-frontends. The second answer should be “only if…”, with the costs named.',
    followUps: [
      'What is the difference between stale-while-revalidate and a spinner?',
      'How do you invalidate a cached list after the user edits an item?',
      'What shared things make micro-frontends painful?',
    ],
    mistakes: [
      'A memory cache with no max size.',
      'Caching an authenticated response on a shared CDN.',
      'A micro-frontend per component.',
    ],
    bestPractices: [
      'Name freshness per resource.',
      'Hash static files.',
      'One design system, whatever the deploy model.',
    ],
    production: [
      'A stale banner beats a silent wrong price.',
      'Preload the next route on intent (hover or idle), and measure whether it helped.',
      'If you adopt micro-frontends, write the shared-dependency policy before the second app exists.',
    ],
    senior: [
      'Most “we need micro-frontends” conversations are “we need better boundaries in one repo”.',
      'Cache invalidation is the product question: what is the user allowed to see that is slightly old?',
      'Performance, accessibility, and a boring deploy beat an architecture diagram.',
    ],
    variations: [
      'How would you cache a notification count?',
      'What does a service worker add that HTTP cache does not?',
      'How do you roll back one micro-frontend without the shell?',
    ],
    quiz: {
      prompt: 'A team of four wants micro-frontends so folders are cleaner. What do you recommend?',
      options: [
        'Split immediately, one app per page.',
        'Keep one deployable app, with lazy routes and code boundaries, until independent release is a real need.',
        'Cache the entire app in localStorage instead.',
        'Put each component in an iframe.',
      ],
      answer: 1,
      explain:
        'Folder cleanliness is not a runtime boundary. Lazy routes give you the performance win. Micro-frontends add a platform you do not need yet.',
    },
  },
];

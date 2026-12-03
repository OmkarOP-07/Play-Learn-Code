import {
  Accessibility,
  Boxes,
  Bug,
  Code,
  Globe,
  LayoutGrid,
  MonitorSmartphone,
  MousePointerClick,
  Palette,
  Sparkles,
} from "lucide-react";

export const WEB_CHAPTERS = [
  {
    id: "web-html",
    shortTitle: "HTML & A11y",
    title: "HTML5 & Accessibility",
    mission: "Structure the Web",
    games: [
      {
        id: "web-html",
        slug: "html",
        title: "Semantic HTML Architect",
        mission: "Meaningful Markup",
        description: "Assemble a clean semantic HTML5 page layout using header, nav, main, article, and footer.",
        type: "blocks",
        icon: Code,
        reward: 10,
        requiredPoints: 0,
        path: "/web/html",
        takeaways: [
          "Semantic tags (<header>, <nav>, <main>, <footer>) improve SEO and screen-reader navigation.",
          "Avoid wrapping everything in generic <div> tags when semantic elements exist.",
        ],
        levels: [
          {
            title: "Semantic Page Skeleton",
            task: "Build an accessible HTML5 page",
            description: "Place the semantic landmark tags in their proper structural order.",
            slots: [
              { id: "top", label: "page header", acceptType: "landmark" },
              { id: "mid", label: "primary content", acceptType: "landmark" },
              { id: "bot", label: "page footer", acceptType: "landmark" },
            ],
            lines: [
              { indent: 0, prefix: "<body>" },
              { indent: 1, slotId: "top", suffix: "<nav>Links</nav></header>" },
              { indent: 1, slotId: "mid", suffix: "<article>Lesson</article></main>" },
              { indent: 1, slotId: "bot", suffix: "<p>© 2026 CodeQuest</p></footer>" },
              { indent: 0, prefix: "</body>" },
            ],
            cards: [
              { id: "l1", text: "<header>", type: "landmark" },
              { id: "l2", text: "<main>", type: "landmark" },
              { id: "l3", text: "<footer>", type: "landmark" },
              { id: "l4", text: "<div>", type: "landmark" },
            ],
            solution: { top: "<header>", mid: "<main>", bot: "<footer>" },
            expectedOutput: ["Valid HTML5 landmarks: <header> -> <main> -> <footer>"],
          },
        ],
      },
      {
        id: "web-forms",
        slug: "forms",
        title: "Forms & Accessibility Detective",
        mission: "A11y Bug Hunt",
        description: "Spot and fix broken HTML form labels, missing alt text, and inaccessible clickable elements.",
        type: "bughunt",
        icon: Accessibility,
        reward: 10,
        requiredPoints: 10,
        path: "/web/forms",
        takeaways: [
          "Pair <label for=\"id\"> with matching input ids for keyboard & screen reader users.",
          "Use <button> for actions instead of non-focusable <div> elements.",
        ],
        levels: [
          {
            kind: "bug",
            title: "Fix Unlabeled Email Input",
            prompt: "Screen readers cannot announce what this input is for. Choose the accessible HTML fix.",
            snippet: '<label>Email</label>\n<input type="text" placeholder="you@example.com" />',
            options: [
              '<label for="email">Email</label>\n<input id="email" type="email" required />',
              '<div class="label">Email</div>\n<input type="text" />',
              '<span title="email">Email</span><input />',
            ],
            correctIndex: 0,
            explanation: "Linking <label for=\"email\"> to id=\"email\" with type=\"email\" adds accessibility and built-in validation.",
          },
          {
            kind: "bug",
            title: "Fix Non-Keyboard Clickable Control",
            prompt: "Keyboard users pressing Tab/Enter cannot trigger a clickable <div>. Pick the accessible fix.",
            snippet: '<div class="btn" onclick="submitForm()">Save</div>',
            options: [
              '<button type="submit" class="btn">Save</button>',
              '<span onclick="submitForm()">Save</span>',
              '<p class="btn">Save</p>',
            ],
            correctIndex: 0,
            explanation: "Native <button> elements automatically support Tab focus, Enter/Space activation, and screen reader roles.",
          },
        ],
      },
    ],
  },
  {
    id: "web-design-layout",
    shortTitle: "Web Design: Layout",
    title: "Web Design: Box Model, Flexbox & Grid",
    mission: "Master CSS Layout",
    games: [
      {
        id: "web-boxmodel",
        slug: "box-model",
        title: "CSS Box Model & Spacing Lab",
        mission: "Web Design",
        description: "Tune padding, border, margin, and box-sizing live until your card matches the target spacing.",
        type: "design",
        icon: Boxes,
        reward: 10,
        requiredPoints: 20,
        path: "/web/box-model",
        takeaways: [
          "Padding creates breathing room inside the border; margin separates elements outside.",
          "box-sizing: border-box keeps width predictable by including padding and border.",
        ],
        levels: [
          {
            mode: "box-model",
            title: "Match Card Spacing & Border",
            goal: "Adjust Padding to 24px, Border to 4px, Margin to 16px, and Box Sizing to border-box.",
            initial: { padding: 8, border: 1, margin: 0, boxSizing: "content-box" },
            target: { padding: 24, border: 4, margin: 16, boxSizing: "border-box" },
            controls: [
              { key: "padding", label: "padding", unit: "px", options: [8, 16, 24, 32] },
              { key: "border", label: "border-width", unit: "px", options: [1, 2, 4, 8] },
              { key: "margin", label: "margin", unit: "px", options: [0, 8, 16, 24] },
              { key: "boxSizing", label: "box-sizing", options: ["content-box", "border-box"] },
            ],
          },
        ],
      },
      {
        id: "web-flexbox",
        slug: "flexbox",
        title: "Flexbox Alignment Studio",
        mission: "Web Design",
        description: "Align navigation items and hero CTAs in real time with justify-content, align-items, and gap.",
        type: "design",
        icon: Sparkles,
        reward: 10,
        requiredPoints: 30,
        path: "/web/flexbox",
        takeaways: [
          "justify-content aligns along the main axis; align-items aligns along the cross axis.",
          "gap adds clean spacing between flex items without awkward edge margins.",
        ],
        levels: [
          {
            mode: "flexbox",
            title: "Center & Space Out Navbar Items",
            goal: "Use flex-direction: row, justify-content: space-between, align-items: center, and gap: 16px.",
            initial: { flexDirection: "row", justifyContent: "flex-start", alignItems: "flex-start", gap: 4 },
            target: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 16 },
            controls: [
              { key: "flexDirection", label: "flex-direction", options: ["row", "column"] },
              {
                key: "justifyContent",
                label: "justify-content",
                options: ["flex-start", "center", "space-between", "flex-end"],
              },
              { key: "alignItems", label: "align-items", options: ["flex-start", "center", "flex-end"] },
              { key: "gap", label: "gap", unit: "px", options: [4, 8, 16, 24] },
            ],
          },
          {
            mode: "flexbox",
            title: "Vertical Centered Stack",
            goal: "Stack items vertically (column) centered on both axes with a 16px gap.",
            initial: { flexDirection: "row", justifyContent: "flex-start", alignItems: "flex-start", gap: 4 },
            target: { flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 16 },
            controls: [
              { key: "flexDirection", label: "flex-direction", options: ["row", "column"] },
              {
                key: "justifyContent",
                label: "justify-content",
                options: ["flex-start", "center", "space-between"],
              },
              { key: "alignItems", label: "align-items", options: ["flex-start", "center", "flex-end"] },
              { key: "gap", label: "gap", unit: "px", options: [4, 8, 16, 24] },
            ],
          },
        ],
      },
      {
        id: "web-grid",
        slug: "grid",
        title: "CSS Grid Blueprint Studio",
        mission: "Web Design",
        description: "Design multi-column bento and dashboard grids using CSS Grid tracks and gaps.",
        type: "design",
        icon: LayoutGrid,
        reward: 10,
        requiredPoints: 40,
        path: "/web/grid",
        takeaways: [
          "CSS Grid excels at 2-dimensional layouts (rows and columns together).",
          "Use fr units like `repeat(3, 1fr)` or asymmetric `1fr 2fr` for fluid columns.",
        ],
        levels: [
          {
            mode: "grid",
            title: "3-Column Dashboard Grid",
            goal: "Set grid-template-columns to repeat(3, 1fr) and gap to 16px.",
            initial: { columns: "1fr", gap: 4 },
            target: { columns: "repeat(3, 1fr)", gap: 16 },
            controls: [
              {
                key: "columns",
                label: "grid-template-columns",
                options: ["1fr", "repeat(2, 1fr)", "repeat(3, 1fr)", "1fr 2fr"],
              },
              { key: "gap", label: "gap", unit: "px", options: [4, 8, 16, 24] },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "web-design-ux",
    shortTitle: "Web Design: UI/UX",
    title: "Web Design: Visual Hierarchy & Responsive UX",
    mission: "Design Systems",
    games: [
      {
        id: "web-design-ui",
        slug: "design-principles",
        title: "UI Contrast, Typography & Hierarchy",
        mission: "Visual Design",
        description: "Fix low-contrast text, cramped padding, and weak heading scale to meet WCAG AA standards.",
        type: "design",
        icon: Palette,
        reward: 10,
        requiredPoints: 50,
        path: "/web/design-principles",
        takeaways: [
          "Ensure strong text-to-background contrast (WCAG AA >= 4.5:1 for body text).",
          "Clear typographic hierarchy and generous padding make cards scannable.",
        ],
        levels: [
          {
            mode: "ui-design",
            title: "Fix Card Accessibility & Hierarchy",
            goal: "Switch contrast to High (WCAG AA), heading size to 24px, border-radius to 16px, and padding to 24px.",
            initial: { contrast: "low", headingSize: 14, radius: 0, padding: 8 },
            target: { contrast: "high", headingSize: 24, radius: 16, padding: 24 },
            controls: [
              { key: "contrast", label: "color-contrast", options: ["low", "high"] },
              { key: "headingSize", label: "heading font-size", unit: "px", options: [14, 18, 24, 30] },
              { key: "radius", label: "border-radius", unit: "px", options: [0, 8, 16, 24] },
              { key: "padding", label: "card padding", unit: "px", options: [8, 16, 24, 32] },
            ],
          },
        ],
      },
      {
        id: "web-responsive",
        slug: "responsive",
        title: "Responsive Media Queries Lab",
        mission: "Mobile-First CSS",
        description: "Write responsive CSS rules and test them across live Mobile, Tablet, and Desktop viewports.",
        type: "terminal",
        icon: MonitorSmartphone,
        reward: 10,
        requiredPoints: 60,
        path: "/web/responsive",
        takeaways: [
          "Mobile-first CSS defines 1-column defaults and expands at @media (min-width: 768px).",
          "Test breakpoints across mobile, tablet, and desktop widths to prevent horizontal overflow.",
        ],
        levels: [
          {
            title: "Responsive 2-Column Grid Breakpoint",
            goalBadge: "Media Queries",
            filename: "styles.css",
            previewMode: "css",
            previewHtml:
              '<div class="grid"><div class="card">Card 1</div><div class="card">Card 2</div></div>',
            prompt:
              "Add a @media (min-width: 768px) rule that switches .grid to 2 equal columns (grid-template-columns: repeat(2, 1fr);).",
            starterCode: `.grid {\n  display: grid;\n  grid-template-columns: 1fr;\n  gap: 12px;\n}\n.card {\n  background: #4f46e5;\n  padding: 16px;\n  border-radius: 10px;\n}\n/* Add @media (min-width: 768px) rule below */\n`,
            hint: "@media (min-width: 768px) { .grid { grid-template-columns: repeat(2, 1fr); } }",
            checks: [
              { regex: "@media\\s*\\(\\s*min-width\\s*:\\s*768px\\s*\\)", message: "Add @media (min-width: 768px) { ... }." },
              { regex: "grid-template-columns\\s*:\\s*(repeat\\(\\s*2\\s*,\\s*1fr\\s*\\)|1fr\\s+1fr)", message: "Set grid-template-columns: repeat(2, 1fr) inside the media query." },
            ],
            successOutput: ["Mobile: 1 column | Tablet/Desktop (>=768px): 2 columns!"],
          },
        ],
      },
    ],
  },
  {
    id: "web-js-dev",
    shortTitle: "JS & Live App",
    title: "Web Dev: JavaScript, DOM & Async APIs",
    mission: "Interactive Logic",
    games: [
      {
        id: "web-dom",
        slug: "dom",
        title: "JavaScript DOM & Events",
        mission: "Browser Interactivity",
        description: "Connect DOM queries, click event listeners, and class toggles to make UI elements interactive.",
        type: "blocks",
        icon: MousePointerClick,
        reward: 10,
        requiredPoints: 70,
        path: "/web/dom",
        takeaways: [
          "document.querySelector selects the first matching DOM element.",
          "addEventListener('click', ...) keeps behavior cleanly separated from HTML.",
        ],
        levels: [
          {
            title: "Wire a Theme Toggle Button",
            task: "Select button and toggle dark class",
            description: "Place the DOM selector, event listener, and classList toggle blocks.",
            slots: [
              { id: "sel", label: "DOM selector", acceptType: "selector" },
              { id: "evt", label: "event name", acceptType: "event" },
              { id: "act", label: "DOM update", acceptType: "action" },
            ],
            lines: [
              { indent: 0, prefix: "const btn =", slotId: "sel", suffix: ";" },
              { indent: 0, prefix: "btn.addEventListener(", slotId: "evt", suffix: ", () => {" },
              { indent: 1, slotId: "act" },
              { indent: 0, prefix: "});" },
            ],
            cards: [
              { id: "s1", text: 'document.querySelector("#themeBtn")', type: "selector" },
              { id: "s2", text: "window.location.href", type: "selector" },
              { id: "e1", text: '"click"', type: "event" },
              { id: "e2", text: '"hover"', type: "event" },
              { id: "a1", text: 'document.body.classList.toggle("dark");', type: "action" },
              { id: "a2", text: "console.clear();", type: "action" },
            ],
            solution: {
              sel: 'document.querySelector("#themeBtn")',
              evt: '"click"',
              act: 'document.body.classList.toggle("dark");',
            },
            expectedOutput: ["Theme toggle wired to #themeBtn click event!"],
          },
        ],
      },
      {
        id: "web-async",
        slug: "async",
        title: "Fetch API & Async/Await Detective",
        mission: "Async Bug Hunt",
        description: "Fix missing await keywords, response.ok checks, and error handling in async API calls.",
        type: "bughunt",
        icon: Bug,
        reward: 10,
        requiredPoints: 80,
        path: "/web/async",
        takeaways: [
          "Both fetch(url) and response.json() return Promises and need await.",
          "Always check if (!res.ok) because fetch() only rejects on network failures, not HTTP 404/500.",
        ],
        levels: [
          {
            kind: "bug",
            title: "Fix Unawaited Fetch & JSON",
            prompt: "This function logs `[object Promise]` instead of JSON data. Pick the correct fix.",
            snippet: "async function loadUser() {\n  const res = fetch('/api/user');\n  const data = res.json();\n  return data;\n}",
            options: [
              "const res = await fetch('/api/user');\nif (!res.ok) throw new Error('HTTP error');\nconst data = await res.json();",
              "const res = syncFetch('/api/user');\nreturn res.parse();",
              "const res = fetch('/api/user').then();",
            ],
            correctIndex: 0,
            explanation: "Both fetch() and res.json() are asynchronous and require await, plus a res.ok check.",
          },
        ],
      },
      {
        id: "web-live-sandbox",
        slug: "live-sandbox",
        title: "Live HTML/CSS/JS Component Studio",
        mission: "Full Component Build",
        description: "Build a live interactive badge card combining semantic HTML, CSS styling, and JS click handling.",
        type: "terminal",
        icon: Globe,
        reward: 10,
        requiredPoints: 90,
        path: "/web/live-sandbox",
        takeaways: [
          "HTML defines structure, CSS controls presentation, and JS drives interactivity.",
          "You can prototype full web components quickly in a live browser sandbox.",
        ],
        levels: [
          {
            title: "Build an Interactive Counter Card",
            goalBadge: "HTML + CSS + JS",
            filename: "index.html",
            previewMode: "html",
            prompt:
              "Add a <button> inside the card and an inline <script> click listener that increments the #count span.",
            starterCode: `<!doctype html>
<html>
<head>
  <style>
    body { font-family: system-ui; background: #1e1b4b; color: white; display: grid; place-items: center; height: 90vh; margin: 0; }
    .card { background: rgba(255,255,255,0.1); padding: 24px; border-radius: 16px; text-align: center; }
    button { background: #6366f1; color: white; border: none; padding: 10px 18px; border-radius: 10px; cursor: pointer; font-weight: 600; }
  </style>
</head>
<body>
  <div class="card">
    <h2>Likes: <span id="count">0</span></h2>
    <!-- Add a <button id="likeBtn">Like</button> and <script> below -->
  </div>
</body>
</html>`,
            hint: 'Add <button id="likeBtn">Like</button> and <script>document.getElementById("likeBtn").addEventListener("click", () => { const el = document.getElementById("count"); el.textContent = Number(el.textContent) + 1; });</script>',
            checks: [
              { regex: "<button[^>]*>", message: "Include a <button> element inside the card." },
              { regex: "<script>[\\s\\S]*addEventListener\\s*\\(\\s*[\"']click[\"']", message: "Add a <script> with a click addEventListener." },
            ],
            successOutput: ["Interactive HTML + CSS + JS component rendered and verified!"],
          },
        ],
      },
    ],
  },
];

export const WEB_GAMES = WEB_CHAPTERS.flatMap((c) => c.games);

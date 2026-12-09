
const lectureCatalog = [
    {
        id: "html-first-page",
        course: "HTML",
        videoId: "HcOc7P5BMi4",
        videoTitle: "HTML Tutorial for Beginners | Complete HTML with Notes & Code",
        videoUrl: "https://www.youtube.com/watch?v=HcOc7P5BMi4",
        title: "Build your first HTML page",
        duration: "6 min",
        level: "Beginner",
        summary: "Learn the basic structure every web page needs and add a clear heading and paragraph.",
        takeaways: [
            "Use a doctype and language attribute to describe your document.",
            "Keep page information in head and visible content in body.",
            "Choose headings in a logical order."
        ],
        example: `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>My first page</title>
</head>
<body>
  <h1>Hello, web!</h1>
  <p>I made my first page.</p>
</body>
</html>`
    },
    {
        id: "html-semantic-forms",
        course: "HTML",
        videoId: "HcOc7P5BMi4",
        videoTitle: "HTML Tutorial for Beginners | Complete HTML with Notes & Code",
        videoUrl: "https://www.youtube.com/watch?v=HcOc7P5BMi4",
        title: "Semantic structure and accessible forms",
        duration: "8 min",
        level: "Beginner",
        summary: "Use meaningful page landmarks and connect form labels to their inputs.",
        takeaways: [
            "Use header, main, nav, and footer to describe page regions.",
            "A label with a matching for and id makes a form easier to use.",
            "Use the input type that best matches the information."
        ],
        example: `<main>
  <h1>Join the newsletter</h1>
  <form>
    <label for="email">Email address</label>
    <input id="email" name="email" type="email" required>
    <button type="submit">Join</button>
  </form>
</main>`
    },
    {
        id: "css-box-model",
        course: "CSS",
        videoId: "ESnrn1kAD4E",
        videoTitle: "CSS Tutorial for Beginners | Complete CSS with Project, Notes & Code",
        videoUrl: "https://www.youtube.com/watch?v=ESnrn1kAD4E",
        title: "Selectors and the box model",
        duration: "7 min",
        level: "Beginner",
        summary: "Target elements with selectors and control the space around each box.",
        takeaways: [
            "A class selector starts with a dot.",
            "Content, padding, border, and margin make up the box model.",
            "Use border-box sizing to make dimensions easier to predict."
        ],
        example: `.card {
  box-sizing: border-box;
  padding: 1.25rem;
  border: 1px solid #cbd5e1;
  margin: 1rem 0;
  border-radius: 12px;
}`
    },
    {
        id: "css-flexbox",
        course: "CSS",
        videoId: "ESnrn1kAD4E",
        videoTitle: "CSS Tutorial for Beginners | Complete CSS with Project, Notes & Code",
        videoUrl: "https://www.youtube.com/watch?v=ESnrn1kAD4E",
        title: "Create a responsive layout with Flexbox",
        duration: "8 min",
        level: "Beginner",
        summary: "Arrange cards in a flexible row that wraps neatly on smaller screens.",
        takeaways: [
            "display: flex places children in a flexible layout.",
            "gap adds space without extra margins on each card.",
            "flex-wrap lets content move onto another row."
        ],
        example: `.card-list {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.card {
  flex: 1 1 220px;
}`
    },
    {
        id: "js-variables",
        course: "JavaScript",
        videoId: "VlPiVmYuoqw",
        videoTitle: "JavaScript Tutorial (2024) for Beginners to Pro",
        videoUrl: "https://www.youtube.com/watch?v=VlPiVmYuoqw",
        title: "Variables and useful data types",
        duration: "6 min",
        level: "Beginner",
        summary: "Store values with const and let, then combine text and numbers in a clear way.",
        takeaways: [
            "Use const when you will not reassign a variable.",
            "Use let when the value needs to change.",
            "Strings, numbers, and booleans are common everyday types."
        ],
        example: `const learner = "Alex";
let lessonsComplete = 1;
const isLearning = true;

lessonsComplete += 1;
console.log(learner, lessonsComplete, isLearning);`
    },
    {
        id: "js-dom-events",
        course: "JavaScript",
        videoId: "VlPiVmYuoqw",
        videoTitle: "JavaScript Tutorial (2024) for Beginners to Pro",
        videoUrl: "https://www.youtube.com/watch?v=VlPiVmYuoqw",
        title: "Make a page respond to a click",
        duration: "8 min",
        level: "Beginner",
        summary: "Listen for a button click and update the page with textContent.",
        takeaways: [
            "Select the element you want to update.",
            "addEventListener connects an event to a function.",
            "textContent safely updates visible text."
        ],
        example: `<button id="helloButton">Say hello</button>
<p id="message"></p>

<script>
const button = document.querySelector("#helloButton");
const message = document.querySelector("#message");

button.addEventListener("click", () => {
  message.textContent = "Nice work — your page is interactive!";
});
</script>`
    }
];

const courseVideoSources = {
    HTML: {
        id: "HcOc7P5BMi4",
        title: "HTML Tutorial for Beginners | Complete HTML with Notes & Code"
    },
    CSS: {
        id: "ESnrn1kAD4E",
        title: "CSS Tutorial for Beginners | Complete CSS with Project, Notes & Code"
    },
    JavaScript: {
        id: "VlPiVmYuoqw",
        title: "JavaScript Tutorial (2024) for Beginners to Pro"
    }
};

function createAdditionalLecture(course, id, title, summary, takeaways, example, level = "Beginner") {
    const video = courseVideoSources[course];

    return {
        id,
        course,
        videoId: video.id,
        videoTitle: video.title,
        videoUrl: "https://www.youtube.com/watch?v=" + video.id,
        title,
        duration: "8 min",
        level,
        summary,
        takeaways,
        example
    };
}

lectureCatalog.push(
    createAdditionalLecture(
        "HTML", "html-head-meta", "Page titles and metadata",
        "Describe a page in the browser tab and give it a useful search summary.",
        ["Put the title inside head.", "Use a short description meta tag.", "Keep character encoding near the top of the document."],
        `<head>
  <meta charset="UTF-8">
  <meta name="description" content="A beginner guide to HTML">
  <title>My learning page</title>
</head>`
    ),
    createAdditionalLecture(
        "HTML", "html-text-emphasis", "Readable text and emphasis",
        "Use paragraphs and meaningful emphasis instead of styling text with spaces.",
        ["Use p for a paragraph.", "Use strong for importance and em for emphasis.", "Keep headings in a logical hierarchy."],
        `<article>
  <h2>Study tip</h2>
  <p><strong>Practice daily</strong> and <em>take short breaks</em>.</p>
</article>`
    ),
    createAdditionalLecture(
        "HTML", "html-links-nav", "Links and page navigation",
        "Connect pages with links and make navigation labels clear.",
        ["Use a for a hyperlink.", "Use descriptive link text.", "Use a fragment id for links within a page."],
        `<nav aria-label="Main navigation">
  <a href="#projects">Projects</a>
</nav>
<section id="projects">
  <h2>Projects</h2>
</section>`
    ),
    createAdditionalLecture(
        "HTML", "html-images-alt", "Images and alternative text",
        "Add images with meaningful alternative text so their purpose is available to everyone.",
        ["Use alt to describe informative images.", "Use an empty alt for purely decorative images.", "Set width and height to reduce layout shifts."],
        `<img
  src="study-desk.jpg"
  alt="Notebook and laptop on a study desk"
  width="640"
  height="400"
>`
    ),
    createAdditionalLecture(
        "HTML", "html-lists", "Organize ideas with lists",
        "Choose ordered or unordered lists to make information easier to scan.",
        ["Use ul when order does not matter.", "Use ol for steps that must stay in order.", "Each list item belongs inside li."],
        `<ol>
  <li>Write the page structure.</li>
  <li>Add the content.</li>
  <li>Check it in a browser.</li>
</ol>`
    ),
    createAdditionalLecture(
        "HTML", "html-tables", "Show structured data in tables",
        "Use table markup for data that naturally has rows and columns.",
        ["Use th for a header cell.", "Add a caption to describe the table.", "Do not use tables to lay out a page."],
        `<table>
  <caption>Weekly study plan</caption>
  <tr><th scope="col">Day</th><th scope="col">Topic</th></tr>
  <tr><td>Monday</td><td>HTML</td></tr>
</table>`
    ),
    createAdditionalLecture(
        "HTML", "html-form-controls", "Form controls and labels",
        "Collect information with input controls that match the type of answer.",
        ["Connect each label to an input id.", "Use email for email addresses.", "Give controls a name so submitted data has a key."],
        `<label for="studentEmail">Email</label>
<input id="studentEmail" name="email" type="email">
<label for="studyHours">Study hours</label>
<input id="studyHours" name="hours" type="number" min="0">`
    ),
    createAdditionalLecture(
        "HTML", "html-form-validation", "Built-in form validation",
        "Use browser validation to catch missing or incorrectly formatted values.",
        ["required prevents empty submission.", "Use min and max for numeric ranges.", "Pair validation with clear instructions."],
        `<form>
  <label for="username">Username</label>
  <input id="username" name="username" required minlength="3">
  <button type="submit">Continue</button>
</form>`
    ),
    createAdditionalLecture(
        "HTML", "html-details-summary", "Expandable details",
        "Use native disclosure elements for optional information without custom JavaScript.",
        ["details creates a disclosure widget.", "summary is the visible label.", "Keep the summary text clear about what opens."],
        `<details>
  <summary>What should I practice?</summary>
  <p>Build a small page and test it with a keyboard.</p>
</details>`
    ),
    createAdditionalLecture(
        "HTML", "html-media", "Audio and video elements",
        "Add media with native controls and provide accessible supporting text.",
        ["Add controls so visitors can start and pause media.", "Use a captions track for video.", "Prefer compressed media files."],
        `<video controls width="640">
  <source src="lesson.mp4" type="video/mp4">
  <track src="captions.vtt" kind="captions" srclang="en" label="English">
  Your browser does not support video.
</video>`,
        "Intermediate"
    ),
    createAdditionalLecture(
        "HTML", "html-data-attributes", "Custom data attributes",
        "Attach small pieces of page-specific data to an element with data attributes.",
        ["Custom attributes begin with data-.", "Keep values useful to the page, not secret.", "JavaScript can read them through dataset."],
        `<button data-topic="html" data-level="beginner">
  Open HTML lessons
</button>`
    ),
    createAdditionalLecture(
        "HTML", "html-accessibility", "Keyboard-friendly HTML",
        "Make interactive content usable without a mouse by choosing native controls.",
        ["Buttons and links work with a keyboard by default.", "Keep a visible focus indicator.", "Use a button for actions and a link for navigation."],
        `<a href="#notes">Go to notes</a>
<button type="button">Save lesson</button>
<section id="notes"><h2>Notes</h2></section>`
    ),
    createAdditionalLecture(
        "HTML", "html-responsive-viewport", "Set up a responsive page",
        "Tell mobile browsers to size the page to the device width.",
        ["Include the viewport meta tag.", "Avoid fixed-width page layouts.", "Check the page at narrow widths."],
        `<meta name="viewport" content="width=device-width, initial-scale=1">
<main>
  <h1>Learning on any screen</h1>
  <p>This page can adapt to a phone or laptop.</p>
</main>`
    ),
    createAdditionalLecture(
        "CSS", "css-specificity", "Selectors and specificity",
        "Target elements precisely and understand which matching rule wins.",
        ["A class selector is reusable.", "More specific selectors can override general ones.", "Avoid adding ids only to increase specificity."],
        `.notice { color: #334155; }
.notice--success { color: #166534; }`
    ),
    createAdditionalLecture(
        "CSS", "css-typography", "Readable typography",
        "Choose a comfortable font size and line height for long reading.",
        ["Use a sensible font stack.", "Line height improves paragraph readability.", "Keep line length comfortable."],
        `body {
  font-family: system-ui, sans-serif;
  line-height: 1.6;
}
h1 { line-height: 1.15; }`
    ),
    createAdditionalLecture(
        "CSS", "css-colors-variables", "Color and reusable variables",
        "Define a small color palette once and reuse it across the interface.",
        ["Custom properties begin with --.", "Read a variable with var().", "Check text and background contrast."],
        `:root {
  --brand: #1d4ed8;
  --text: #172554;
}
a { color: var(--brand); }
body { color: var(--text); }`
    ),
    createAdditionalLecture(
        "CSS", "css-spacing-scale", "Consistent spacing",
        "Use a small spacing scale to make layouts feel intentional.",
        ["Padding is inside an element.", "Margin separates neighboring elements.", "Use gap for spacing between flex or grid items."],
        `.lesson-list {
  display: grid;
  gap: 1rem;
  padding: 1.5rem;
}`
    ),
    createAdditionalLecture(
        "CSS", "css-grid", "Build a grid of cards",
        "Use CSS Grid to create columns that adapt to the available space.",
        ["display: grid creates a grid formatting context.", "minmax sets a flexible column range.", "auto-fit fills the row with available columns."],
        `.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 1rem;
}`
    ),
    createAdditionalLecture(
        "CSS", "css-media-queries", "Responsive breakpoints",
        "Adjust a layout when the available screen width changes.",
        ["Start with a layout that works on small screens.", "Use min-width when enhancing wider screens.", "Breakpoints should follow the content."],
        `.course-layout { display: grid; gap: 1rem; }
@media (min-width: 700px) {
  .course-layout { grid-template-columns: 2fr 1fr; }
}`
    ),
    createAdditionalLecture(
        "CSS", "css-position", "Positioning elements",
        "Position badges and overlays relative to a meaningful container.",
        ["A positioned ancestor can anchor an absolute child.", "Fixed elements are positioned relative to the viewport.", "Use normal flow for most page content."],
        `.card { position: relative; }
.card-badge {
  position: absolute;
  top: 0.75rem;
  right: 0.75rem;
}`
    ),
    createAdditionalLecture(
        "CSS", "css-pseudo-classes", "Interactive states",
        "Give links and buttons clear hover, focus, and disabled states.",
        ["Use :hover for pointer feedback.", "Use :focus-visible for keyboard focus.", "Keep disabled controls visually distinct."],
        `.action:hover { background: #1e40af; }
.action:focus-visible { outline: 3px solid #f59e0b; }
.action:disabled { opacity: 0.55; }`
    ),
    createAdditionalLecture(
        "CSS", "css-responsive-images", "Responsive images",
        "Prevent images from overflowing their containers on smaller screens.",
        ["Set max-width to 100%.", "height: auto preserves the aspect ratio.", "Use object-fit when an image needs a fixed frame."],
        `.article-image {
  display: block;
  max-width: 100%;
  height: auto;
}`
    ),
    createAdditionalLecture(
        "CSS", "css-form-styles", "Style accessible form controls",
        "Make form controls easy to identify and comfortable to use.",
        ["Labels should remain visible.", "Use full-width controls when helpful.", "Never remove focus styling without an accessible replacement."],
        `input, select, textarea {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #94a3b8;
  border-radius: 0.5rem;
}`
    ),
    createAdditionalLecture(
        "CSS", "css-transitions", "Smooth state transitions",
        "Add a subtle transition to a state change without slowing down interaction.",
        ["Transition only properties that need animation.", "Keep durations short.", "Respect reduced-motion preferences."],
        `.lesson-card {
  transition: transform 160ms ease, box-shadow 160ms ease;
}
.lesson-card:hover { transform: translateY(-3px); }`
    ),
    createAdditionalLecture(
        "CSS", "css-borders-shadows", "Borders and depth",
        "Use borders and shadows to separate surfaces without adding visual clutter.",
        ["Use a light border to define edges.", "Keep shadows subtle.", "Maintain contrast in dark and light themes."],
        `.panel {
  border: 1px solid #dbeafe;
  border-radius: 1rem;
  box-shadow: 0 8px 24px rgb(15 23 42 / 8%);
}`
    ),
    createAdditionalLecture(
        "CSS", "css-motion", "Animations with reduced motion",
        "Animate a small visual cue while honoring a visitor's motion preference.",
        ["Use keyframes for repeated animation.", "Avoid motion that blocks reading.", "Disable nonessential motion when reduced motion is requested."],
        `@keyframes arrive {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}
@media (prefers-reduced-motion: reduce) {
  .notice { animation: none; }
}`,
        "Intermediate"
    ),
    createAdditionalLecture(
        "JavaScript", "js-types-operators", "Values and operators",
        "Combine numbers and compare values to make simple decisions.",
        ["Numbers support arithmetic operators.", "=== compares without type coercion.", "Use descriptive variable names."],
        `const completed = 8;
const total = 10;
const progress = completed / total;
console.log(progress === 0.8);`
    ),
    createAdditionalLecture(
        "JavaScript", "js-conditionals", "Choose a path with conditionals",
        "Run different code depending on a learner's progress.",
        ["if runs when its condition is true.", "else handles the alternative path.", "Use === for strict comparisons."],
        `const score = 82;
if (score >= 80) {
  console.log("Great progress!");
} else {
  console.log("Keep practicing.");
}`
    ),
    createAdditionalLecture(
        "JavaScript", "js-loops", "Repeat work with a loop",
        "Use a loop to process each item instead of writing repeated statements.",
        ["A for loop is useful when you know the repeat count.", "Update the counter to avoid an endless loop.", "Use const for values that do not change."],
        `const topics = ["HTML", "CSS", "JavaScript"];
for (let index = 0; index < topics.length; index += 1) {
  console.log(topics[index]);
}`
    ),
    createAdditionalLecture(
        "JavaScript", "js-functions", "Create reusable functions",
        "Wrap a clear task in a function and pass the values it needs.",
        ["Parameters are the function inputs.", "Return a value when the caller needs a result.", "Keep each function focused."],
        `function getProgress(done, total) {
  return Math.round((done / total) * 100);
}
console.log(getProgress(3, 4));`
    ),
    createAdditionalLecture(
        "JavaScript", "js-arrays", "Store ordered values in arrays",
        "Use an array when one variable needs to hold an ordered collection.",
        ["Array indexes begin at zero.", "length gives the number of items.", "push adds an item at the end."],
        `const lessons = ["Structure", "Styles"];
lessons.push("Interactions");
console.log(lessons[0], lessons.length);`
    ),
    createAdditionalLecture(
        "JavaScript", "js-objects", "Group related data in objects",
        "Represent one learner with named properties that describe the same entity.",
        ["Objects use key-value pairs.", "Read a property with dot notation.", "Use clear property names."],
        `const learner = {
  name: "Sam",
  completed: 4
};
console.log(learner.name);`
    ),
    createAdditionalLecture(
        "JavaScript", "js-array-methods", "Transform arrays with map",
        "Create a new list from an existing one using map.",
        ["map returns a new array.", "Its callback runs once per item.", "Use filter when selecting only matching items."],
        `const minutes = [5, 8, 10];
const labels = minutes.map(time => time + " min");
console.log(labels);`
    ),
    createAdditionalLecture(
        "JavaScript", "js-form-validation", "Validate a form in the browser",
        "Check form input and show a useful message before saving.",
        ["Trim whitespace before checking text.", "Show feedback near the field.", "Use native HTML validation as a first layer."],
        `const name = document.querySelector("#name").value.trim();
if (name.length < 2) {
  console.log("Enter at least two characters.");
}`
    ),
    createAdditionalLecture(
        "JavaScript", "js-local-storage", "Remember a study choice",
        "Save small non-sensitive preferences in the current browser.",
        ["localStorage stores strings.", "Convert structured data with JSON.", "Do not store passwords or secrets in localStorage."],
        `const preference = { theme: "dark" };
localStorage.setItem("studyPreference", JSON.stringify(preference));
const saved = JSON.parse(localStorage.getItem("studyPreference"));`
    ),
    createAdditionalLecture(
        "JavaScript", "js-json", "Read and write JSON data",
        "Convert between JavaScript values and JSON text.",
        ["JSON.stringify converts a value to text.", "JSON.parse converts valid JSON text back.", "Catch errors when parsing untrusted input."],
        `const lesson = { title: "Arrays", done: true };
const text = JSON.stringify(lesson);
const restored = JSON.parse(text);
console.log(restored.title);`
    ),
    createAdditionalLecture(
        "JavaScript", "js-fetch", "Request data with fetch",
        "Fetch data from an API and wait for the response before using it.",
        ["fetch returns a promise.", "Check response.ok for HTTP errors.", "Parse JSON asynchronously."],
        `async function loadLesson() {
  const response = await fetch("/lessons.json");
  if (!response.ok) throw new Error("Could not load lessons");
  return response.json();
}`,
        "Intermediate"
    ),
    createAdditionalLecture(
        "JavaScript", "js-error-handling", "Handle errors clearly",
        "Use try and catch to recover from an operation that can fail.",
        ["Put risky work inside try.", "Catch expected errors and show useful feedback.", "Do not hide failures with empty success-shaped values."],
        `try {
  const settings = JSON.parse("{");
  console.log(settings);
} catch (error) {
  console.error("Settings could not be read.", error);
}`,
        "Intermediate"
    ),
    createAdditionalLecture(
        "JavaScript", "js-sort", "Sort a copy of an array",
        "Sort numeric data without mutating the original list.",
        ["sort mutates the array it receives.", "Use a copy when the original order matters.", "Provide a numeric compare function."],
        `const scores = [42, 87, 63];
const sortedScores = [...scores].sort((a, b) => a - b);
console.log(sortedScores);`
    )
);

const playlistCatalog = [
    {
        id: "html-khan",
        category: "HTML",
        title: "Intro to HTML/CSS: Making webpages",
        creator: "Khan Academy",
        count: 31,
        playlistId: "PLSQl0a2vh4HCBmRZHT4JoGFFFRHDqnp2j",
        description: "A 31-video introduction covering HTML structure, links, images, tables, and foundational CSS."
    },
    {
        id: "css-basics",
        category: "CSS",
        title: "CSS Tutorials",
        creator: "The Bad Tutorials",
        count: 35,
        playlistId: "PL_RGaFnxSHWqMH9a9DY8LFKrJ5NJCFHHe",
        description: "A sequential CSS series covering selectors, colors, layout, and page components."
    },
    {
        id: "javascript-codewithharry",
        category: "JavaScript",
        title: "JavaScript Full Course in Hindi",
        creator: "Public playlist",
        count: 31,
        playlistId: "PL_uGtCCt8QcLu0XNK5pa38Wur_hVycKeq",
        description: "A multi-part beginner course covering JavaScript fundamentals, DOM, asynchronous code, and projects."
    },
    {
        id: "apna-web",
        category: "Web Development",
        title: "HTML, CSS, JavaScript, Project, Git & GitHub",
        creator: "Apna College",
        count: 18,
        playlistId: "PLfqMhTWNBTe0PY9xunOzsP5kmYIz2Hu7i",
        description: "Official Apna College web-development lessons and beginner projects."
    },
    {
        id: "codewithharry-web",
        category: "Web Development",
        title: "Web Development Tutorials for Beginners in Hindi",
        creator: "CodeWithHarry",
        count: 103,
        playlistId: "PLu0W_9lII9agiCUZYRsvtGTXdxkzPyItg",
        description: "A long-form course that progresses through HTML, CSS, JavaScript, and web projects."
    },
    {
        id: "freecodecamp-web",
        category: "Web Development",
        title: "Front End Web Development",
        creator: "freeCodeCamp.org",
        count: 7,
        playlistId: "PLWKjhJtqVAblKO_wHAvlpZwAYvYPbHKOp",
        description: "A compact set of front-end courses and project tutorials from freeCodeCamp.org."
    },
    {
        id: "tech-with-tim",
        category: "Python",
        title: "Python Programming Tutorials",
        creator: "Tech With Tim",
        count: 20,
        playlistId: "PLzMcBGfZo4-mFu00qxl0a67RhjjZj3jXm",
        description: "Tech With Tim's beginner Python course, with core programming topics and practice."
    },
    {
        id: "tech-burner",
        category: "Tech & Gadgets",
        title: "Tech Burner latest videos",
        creator: "Tech Burner · channel uploads",
        count: null,
        channelFeed: true,
        playlistId: "UUXUJJNoP1QupwsYIWFXmsZg",
        description: "A separate tech-and-gadgets feed from Tech Burner. This is creator content, not a coding course."
    }
];

function getCustomPlaylists() {
    const storedPlaylists = localStorage.getItem("eduSmartCustomPlaylists");

    if (!storedPlaylists) {
        return [];
    }

    const playlists = JSON.parse(storedPlaylists);
    if (!Array.isArray(playlists)) {
        throw new Error("Saved playlist data is invalid.");
    }
    return playlists;
}

function getAllPlaylists() {
    return [...playlistCatalog, ...getCustomPlaylists()];
}

let activeLectureFilter = "All";
let activeLectureId = null;
let activeStudyNoteFilter = "All";

function getPersonalStudyNotes() {
    const savedNotes = JSON.parse(
        localStorage.getItem("eduSmartPersonalNotes") || "[]"
    );

    if (!Array.isArray(savedNotes)) {
        throw new Error("Saved personal study notes are invalid.");
    }

    return savedNotes;
}

function getSavedStudyNoteIds() {
    const savedIds = JSON.parse(
        localStorage.getItem("eduSmartSavedStudyNotes") || "[]"
    );

    if (!Array.isArray(savedIds)) {
        throw new Error("Saved study note selections are invalid.");
    }

    return savedIds;
}

function renderStudyNotes() {
    const grid = document.getElementById("studyNotesGrid");
    if (!grid) {
        return;
    }

    const searchTerm = document.getElementById("notesSearch").value.trim().toLowerCase();
    const personalNotes = getPersonalStudyNotes();
    const savedNoteIds = getSavedStudyNoteIds();
    const notes = [
        ...lectureCatalog.map(lecture => ({
            ...lecture,
            noteType: "lesson"
        })),
        ...personalNotes.map(note => ({
            ...note,
            noteType: "personal",
            summary: note.content,
            takeaways: [],
            example: ""
        }))
    ];
    const matchingNotes = notes.filter(note => {
        const matchesFilter = activeStudyNoteFilter === "All" ||
            (activeStudyNoteFilter === "Saved"
                ? note.noteType === "lesson" && savedNoteIds.includes(note.id)
                : activeStudyNoteFilter === "My Notes"
                    ? note.noteType === "personal"
                    : note.course === activeStudyNoteFilter);
        const searchableText = [
            note.course,
            note.title,
            note.summary,
            ...(note.takeaways || []),
            note.example
        ].join(" ").toLowerCase();

        return matchesFilter && searchableText.includes(searchTerm);
    });

    document.getElementById("notesCount").textContent =
        matchingNotes.length + " of " + notes.length + " study notes";
    grid.textContent = "";
    document.getElementById("notesEmptyState").hidden = matchingNotes.length > 0;

    matchingNotes.forEach(note => {
        const card = document.createElement("article");
        const badge = document.createElement("span");
        const title = document.createElement("h3");
        const summary = document.createElement("p");
        const actions = document.createElement("div");

        card.className = "study-note-card";
        badge.className = "lecture-category";
        badge.textContent = note.noteType === "personal"
            ? note.course + " · My note"
            : note.course;
        title.textContent = note.title;
        summary.className = "study-note-summary";
        summary.textContent = note.summary;
        card.append(badge, title, summary);

        if (note.takeaways.length > 0) {
            const listHeading = document.createElement("h4");
            const list = document.createElement("ul");
            listHeading.textContent = "Key points";
            list.className = "study-note-points";
            note.takeaways.forEach(point => {
                const item = document.createElement("li");
                item.textContent = point;
                list.appendChild(item);
            });
            card.append(listHeading, list);
        }

        if (note.example) {
            const code = document.createElement("pre");
            code.className = "study-note-code";
            code.textContent = note.example;
            card.appendChild(code);
        }

        actions.className = "study-note-actions";
        if (note.noteType === "personal") {
            const deleteButton = document.createElement("button");
            deleteButton.type = "button";
            deleteButton.className = "study-note-delete";
            deleteButton.textContent = "Delete note";
            deleteButton.addEventListener("click", () => deletePersonalNote(note.id));
            actions.appendChild(deleteButton);
        } else {
            const saveButton = document.createElement("button");
            const isSaved = savedNoteIds.includes(note.id);
            const openButton = document.createElement("button");
            saveButton.type = "button";
            saveButton.className = "study-note-save";
            saveButton.textContent = isSaved ? "★ Saved note" : "☆ Save note";
            saveButton.setAttribute("aria-pressed", String(isSaved));
            saveButton.addEventListener("click", () => toggleSavedStudyNote(note.id));
            openButton.type = "button";
            openButton.textContent = "Open lesson";
            openButton.addEventListener("click", () => openLecture(note.id));
            actions.append(saveButton, openButton);
        }

        card.appendChild(actions);
        grid.appendChild(card);
    });
}

function filterStudyNotes(filter, selectedButton) {
    activeStudyNoteFilter = filter;
    document.querySelectorAll(".note-filter").forEach(button => {
        const isActive = button === selectedButton;
        button.classList.toggle("is-active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
    });
    renderStudyNotes();
}

function toggleSavedStudyNote(noteId) {
    const savedIds = getSavedStudyNoteIds();
    const savedIndex = savedIds.indexOf(noteId);
    if (savedIndex >= 0) {
        savedIds.splice(savedIndex, 1);
    } else {
        savedIds.push(noteId);
    }
    localStorage.setItem("eduSmartSavedStudyNotes", JSON.stringify(savedIds));
    renderStudyNotes();
}

function addPersonalNote(event) {
    event.preventDefault();
    const title = document.getElementById("personalNoteTitle").value.trim();
    const content = document.getElementById("personalNoteContent").value.trim();
    const course = document.getElementById("personalNoteCourse").value;
    const status = document.getElementById("personalNoteStatus");

    if (!title || !content) {
        status.textContent = "Add a title and some note content before saving.";
        return;
    }

    const notes = getPersonalStudyNotes();
    notes.unshift({
        id: "personal-note-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8),
        title,
        content,
        course,
        createdAt: new Date().toISOString()
    });

    try {
        localStorage.setItem("eduSmartPersonalNotes", JSON.stringify(notes));
    } catch (error) {
        console.error("Could not save the personal study note.", error);
        status.textContent = "Could not save this note. Browser storage may be full.";
        return;
    }

    document.getElementById("personalNoteForm").reset();
    status.textContent = "Note saved on this browser and device.";
    activeStudyNoteFilter = "My Notes";
    document.querySelectorAll(".note-filter").forEach(button => {
        const isActive = button.textContent.trim() === "My notes";
        button.classList.toggle("is-active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
    });
    renderStudyNotes();
}

function deletePersonalNote(noteId) {
    if (!window.confirm("Delete this personal study note?")) {
        return;
    }

    const notes = getPersonalStudyNotes().filter(note => note.id !== noteId);
    localStorage.setItem("eduSmartPersonalNotes", JSON.stringify(notes));
    renderStudyNotes();
}

function getCompletedLectureIds() {
    return JSON.parse(
        localStorage.getItem("eduSmartCompletedLectures") || "[]"
    );
}

function getSavedLectureIds() {
    return JSON.parse(
        localStorage.getItem("eduSmartSavedLectures") || "[]"
    );
}

function toggleSavedLecture(lectureId) {
    const savedLectureIds = getSavedLectureIds();
    const savedIndex = savedLectureIds.indexOf(lectureId);

    if (savedIndex >= 0) {
        savedLectureIds.splice(savedIndex, 1);
    } else {
        savedLectureIds.push(lectureId);
    }

    localStorage.setItem(
        "eduSmartSavedLectures",
        JSON.stringify(savedLectureIds)
    );
    renderLectures();
}

function getCourseLectures(courseName) {
    return lectureCatalog.filter(lecture => lecture.course === courseName);
}

function enroll(courseName) {
    const enrolledCourses = JSON.parse(
        localStorage.getItem("eduSmartEnrolledCourses") || "[]"
    );

    if (enrolledCourses.some(course => course.name === courseName)) {
        alert(courseName + " is already in your progress tracker.");
        return;
    }

    enrolledCourses.push({
        name: courseName,
        completedLessons: 0,
        totalLessons: getCourseLectures(courseName).length || 5
    });

    localStorage.setItem(
        "eduSmartEnrolledCourses",
        JSON.stringify(enrolledCourses)
    );

    renderCourseProgress();
    alert("Enrolled in " + courseName + "! Sign in to track your progress.");
}

function renderCourseProgress() {
    const container = document.getElementById("courseProgressList");

    if (!container) {
        return;
    }

    const enrolledCourses = JSON.parse(
        localStorage.getItem("eduSmartEnrolledCourses") || "[]"
    );
    const completedLectureIds = getCompletedLectureIds();

    container.textContent = "";

    if (enrolledCourses.length === 0) {
        const emptyMessage = document.createElement("p");
        emptyMessage.textContent = "You haven't enrolled in a course yet.";
        container.appendChild(emptyMessage);
        return;
    }

    enrolledCourses.forEach(course => {
        const courseLectures = getCourseLectures(course.name);
        const totalLessons = courseLectures.length || Math.max(
            1,
            Number(course.totalLessons) || 5
        );
        const completedLessons = courseLectures.length
            ? courseLectures.filter(lecture => completedLectureIds.includes(lecture.id)).length
            : Math.min(
                totalLessons,
                Math.max(0, Number(course.completedLessons) || 0)
            );
        const card = document.createElement("article");
        const title = document.createElement("h4");
        const progress = document.createElement("progress");
        const progressLabel = document.createElement("p");
        const button = document.createElement("button");

        card.className = "course-progress-card";
        title.textContent = course.name;
        progress.className = "course-progress-bar";
        progress.max = totalLessons;
        progress.value = completedLessons;
        progress.setAttribute("aria-label", course.name + " progress");
        progressLabel.textContent =
            completedLessons + " of " + totalLessons + " lessons complete";
        button.textContent = completedLessons === totalLessons
            ? "All lectures complete"
            : courseLectures.length
                ? "Continue learning"
                : "Mark lesson complete";
        button.disabled = completedLessons === totalLessons;
        button.addEventListener("click", () => {
            if (courseLectures.length) {
                continueCourse(course.name);
            } else {
                markLessonComplete(course.name);
            }
        });

        card.append(title, progress, progressLabel, button);
        container.appendChild(card);
    });
}

function continueCourse(courseName) {
    const completedLectureIds = getCompletedLectureIds();
    const nextLecture = getCourseLectures(courseName).find(
        lecture => !completedLectureIds.includes(lecture.id)
    );

    if (nextLecture) {
        openLecture(nextLecture.id);
        return;
    }

    showLecture();
}

function markLessonComplete(courseName) {
    const enrolledCourses = JSON.parse(
        localStorage.getItem("eduSmartEnrolledCourses") || "[]"
    );
    const course = enrolledCourses.find(item => item.name === courseName);

    if (!course) {
        alert("This course is no longer in your progress tracker.");
        renderCourseProgress();
        return;
    }

    course.completedLessons = Math.min(
        Number(course.totalLessons) || 5,
        (Number(course.completedLessons) || 0) + 1
    );

    localStorage.setItem(
        "eduSmartEnrolledCourses",
        JSON.stringify(enrolledCourses)
    );
    renderCourseProgress();
}

function renderLectures() {
    const grid = document.getElementById("lectureGrid");

    if (!grid) {
        return;
    }

    const searchTerm = document
        .getElementById("lectureSearch")
        .value.trim()
        .toLowerCase();
    const completedLectureIds = getCompletedLectureIds();
    const savedLectureIds = getSavedLectureIds();
    const matchingLectures = lectureCatalog.filter(lecture => {
        const isSaved = savedLectureIds.includes(lecture.id);
        const matchesCourse = activeLectureFilter === "All" ||
            (activeLectureFilter === "Saved"
                ? isSaved
                : lecture.course === activeLectureFilter);
        const searchableText = [
            lecture.course,
            lecture.title,
            lecture.summary,
            ...lecture.takeaways
        ].join(" ").toLowerCase();

        return matchesCourse && searchableText.includes(searchTerm);
    });
    document.getElementById("lectureCountText").textContent =
        matchingLectures.length + " of " + lectureCatalog.length + " lessons";
    document.getElementById("miniLectureTotal").textContent =
        String(lectureCatalog.length).padStart(2, "0");

    grid.textContent = "";
    const emptyState = document.getElementById("lectureEmptyState");
    emptyState.hidden = matchingLectures.length > 0;
    emptyState.textContent = activeLectureFilter === "Saved"
        ? savedLectureIds.length === 0
            ? "No saved lessons yet. Use Save for later on any lesson."
            : "No saved lessons match that search. Try another topic."
        : "No lectures match that search. Try another topic.";

    matchingLectures.forEach(lecture => {
        const card = document.createElement("article");
        const category = document.createElement("span");
        const meta = document.createElement("div");
        const title = document.createElement("h3");
        const summary = document.createElement("p");
        const button = document.createElement("button");
        const saveButton = document.createElement("button");
        const actions = document.createElement("div");
        const isCompleted = completedLectureIds.includes(lecture.id);
        const isSaved = savedLectureIds.includes(lecture.id);

        card.className = "lecture-card";
        if (isCompleted) {
            card.classList.add("is-complete");
        }

        category.className = "lecture-category";
        category.textContent = lecture.course;
        meta.className = "lecture-meta";
        meta.textContent = lecture.duration + " · " + lecture.level;
        title.textContent = lecture.title;
        summary.textContent = lecture.summary;
        button.type = "button";
        button.textContent = isCompleted ? "Review lecture" : "Start lecture";
        button.addEventListener("click", () => openLecture(lecture.id));
        saveButton.type = "button";
        saveButton.className = "lecture-save-button";
        saveButton.textContent = isSaved ? "★ Saved" : "☆ Save for later";
        saveButton.setAttribute("aria-pressed", String(isSaved));
        saveButton.setAttribute(
            "aria-label",
            isSaved
                ? "Remove " + lecture.title + " from saved lessons"
                : "Save " + lecture.title + " for later"
        );
        saveButton.addEventListener("click", () => toggleSavedLecture(lecture.id));

        actions.className = "lecture-card-actions";
        actions.append(button, saveButton);
        card.append(category, meta, title, summary, actions);
        grid.appendChild(card);
    });
}

function filterLectures() {
    renderLectures();
}

function filterLecturesByCourse(courseName, selectedButton) {
    activeLectureFilter = courseName;

    document.querySelectorAll(".lecture-filter").forEach(button => {
        const isActive = button === selectedButton;
        button.classList.toggle("is-active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
    });

    renderLectures();
}

function renderPlaylists() {
    const grid = document.getElementById("playlistGrid");

    if (!grid) {
        return;
    }

    grid.textContent = "";
    getAllPlaylists().forEach(playlist => {
        const card = document.createElement("article");
        const category = document.createElement("span");
        const title = document.createElement("h3");
        const creator = document.createElement("p");
        const description = document.createElement("p");
        const actions = document.createElement("div");
        const youtubeLink = document.createElement("a");

        card.className = "playlist-card";
        category.className = "playlist-category";
        category.textContent = playlist.category;
        title.textContent = playlist.title;
        creator.className = "playlist-creator";
        creator.textContent = playlist.count
            ? playlist.creator + " · " + playlist.count + " videos"
            : playlist.creator;
        description.className = "playlist-description";
        description.textContent = playlist.description;
        actions.className = "playlist-actions";
        youtubeLink.href =
            "https://www.youtube.com/playlist?list=" +
            encodeURIComponent(playlist.playlistId);
        youtubeLink.target = "_blank";
        youtubeLink.rel = "noopener noreferrer";
        youtubeLink.className = "playlist-view-link";
        youtubeLink.textContent = playlist.count
            ? "View all " + playlist.count + " videos on YouTube"
            : playlist.channelFeed
                ? "View latest videos on YouTube"
                : "View playlist on YouTube";

        actions.appendChild(youtubeLink);
        card.append(category, title, creator, description, actions);
        grid.appendChild(card);
    });
}

function addCustomPlaylist(event) {
    event.preventDefault();

    const status = document.getElementById("playlistAddStatus");
    const title = document.getElementById("playlistName").value.trim();
    const urlText = document.getElementById("playlistUrl").value.trim();
    let playlistUrl;

    try {
        playlistUrl = new URL(urlText);
    } catch (error) {
        if (!(error instanceof TypeError)) {
            throw error;
        }
        status.textContent = "Enter a valid YouTube playlist link.";
        return;
    }

    const allowedHosts = [
        "youtube.com",
        "www.youtube.com",
        "m.youtube.com",
        "music.youtube.com",
        "youtube-nocookie.com"
    ];
    const playlistId = playlistUrl.searchParams.get("list");
    if (
        !allowedHosts.includes(playlistUrl.hostname.toLowerCase()) ||
        !["/playlist", "/watch"].includes(playlistUrl.pathname) ||
        !playlistId ||
        !/^[A-Za-z0-9_-]+$/.test(playlistId)
    ) {
        status.textContent = "Use a YouTube playlist URL that contains a valid list ID.";
        return;
    }

    const playlists = getAllPlaylists();
    if (playlists.some(playlist => playlist.playlistId === playlistId)) {
        status.textContent = "That playlist is already in your library.";
        return;
    }

    const customPlaylists = getCustomPlaylists();
    customPlaylists.push({
        id: "custom-" + playlistId,
        category: "Your playlist",
        title,
        creator: "Added in this browser",
        count: null,
        playlistId,
        description: "You added this playlist. Its videos are hosted and managed by YouTube."
    });

    try {
        localStorage.setItem(
            "eduSmartCustomPlaylists",
            JSON.stringify(customPlaylists)
        );
    } catch (error) {
        if (error instanceof DOMException) {
            status.textContent = "Browser storage is unavailable or full; this playlist was not saved.";
            return;
        }
        throw error;
    }

    document.getElementById("playlistAddForm").reset();
    status.textContent = "Playlist added. It is saved in this browser on this device.";
    renderPlaylists();
}

function openLecture(lectureId) {
    const lecture = lectureCatalog.find(item => item.id === lectureId);

    if (!lecture) {
        alert("That lecture could not be found.");
        return;
    }

    activeLectureId = lecture.id;
    document.getElementById("lectureCategory").textContent =
        lecture.course + " · " + lecture.duration;
    document.getElementById("lectureTitle").textContent = lecture.title;
    document.getElementById("lectureSummary").textContent = lecture.summary;
    document.getElementById("lectureCode").textContent = lecture.example;
    const video = document.getElementById("lectureVideo");
    video.title = lecture.videoTitle + " — Apna College";
    video.src =
        "https://www.youtube-nocookie.com/embed/" +
        encodeURIComponent(lecture.videoId) +
        "?rel=0";
    document.getElementById("lectureVideoLink").href = lecture.videoUrl;
    document.getElementById("copyStatus").textContent = "";

    const takeaways = document.getElementById("lectureTakeaways");
    takeaways.textContent = "";
    lecture.takeaways.forEach(point => {
        const item = document.createElement("li");
        item.textContent = point;
        takeaways.appendChild(item);
    });

    const isCompleted = getCompletedLectureIds().includes(lecture.id);
    const completeButton = document.getElementById("completeLectureButton");
    completeButton.disabled = isCompleted;
    completeButton.textContent = isCompleted
        ? "Lecture completed ✓"
        : "Mark lecture complete";
    document.getElementById("lectureCompletionMessage").textContent =
        isCompleted ? "You've already completed this lecture." : "";
    document.getElementById("lectureDialog").showModal();
}

function closeLectureDialog() {
    document.getElementById("lectureDialog").close();
    stopLectureVideo();
}

function stopLectureVideo() {
    document.getElementById("lectureVideo").src = "about:blank";
}

async function copyLectureExample() {
    const lecture = lectureCatalog.find(item => item.id === activeLectureId);
    const status = document.getElementById("copyStatus");

    if (!lecture) {
        status.textContent = "Open a lecture before copying its example.";
        return;
    }

    if (!navigator.clipboard || !navigator.clipboard.writeText) {
        status.textContent = "Copy is unavailable here. Select the example and copy it manually.";
        return;
    }

    try {
        await navigator.clipboard.writeText(lecture.example);
        status.textContent = "Example copied to your clipboard.";
    } catch (error) {
        console.error("Could not copy the lecture example.", error);
        status.textContent = "Copy failed. Select the example and copy it manually.";
    }
}

function completeCurrentLecture() {
    const lecture = lectureCatalog.find(item => item.id === activeLectureId);

    if (!lecture) {
        alert("Open a lecture before marking it complete.");
        return;
    }

    const completedLectureIds = getCompletedLectureIds();
    if (!completedLectureIds.includes(lecture.id)) {
        completedLectureIds.push(lecture.id);
        localStorage.setItem(
            "eduSmartCompletedLectures",
            JSON.stringify(completedLectureIds)
        );
    }

    const enrolledCourses = JSON.parse(
        localStorage.getItem("eduSmartEnrolledCourses") || "[]"
    );
    if (!enrolledCourses.some(course => course.name === lecture.course)) {
        enrolledCourses.push({
            name: lecture.course,
            completedLessons: 0,
            totalLessons: getCourseLectures(lecture.course).length
        });
        localStorage.setItem(
            "eduSmartEnrolledCourses",
            JSON.stringify(enrolledCourses)
        );
    }

    const completeButton = document.getElementById("completeLectureButton");
    completeButton.disabled = true;
    completeButton.textContent = "Lecture completed ✓";
    document.getElementById("lectureCompletionMessage").textContent =
        "Nice work! Your course progress has been updated.";
    renderLectures();
    renderCourseProgress();
}

// Student Login
function loginStudent(event) {
    event.preventDefault();

    const name = document.getElementById("studentName").value.trim();
    const email = document.getElementById("studentEmail").value.trim();
    const password = document.getElementById("studentPassword").value;
    const error = document.getElementById("loginError");
    const savedEmail = localStorage.getItem("studentEmail");
    const savedPassword = localStorage.getItem("studentPassword");

    if (!savedEmail || !savedPassword) {
        error.innerText = "Please create an account before logging in.";
        return;
    }

    if (email !== savedEmail || password !== savedPassword) {
        error.innerText = "Email or password is incorrect.";
        return;
    }

    error.innerText = "";
    localStorage.setItem("studentName", name);
    document.getElementById("welcomeStudent").innerText =
        "Welcome " + name + "!";

    document.getElementById("login").style.display = "none";

    document.getElementById("dashboard").style.display = "block";
    renderCourseProgress();

    console.log("Student Name:", name);
    console.log("Student Email:", email);
}

// Student Logout
function logoutStudent() {
    document.getElementById("dashboard").style.display = "none";

    document.getElementById("login").style.display = "block";

    document.getElementById("loginForm").reset();
}

const questions = [
    {
        question: "1. HTML stands for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Tool Markup Language",
            "Home Text Language"
        ],
        answer: 0
    },

    {
        question: "2. CSS is used for?",
        options: [
            "Database",
            "Website Styling",
            "Programming",
            "Operating System"
        ],
        answer: 1
    },

    {
        question: "3. JavaScript is used for?",
        options: [
            "Making websites interactive",
            "Only designing",
            "Only database",
            "Hardware"
        ],
        answer: 0
    }
];

function startTest() {

    document.getElementById("dashboard").style.display = "none";

    document.getElementById("testSection").style.display = "block";

    document.getElementById("testResult").innerText = "";

    let html = "";

    questions.forEach((q, index) => {

        html += `<h3>${q.question}</h3>`;

        q.options.forEach((option, i) => {

            html += `
                <label>
                    <input type="radio"
                    name="q${index}"
                    value="${i}">
                    ${option}
                </label>
                <br>
            `;
        });

    });

    document.getElementById("questionContainer").innerHTML = html;
}

function submitTest() {

    let score = 0;

    questions.forEach((q, index) => {

        let selected = document.querySelector(
            'input[name="q' + index + '"]:checked'
        );

        if (selected && Number(selected.value) === q.answer) {
            score++;
        }

    });

    document.getElementById("testResult").innerText =
        "Your Score: " + score + " / " + questions.length;

    const history = JSON.parse(
        localStorage.getItem("eduSmartResults") || "[]"
    );

    history.push({
        score: score,
        total: questions.length,
        date: new Date().toLocaleString()
    });

    localStorage.setItem("eduSmartResults", JSON.stringify(history));
}

function viewResults() {

    document.getElementById("dashboard").style.display = "none";

    document.getElementById("resultsSection").style.display = "block";

    let history = JSON.parse(
        localStorage.getItem("eduSmartResults") || "[]"
    );

    let html = "";

    if (history.length === 0) {

        html = "<h3>No Results Available Yet</h3>";

    } else {

        history.forEach((result, index) => {

            html += `
                <div class="course">

                    <h3>Test ${index + 1}</h3>

                    <p>Score: ${result.score} / ${result.total}</p>

                    <p>Date: ${result.date}</p>

                </div>
            `;

        });

    }

    document.getElementById("resultsContainer").innerHTML = html;
}

function backToDashboard() {
    document.getElementById("testSection").style.display = "none";
    document.getElementById("resultsSection").style.display = "none";
    document.getElementById("adminSection").style.display = "none";
    document.getElementById("attendanceSection").style.display = "none";
    document.getElementById("profileSection").style.display = "none";
    document.getElementById("notificationSection").style.display = "none";
    document.getElementById("feedbackSection").style.display = "none";
    document.getElementById("contactSection").style.display = "none";
    document.getElementById("certificateSection").style.display = "none";
    document.getElementById("analyticsSection").style.display = "none";
    document.getElementById("studentSection").style.display = "none";
    document.getElementById("registerSection").style.display = "none";
    document.getElementById("changePasswordSection").style.display = "none";
    document.getElementById("dashboard").style.display = "block";
    renderCourseProgress();
}

function clearResults() {

    localStorage.removeItem("eduSmartResults");

    viewResults();
}

let courses = JSON.parse(
    localStorage.getItem("eduSmartCourses") || "[]"
);

function openAdmin() {

    document.getElementById("dashboard").style.display = "none";

    document.getElementById("adminSection").style.display = "block";

    displayCourses();
}

function addCourse(event) {

    event.preventDefault();

    let name = document.getElementById("courseName").value;

    let description =
        document.getElementById("courseDescription").value;

    courses.push({
        name: name,
        description: description
    });

    localStorage.setItem(
        "eduSmartCourses",
        JSON.stringify(courses)
    );

    document.getElementById("courseForm").reset();

    displayCourses();
}

function displayCourses() {

    let html = "";

    courses.forEach((course, index) => {

        html += `
            <div class="course">

                <h3>${escapeHtml(course.name)}</h3>

                <p>${escapeHtml(course.description)}</p>

                <button onclick="openCourse(${index})">
                    Open
                </button>
                <button onclick="deleteCourse(${index})">
                    Delete
                </button>

            </div>
        `;
    });

    document.getElementById("adminCourseList").innerHTML = html;
}

function deleteCourse(index) {

    courses.splice(index, 1);

    localStorage.setItem(
        "eduSmartCourses",
        JSON.stringify(courses)
    );

    displayCourses();
}

function openCourse(index) {
    let savedCourses = JSON.parse(
        localStorage.getItem("eduSmartCourses") || "[]"
    );

    let course = savedCourses[index];

    if (course) {
        alert(
            "Course Name: " + course.name +
            "\nDescription: " + course.description
        );
    }
}

function showLecture() {
    const lectureDrawer = document.getElementById("lectures");
    lectureDrawer.open = true;
    lectureDrawer.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

function showNotes() {
    const notesDrawer = document.getElementById("notes");
    notesDrawer.open = true;
    notesDrawer.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

function escapeHtml(value) {
    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}
function showAttendance() {
    document.getElementById("dashboard").style.display = "none";
    document.getElementById("attendanceSection").style.display = "block";
}

function markAttendance(status) {
    let attendance = JSON.parse(localStorage.getItem("attendance")) || [];

    attendance.push(status);

    localStorage.setItem("attendance", JSON.stringify(attendance));

    let present = attendance.filter(a => a === "Present").length;
    let absent = attendance.filter(a => a === "Absent").length;

    document.getElementById("attendanceCount").innerText =
        "Present: " + present + " | Absent: " + absent;
}
function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
}
function showProfile() {
    document.getElementById("dashboard").style.display = "none";
    document.getElementById("profileSection").style.display = "block";
    toggleProfileEditor(false);

    document.getElementById("profileName").textContent =
        localStorage.getItem("studentName") || "Student";
    document.getElementById("profileEmail").textContent =
        localStorage.getItem("studentEmail") || "Not Added";
    document.getElementById("profileBio").textContent =
        localStorage.getItem("eduSmartProfileBio") || "Add a little introduction about your learning goals.";
    document.getElementById("profileAvatar").textContent =
        localStorage.getItem("eduSmartProfileAvatar") || "🌟";
    document.getElementById("profileCompletedCount").textContent =
        String(getCompletedLectureIds().length);
    document.getElementById("profileSavedCount").textContent =
        String(getSavedLectureIds().length);
    document.getElementById("profileNotesCount").textContent =
        String(getPersonalStudyNotes().length);
    document.getElementById("profileCoursesCount").textContent =
        String(JSON.parse(localStorage.getItem("eduSmartEnrolledCourses") || "[]").length);
}

function editProfile() {
    document.getElementById("profileNameInput").value =
        localStorage.getItem("studentName") || "";
    document.getElementById("profileEmailInput").value =
        localStorage.getItem("studentEmail") || "";
    document.getElementById("profileAvatarInput").value =
        localStorage.getItem("eduSmartProfileAvatar") || "🌟";
    document.getElementById("profileBioInput").value =
        localStorage.getItem("eduSmartProfileBio") || "";
    document.getElementById("profileEditStatus").textContent = "";
    toggleProfileEditor(true);
}

function toggleProfileEditor(isVisible) {
    const form = document.getElementById("profileEditForm");
    if (form) {
        form.hidden = !isVisible;
    }
}

function saveProfile(event) {
    event.preventDefault();
    const name = document.getElementById("profileNameInput").value.trim();
    const email = document.getElementById("profileEmailInput").value.trim();
    const avatar = document.getElementById("profileAvatarInput").value;
    const bio = document.getElementById("profileBioInput").value.trim();
    const status = document.getElementById("profileEditStatus");

    if (!name || !email) {
        status.textContent = "Please enter your name and a valid email address.";
        return;
    }

    localStorage.setItem("studentName", name);
    localStorage.setItem("studentEmail", email);
    localStorage.setItem("eduSmartProfileAvatar", avatar);
    localStorage.setItem("eduSmartProfileBio", bio);
    document.getElementById("welcomeStudent").textContent = "Welcome " + name + "!";
    showProfile();
    document.getElementById("profileUpdateMessage").textContent = "Profile updated successfully.";
}
function searchCourses() {
    let searchValue = document
        .getElementById("searchCourse")
        .value.toLowerCase();

    let courses = JSON.parse(localStorage.getItem("eduSmartCourses")) || [];

    let courseList = document.getElementById("courseList");

    courseList.innerHTML = "";

    courses.forEach((course, index) => {
        if (course.name.toLowerCase().includes(searchValue)) {
            courseList.innerHTML += `
                <div class="course-card">
                    <h3 onclick="openCourse(${index})">
                        ${course.name}
                    </h3>
                    <p>${course.description}</p>
                </div>
            `;
        }
    });
}
function showNotifications() {
    document.getElementById("dashboard").style.display = "none";
    let section = document.getElementById("notificationSection");
    section.style.display = "block";

    let notifications =
        JSON.parse(localStorage.getItem("notifications")) || [];

    let list = document.getElementById("notificationList");

    list.innerHTML = "";

    if (notifications.length === 0) {
        list.innerHTML = "<li>No new notifications</li>";
    }

    notifications.forEach(function(note) {
        list.innerHTML += `<li>${note}</li>`;
    });
}

function addNotification(message) {
    let notifications =
        JSON.parse(localStorage.getItem("notifications")) || [];

    notifications.push(message);

    localStorage.setItem("notifications", JSON.stringify(notifications));
}
addNotification("Welcome to EduSmart!");
function showFeedback() {
    document.getElementById("dashboard").style.display = "none";
    document.getElementById("feedbackSection").style.display = "block";
}

function submitFeedback() {
    let rating = document.getElementById("feedbackRating").value;
    let message = document.getElementById("feedbackMessage").value;

    let feedback = JSON.parse(localStorage.getItem("feedback")) || [];

    feedback.push({
        rating: rating,
        message: message
    });

    localStorage.setItem("feedback", JSON.stringify(feedback));

    document.getElementById("feedbackResult").innerText =
        "Thank you for your feedback! ⭐";

    document.getElementById("feedbackMessage").value = "";
}
function showContact() {
    document.getElementById("dashboard").style.display = "none";
    document.getElementById("contactSection").style.display = "block";
}

function sendMessage() {
    let message = document.getElementById("contactMessage").value;

    if (message.trim() === "") {
        alert("Please write a message!");
        return;
    }

    let messages = JSON.parse(localStorage.getItem("contactMessages")) || [];

    messages.push(message);

    localStorage.setItem("contactMessages", JSON.stringify(messages));

    document.getElementById("contactResult").innerText =
        "Message saved successfully!";

    document.getElementById("contactMessage").value = "";
}
function showDashboard() {
    document.getElementById("dashboardSection").style.display = "block";
}

function logout() {
    let confirmLogout = confirm("Are you sure you want to logout?");

    if (confirmLogout) {
        document.getElementById("dashboardSection").style.display = "none";
        document.getElementById("loginSection").style.display = "block";
        alert("Logged out successfully!");
    }
}
function updateDashboardStats() {
    let courses = JSON.parse(localStorage.getItem("eduSmartCourses")) || [];
    let results = JSON.parse(localStorage.getItem("eduSmartResults")) || [];
    let attendance = JSON.parse(localStorage.getItem("attendance")) || [];

    let totalCourses = document.getElementById("totalCourses");
    let totalTests = document.getElementById("totalTests");
    let totalAttendance = document.getElementById("totalAttendance");

    if (totalCourses) totalCourses.innerText = courses.length;
    if (totalTests) totalTests.innerText = results.length;
    if (totalAttendance) {
        totalAttendance.innerText =
            attendance.filter(a => a === "Present").length;
    }
}
updateDashboardStats();
function showCertificate() {
    let name = localStorage.getItem("studentName") || "Student";
    let courses = JSON.parse(localStorage.getItem("eduSmartCourses")) || [];

    if (courses.length === 0) {
        alert("Please add a course first!");
        return;
    }

    let course = courses[0];

    document.getElementById("certificateName").innerText = name;
    document.getElementById("certificateCourse").innerText = course.name;

    document.getElementById("dashboard").style.display = "none";
    document.getElementById("certificateSection").style.display = "block";
}
function backupData() {
    let data = {};

    for (let i = 0; i < localStorage.length; i++) {
        let key = localStorage.key(i);
        data[key] = localStorage.getItem(key);
    }

    let file = new Blob(
        [JSON.stringify(data, null, 2)],
        { type: "application/json" }
    );

    let link = document.createElement("a");
    link.href = URL.createObjectURL(file);
    link.download = "EduSmart_Backup.json";
    link.click();

    URL.revokeObjectURL(link.href);

    alert("Backup downloaded successfully!");
}

function restoreData(event) {
    let file = event.target.files[0];

    if (!file) return;

    let reader = new FileReader();

    reader.onload = function(e) {
        try {
            let data = JSON.parse(e.target.result);

            if (typeof data !== "object" || data === null || Array.isArray(data)) {
                throw new Error("Invalid backup");
            }

            Object.keys(data).forEach(function(key) {
                if (typeof data[key] === "string") {
                    localStorage.setItem(key, data[key]);
                }
            });

            alert("Data restored successfully!");
            location.reload();

        } catch (error) {
            alert("Invalid backup file!");
        }
    };

    reader.readAsText(file);
}
function showAnalytics() {
    document.getElementById("dashboard").style.display = "none";
    document.getElementById("analyticsSection").style.display = "block";

    let courses = JSON.parse(localStorage.getItem("eduSmartCourses")) || [];
    let results = JSON.parse(localStorage.getItem("eduSmartResults")) || [];
    let attendance = JSON.parse(localStorage.getItem("attendance")) || [];

    document.getElementById("courseBar").innerText =
        "Total Courses: " + courses.length;

    document.getElementById("testBar").innerText =
        "Tests Completed: " + results.length;

    document.getElementById("attendanceBar").innerText =
        "Present: " + attendance.filter(a => a === "Present").length;
}
function showStudents() {
    document.getElementById("dashboard").style.display = "none";
    document.getElementById("studentSection").style.display = "block";
    displayStudents();
}

function addStudent() {
    let name = document.getElementById("newStudentName").value;
    let email = document.getElementById("newStudentEmail").value;

    if (name.trim() === "" || email.trim() === "") {
        alert("Please enter name and email!");
        return;
    }

    let students = JSON.parse(localStorage.getItem("students")) || [];

    students.push({
        name: name,
        email: email
    });

    localStorage.setItem("students", JSON.stringify(students));

    document.getElementById("newStudentName").value = "";
    document.getElementById("newStudentEmail").value = "";

    displayStudents();
}

function displayStudents() {
    let students = JSON.parse(localStorage.getItem("students")) || [];
    let list = document.getElementById("studentList");

    list.innerHTML = "";

    students.forEach(function(student, index) {
        list.innerHTML += `
            <div class="course-card">
                <h3>${student.name}</h3>
                <p>${student.email}</p>
                <button onclick="deleteStudent(${index})">Delete</button>
            </div>
        `;
    });
}

function deleteStudent(index) {
    let students = JSON.parse(localStorage.getItem("students")) || [];

    students.splice(index, 1);

    localStorage.setItem("students", JSON.stringify(students));

    displayStudents();
}
function togglePassword() {
    let password = document.getElementById("studentPassword");

    if (password.type === "password") {
        password.type = "text";
    } else {
        password.type = "password";
    }
}
function forgotPassword() {
    let email = prompt("Enter your registered email:");

    if (email === null || email.trim() === "") {
        return;
    }

    let savedEmail = localStorage.getItem("studentEmail");

    if (email.trim() === savedEmail) {
        document.getElementById("forgotMessage").innerText =
            "Demo: Email matched. Real password reset needs a backend.";
    } else {
        document.getElementById("forgotMessage").innerText =
            "Email not found!";
    }
}

function showRegister() {
    document.getElementById("login").style.display = "none";
    document.getElementById("registerSection").style.display = "block";
}

function registerStudent() {
    let name = document.getElementById("registerName").value.trim();
    let email = document.getElementById("registerEmail").value.trim();
    let password = document.getElementById("registerPassword").value;

    let message = document.getElementById("registerMessage");

    if (name === "" || email === "" || password === "") {
        message.innerText = "Please fill all fields!";
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        message.innerText = "Please enter a valid email address.";
        return;
    }

    if (password.length < 6) {
        message.innerText = "Password must be at least 6 characters!";
        return;
    }

    localStorage.setItem("studentName", name);
    localStorage.setItem("studentEmail", email);
    localStorage.setItem("studentPassword", password);

    message.innerText = "Registration successful! Please Login.";
    document.getElementById("studentName").value = name;
    document.getElementById("studentEmail").value = email;
    document.getElementById("studentPassword").value = "";
}
function showLogin() {
    document.getElementById("registerSection").style.display = "none";
    document.getElementById("login").style.display = "block";
}
let studentName = localStorage.getItem("studentName") || "Student";

let welcomeName = document.getElementById("welcomeName");
if (welcomeName) {
    welcomeName.innerText = studentName;
}
function showChangePassword() {
    document.getElementById("dashboard").style.display = "none";
    document.getElementById("changePasswordSection").style.display = "block";
}

function changePassword() {
    let oldPassword = document.getElementById("oldPassword").value;
    let newPassword = document.getElementById("newPassword").value;

    let savedPassword = localStorage.getItem("studentPassword");
    let message = document.getElementById("passwordMessage");

    if (oldPassword !== savedPassword) {
        message.innerText = "Old password is incorrect!";
        return;
    }

    if (newPassword.length < 6) {
        message.innerText = "New password must be at least 6 characters!";
        return;
    }

    localStorage.setItem("studentPassword", newPassword);

    message.innerText = "Password changed successfully!";
}

document.getElementById("lectureDialog").addEventListener(
    "close",
    stopLectureVideo
);
renderLectures();
renderStudyNotes();
renderPlaylists();
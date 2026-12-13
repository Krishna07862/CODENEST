// ========================================
// CODENEST ACADEMY - MAIN ENGINE
// ========================================

// LESSON DATABASE
// Each lesson has an explanation, code example and practice note.

const courses = {

html: [
{
title: "1. Introduction to HTML",
description: "HTML stands for HyperText Markup Language. It is the standard language used to create the structure and content of web pages. HTML is a markup language, not a programming language.",
syntax: `<!DOCTYPE html>
<html>
<head>
    <title>My First Page</title>
</head>
<body>
    <h1>Hello World!</h1>
    <p>Welcome to HTML.</p>
</body>
</html>`,
explanation: "The browser reads HTML elements and displays their content. Most elements use an opening tag and a closing tag. The content goes between them.",
note: "Try changing the heading to your own name in the Playground."
},
{
title: "2. HTML Document Structure",
description: "Every normal HTML page follows a basic document structure. The DOCTYPE declaration tells the browser to use modern HTML. The head contains page information, while the body contains visible content.",
syntax: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>My Website</title>
</head>
<body>
    <h1>Welcome</h1>
    <p>This is my website.</p>
</body>
</html>`,
explanation: "The html element contains the complete page. The head stores metadata and the body holds the content visitors see.",
note: "The title appears in the browser tab, not as the main heading on the page."
},
{
title: "3. Headings and Paragraphs",
description: "HTML provides six heading levels, from h1 to h6. The h1 heading is the most important heading on a page. Paragraphs use the p element.",
syntax: `<h1>Main Heading</h1>
<h2>Section Heading</h2>
<h3>Subsection</h3>
<p>This is a paragraph.</p>
<p>This is another paragraph.</p>`,
explanation: "Use headings to organize information in a logical order. Do not choose heading tags only because of their size; CSS controls appearance.",
note: "Try creating one h1, two h2 headings and three paragraphs."
},
{
title: "4. Text Formatting",
description: "HTML includes elements to give text meaning or emphasis. Strong indicates importance, em indicates emphasis, and mark highlights text.",
syntax: `<p><strong>Important text</strong></p>
<p><em>Emphasized text</em></p>
<p><mark>Highlighted text</mark></p>
<p>Line one<br>Line two</p>
<hr>
<p><small>Small text</small></p>`,
explanation: "Use strong and em when the meaning of the text requires emphasis. The br element creates a line break, while hr represents a thematic break.",
note: "Try using strong, em, mark and small in your own paragraph."
},
{
title: "5. Links and Images",
description: "Links connect web pages. The anchor element uses href to specify a destination. Images use img with a src attribute and meaningful alt text.",
syntax: `<a href="https://example.com">
    Visit Example
</a>

<img src="photo.jpg"
     alt="A beautiful landscape"
     width="300">`,
explanation: "The href attribute specifies where a link goes. The src attribute specifies the image file. Alt text helps people using screen readers and appears if an image cannot load.",
note: "Try adding a link to a website and an image file from your project folder."
},
{
title: "6. HTML Lists",
description: "HTML supports ordered lists, unordered lists and description lists. An ordered list uses ol, an unordered list uses ul, and each item uses li.",
syntax: `<h2>My Skills</h2>
<ul>
    <li>HTML</li>
    <li>CSS</li>
    <li>JavaScript</li>
</ul>

<ol>
    <li>Learn</li>
    <li>Practise</li>
    <li>Build</li>
</ol>`,
explanation: "Use ul when the order does not matter and ol when the order is meaningful.",
note: "Create a list of five things you want to learn."
},
{
title: "7. HTML Tables",
description: "Tables organize data into rows and columns. The table element contains the table, tr creates a row, th creates a header cell, and td creates a data cell.",
syntax: `<table border="1">
    <tr>
        <th>Name</th>
        <th>Course</th>
    </tr>
    <tr>
        <td>Alex</td>
        <td>CSE</td>
    </tr>
</table>`,
explanation: "Use tables for tabular information, not for page layout. Use caption to describe a table and thead, tbody and tfoot to organize larger tables.",
note: "Create a table showing three students and their marks."
},
{
title: "8. HTML Forms",
description: "Forms collect information from users. The form element groups controls. Labels identify inputs, and input elements accept different kinds of data.",
syntax: `<form>
    <label for="name">Your name:</label>
    <input id="name" type="text"
           placeholder="Enter your name">

    <label for="email">Email:</label>
    <input id="email" type="email">

    <button type="submit">Submit</button>
</form>`,
explanation: "Common input types include text, email, password, number, date, checkbox and radio. A real form also needs a submission destination or JavaScript handling.",
note: "Try creating a form with name, email and password fields."
},
{
title: "9. Semantic HTML",
description: "Semantic elements explain the purpose of content. They make pages easier to understand, maintain and navigate.",
syntax: `<header>Website header</header>
<nav>Navigation links</nav>
<main>
    <section>
        <h2>About Us</h2>
        <p>Our information.</p>
    </section>
    <article>Independent article</article>
</main>
<footer>Copyright information</footer>`,
explanation: "Common semantic elements include header, nav, main, section, article, aside and footer. Choose them based on the meaning of your content.",
note: "Try creating a page with header, main and footer."
},
{
title: "10. HTML Audio and Video",
description: "HTML can display media without requiring an external plugin. The audio and video elements support controls for playback.",
syntax: `<audio controls>
    <source src="music.mp3" type="audio/mpeg">
    Your browser does not support audio.
</audio>

<video controls width="400">
    <source src="video.mp4" type="video/mp4">
    Your browser does not support video.
</video>`,
explanation: "The source element allows you to provide media files. The controls attribute displays playback controls.",
note: "You need an actual audio or video file in your project folder for this example to play."
}
],

css: [
{
title: "1. Introduction to CSS",
description: "CSS stands for Cascading Style Sheets. It controls the appearance of HTML elements, including colors, spacing, typography and layout.",
syntax: `h1 {
    color: green;
    font-size: 36px;
}

p {
    color: gray;
}`,
explanation: "A CSS rule contains a selector and a declaration block. Each declaration has a property and a value.",
note: "Change the heading color and font size in the Playground."
},
{
title: "2. CSS Selectors",
description: "Selectors identify which HTML elements should receive a style. Element, class and ID selectors are commonly used.",
syntax: `p {
    color: blue;
}

.card {
    background: beige;
}

#main-title {
    font-size: 40px;
}`,
explanation: "A class selector begins with a dot. An ID selector begins with a hash symbol. IDs should be unique within a page.",
note: "Create a class named highlight and apply it to a paragraph."
},
{
title: "3. Colors and Backgrounds",
description: "CSS supports named colors, hexadecimal values, RGB and HSL. Background properties can add colors and images to elements.",
syntax: `body {
    background-color: #F5F2EA;
}

h1 {
    color: rgb(45, 85, 60);
}

.card {
    background: linear-gradient(
        120deg, #DCE5D9, #F1EBDD
    );
}`,
explanation: "Hexadecimal color values begin with #. RGB defines red, green and blue amounts. Gradients blend multiple colors.",
note: "Experiment with different colors and gradients."
},
{
title: "4. Fonts and Text",
description: "Typography affects how readable and attractive a website is. CSS controls font family, size, weight, line height and alignment.",
syntax: `p {
    font-family: Arial, sans-serif;
    font-size: 16px;
    font-weight: 500;
    line-height: 1.8;
    text-align: left;
}

h1 {
    text-transform: uppercase;
}`,
explanation: "Font size controls text size. Font weight controls thickness. Line height controls vertical space between lines.",
note: "Try changing a paragraph to a larger font and centered alignment."
},
{
title: "5. The CSS Box Model",
description: "Every element is represented as a rectangular box. The box model consists of content, padding, border and margin.",
syntax: `.card {
    width: 250px;
    padding: 20px;
    border: 2px solid green;
    margin: 30px;
    box-sizing: border-box;
}`,
explanation: "Padding is space inside the border. Margin is space outside the border. Border surrounds the padding and content.",
note: "Try changing padding and margin and observe the difference."
},
{
title: "6. Display and Positioning",
description: "The display property controls how elements participate in layout. Common values include block, inline, inline-block, flex and grid.",
syntax: `.container {
    display: flex;
    gap: 15px;
}

.box {
    position: relative;
}

.fixed-button {
    position: fixed;
    bottom: 20px;
    right: 20px;
}`,
explanation: "Block elements generally start on a new line. Inline elements flow within text. Fixed elements stay positioned relative to the viewport.",
note: "Try using display: flex on a group of three boxes."
},
{
title: "7. Flexbox",
description: "Flexbox is a one-dimensional layout system. It helps arrange elements in a row or column and control their alignment and spacing.",
syntax: `.container {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 20px;
    flex-wrap: wrap;
}`,
explanation: "justify-content controls distribution along the main axis. align-items controls alignment along the cross axis.",
note: "Create three boxes and arrange them in a centered row."
},
{
title: "8. CSS Grid",
description: "CSS Grid is a two-dimensional layout system. It allows you to organize content into rows and columns.",
syntax: `.container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
}

.card {
    padding: 25px;
}`,
explanation: "The fr unit represents a fraction of available space. Grid is useful for card layouts and complete page structures.",
note: "Create a grid with two equal columns."
},
{
title: "9. Borders and Shadows",
description: "Borders define element edges. Border radius rounds corners. Box shadows add depth and visual separation.",
syntax: `.card {
    border: 1px solid #ddd;
    border-radius: 16px;
    box-shadow: 0 8px 25px rgba(0,0,0,0.1);
}`,
explanation: "The box-shadow property accepts horizontal offset, vertical offset, blur, optional spread and color.",
note: "Try making a rounded card with a soft shadow."
},
{
title: "10. Responsive Design",
description: "Responsive design makes websites adapt to different screen sizes. Media queries allow styles to change at selected viewport widths.",
syntax: `.container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
}

@media (max-width: 700px) {
    .container {
        grid-template-columns: 1fr;
    }
}`,
explanation: "A viewport is the visible area of a browser. Media queries help change layouts for tablets and phones.",
note: "Resize your browser and observe how the layout changes."
}
],

javascript: [
{
title: "1. Introduction to JavaScript",
description: "JavaScript is a programming language that adds behaviour and interactivity to websites. It can respond to clicks, update content and process information.",
syntax: `console.log("Hello World!");

alert("Welcome to JavaScript!");`,
explanation: "console.log displays information in the browser developer console. alert displays a message dialog.",
note: "Open the browser developer tools with F12 and look at the Console."
},
{
title: "2. Variables",
description: "Variables store information that can be used later. JavaScript commonly uses let and const to declare variables.",
syntax: `let name = "Alex";
let age = 18;

const country = "India";

console.log(name);
console.log(age);
console.log(country);`,
explanation: "Use let when a value may change. Use const when the variable should not be reassigned. Avoid var in most modern beginner code.",
note: "Create variables for your name, age and favourite programming language."
},
{
title: "3. Data Types",
description: "JavaScript has several data types. Common primitive types include string, number, boolean, undefined, null, bigint and symbol. Objects are another important category.",
syntax: `let name = "Alex";       // String
let age = 18;             // Number
let isStudent = true;     // Boolean
let result;               // Undefined
let empty = null;          // Null

console.log(typeof name);
console.log(typeof age);`,
explanation: "Strings contain text. Numbers represent numeric values. Booleans are true or false. typeof can inspect the type of a value.",
note: "Create one variable of each of the first five types."
},
{
title: "4. Operators",
description: "Operators perform calculations, comparisons and logical operations. Arithmetic operators include +, -, *, / and %.",
syntax: `let a = 10;
let b = 5;

console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log(a / b);
console.log(a % b);

console.log(a > b);
console.log(a === b);`,
explanation: "Comparison operators return Boolean values. Use === for strict equality because it checks both value and type.",
note: "Try calculating the remainder when 17 is divided by 4."
},
{
title: "5. Conditional Statements",
description: "Conditional statements allow a program to make decisions. The if, else if and else statements execute different blocks depending on conditions.",
syntax: `let marks = 75;

if (marks >= 90) {
    console.log("Excellent");
} else if (marks >= 50) {
    console.log("Pass");
} else {
    console.log("Try again");
}`,
explanation: "The condition inside parentheses is evaluated. If it is true, its associated block runs.",
note: "Write a program that checks whether a number is positive or negative."
},
{
title: "6. Loops",
description: "Loops repeat a block of code. The for loop is useful when you know how many repetitions you need. The while loop repeats while its condition remains true.",
syntax: `for (let i = 1; i <= 5; i++) {
    console.log(i);
}

let count = 1;

while (count <= 3) {
    console.log(count);
    count++;
}`,
explanation: "A for loop has an initialization, condition and update. Make sure a while loop eventually changes its condition to avoid an infinite loop.",
note: "Print the numbers from 1 to 10."
},
{
title: "7. Functions",
description: "Functions are reusable blocks of code. They can accept inputs called parameters and return results.",
syntax: `function greet(name) {
    return "Hello " + name;
}

let message = greet("Alex");

console.log(message);`,
explanation: "A function is called by writing its name followed by parentheses. The return keyword sends a value back to the caller.",
note: "Create a function that adds two numbers and returns the result."
},
{
title: "8. Arrays",
description: "Arrays store multiple values in an ordered collection. Array indexes begin at zero.",
syntax: `let languages = [
    "HTML",
    "CSS",
    "JavaScript"
];

console.log(languages[0]);

languages.push("Python");

console.log(languages.length);`,
explanation: "Use square brackets to access an array item. push adds an item to the end. length gives the number of elements.",
note: "Create an array of five favourite movies and print the third item."
},
{
title: "9. Objects",
description: "Objects store related information as key-value pairs. They are useful for representing real-world things.",
syntax: `let student = {
    name: "Alex",
    age: 18,
    course: "CSE"
};

console.log(student.name);
console.log(student.age);`,
explanation: "Properties can be accessed using dot notation or bracket notation. Objects can also contain functions called methods.",
note: "Create a student object with name, age and college properties."
},
{
title: "10. DOM and Events",
description: "The Document Object Model, or DOM, represents a web page as objects. JavaScript can use the DOM to select and change HTML elements. Events allow code to respond to user actions.",
syntax: `// HTML: <h1 id="title">Hello</h1>
// HTML: <button id="btn">Click me</button>

const title = document.getElementById("title");
const button = document.getElementById("btn");

button.addEventListener("click", function() {
    title.textContent = "You clicked!";
});`,
explanation: "getElementById selects an element by its ID. addEventListener attaches a function that runs when an event happens.",
note: "Try creating a button that changes a heading when clicked."
}
]

};

// ========================================

// PROJECT TEMPLATES
// ========================================

function loadProject(project) {
    const projects = {
        portfolio: {
            html: `<main class="profile">
<h1>Hello, I'm Alex!</h1>
<p>Beginner web developer.</p>
<h2>About Me</h2>
<p>I love learning HTML, CSS and JavaScript.</p>
<h2>My Skills</h2>
<p>HTML · CSS · JavaScript</p>
</main>`,
            css: `body {
    font-family: Arial;
    background: #e9efe7;
    padding: 40px;
}
.profile {
    max-width: 600px;
    margin: auto;
    background: white;
    padding: 30px;
    border-radius: 18px;
}
h1 { color: #354e3e; }`,
            js: `console.log("My portfolio is ready!");`
        },

        calculator: {
            html: `<h1>Simple Calculator</h1>
<input id="a" type="number" placeholder="First number">
<input id="b" type="number" placeholder="Second number">
<button onclick="calculate()">Add</button>
<h2 id="result">Result: </h2>`,
            css: `body {
    font-family: Arial;
    padding: 35px;
    text-align: center;
}
input, button {
    padding: 12px;
    margin: 5px;
}
button {
    background: #354e3e;
    color: white;
    border: 0;
    border-radius: 8px;
}`,
            js: `function calculate() {
    const a = Number(document.getElementById("a").value);
    const b = Number(document.getElementById("b").value);
    document.getElementById("result").textContent =
        "Result: " + (a + b);
}`
        },

        todo: {
            html: `<h1>My To-Do List</h1>
<input id="task" placeholder="Enter a task">
<button onclick="addTask()">Add Task</button>
<ul id="list"></ul>`,
            css: `body {
    font-family: Arial;
    padding: 35px;
    background: #f1f4ed;
}
input, button {
    padding: 12px;
    border-radius: 8px;
}
button {
    background: #354e3e;
    color: white;
    border: 0;
}
li { margin: 12px 0; }`,
            js: `function addTask() {
    const input = document.getElementById("task");
    const value = input.value.trim();

    if (!value) return;

    const item = document.createElement("li");
    item.textContent = value;
    document.getElementById("list").appendChild(item);

    input.value = "";
}`
        }
    };

    const selected = projects[project];

    document.getElementById("html-code").value = selected.html;
    document.getElementById("css-code").value = selected.css;
    document.getElementById("js-code").value = selected.js;

    showPage("playground");
    switchEditor("html");
    runCode();

    showToast("Project loaded. Start experimenting!");
}

// ========================================


// ========================================
// CODENEST ACADEMY - LEARNING ENGINE V2
// ========================================

const pageNames = {
    home: "Dashboard",
    html: "HTML Academy",
    css: "CSS Academy",
    javascript: "JavaScript Academy",
    playground: "Code Playground",
    quiz: "Practice Quiz",
    projects: "Projects",
    progress: "My Progress"
};

const courseNames = {
    html: "HTML",
    css: "CSS",
    javascript: "JavaScript"
};

const STORAGE_KEYS = {
    lessons: "codenestQuizLessonsV2",
    points: "codenestPoints",
    playground: "codenestPlayground"
};

function readStoredJSON(key, fallback) {
    try {
        const value = localStorage.getItem(key);
        return value ? JSON.parse(value) : fallback;
    } catch (error) {
        return fallback;
    }
}

let completedLessons = readStoredJSON(STORAGE_KEYS.lessons, []);
if (!Array.isArray(completedLessons)) completedLessons = [];

let quizPoints = Number(localStorage.getItem(STORAGE_KEYS.points) || 0);
if (!Number.isFinite(quizPoints)) quizPoints = 0;

let selectedLessons = { html: 0, css: 0, javascript: 0 };

function lessonKey(course, index) {
    return `${course}-${index}`;
}

function saveLessons() {
    localStorage.setItem(STORAGE_KEYS.lessons, JSON.stringify(completedLessons));
    window.syncProgress?.();
}

function isLessonComplete(course, index) {
    return completedLessons.includes(lessonKey(course, index));
}

function isCourseComplete(course) {
    return courses[course].every((_, index) => isLessonComplete(course, index));
}

function isCourseUnlocked(course) {
    if (course === "html") return true;
    if (course === "css") return isCourseComplete("html");
    if (course === "javascript") return isCourseComplete("css");
    return true;
}

function isLessonUnlocked(course, index) {
    if (!isCourseUnlocked(course)) return false;
    return index === 0 || isLessonComplete(course, index - 1);
}

function showPage(page) {
    if (["html", "css", "javascript"].includes(page) && !isCourseUnlocked(page)) {
        const required = page === "css" ? "Complete every HTML topic quiz first." :
            "Complete every CSS topic quiz first.";
        showToast(`🔒 ${required}`);
        return;
    }

    const target = document.getElementById("page-" + page);
    if (!target) return;

    document.querySelectorAll(".page").forEach(section => section.classList.remove("active"));
    target.classList.add("active");

    document.querySelectorAll(".nav-link").forEach(button => {
        button.classList.toggle("active", button.dataset.page === page);
    });

    const location = document.getElementById("current-location");
    if (location) location.textContent = pageNames[page] || "Dashboard";

    const sidebar = document.getElementById("sidebar");
    if (sidebar) sidebar.classList.remove("open");

    if (page === "progress") updateProgress();
    if (page === "home") updateDashboard();
}

function toggleSidebar() {
    document.getElementById("sidebar").classList.toggle("open");
}

// ========================================
// COURSE SYSTEM + TOPIC QUIZZES
// ========================================

function renderCourse(course) {
    const container = document.getElementById(course + "-course");
    if (!container) return;

    const lessons = courses[course];
    const doneCount = lessons.filter((_, index) => isLessonComplete(course, index)).length;

    const lessonButtons = lessons.map((lesson, index) => {
        const done = isLessonComplete(course, index);
        const unlocked = isLessonUnlocked(course, index);
        const active = selectedLessons[course] === index;

        return `
            <button
                class="lesson-button ${active ? "active" : ""} ${done ? "done" : ""} ${!unlocked ? "locked" : ""}"
                onclick="selectLesson('${course}', ${index})"
                ${!unlocked ? "disabled" : ""}
                aria-label="${lesson.title}${!unlocked ? ", locked" : ""}">
                <span>${!unlocked ? "🔒" : done ? "✓" : "○"}</span>
                ${lesson.title}
            </button>
        `;
    }).join("");

    container.innerHTML = `
        <aside class="lesson-list">
            <h3>${courseNames[course]} Lessons</h3>
            <p class="course-count">${doneCount} / ${lessons.length} topics passed</p>
            <div class="course-mini-track">
                <div style="width:${Math.round(doneCount / lessons.length * 100)}%"></div>
            </div>
            ${lessonButtons}
        </aside>
        <article class="lesson-content" id="${course}-lesson-content"></article>
    `;

    if (!isLessonUnlocked(course, selectedLessons[course])) {
        selectedLessons[course] = Math.max(0, lessons.findIndex((_, i) => isLessonUnlocked(course, i)));
    }
    displayLesson(course, selectedLessons[course]);
}

function selectLesson(course, index) {
    if (!isLessonUnlocked(course, index)) {
        showToast("🔒 Pass the previous topic quiz to unlock this lesson.");
        return;
    }
    selectedLessons[course] = index;
    renderCourse(course);
}

function displayLesson(course, index) {
    const lesson = courses[course][index];
    const done = isLessonComplete(course, index);
    const target = document.getElementById(course + "-lesson-content");
    if (!target) return;

    const previousButton = index > 0
        ? `<button class="secondary-button" onclick="selectLesson('${course}', ${index - 1})">← Previous</button>`
        : "";

    const nextUnlocked = index < courses[course].length - 1 && isLessonUnlocked(course, index + 1);
    const nextButton = index < courses[course].length - 1
        ? `<button class="secondary-button" onclick="selectLesson('${course}', ${index + 1})" ${!nextUnlocked ? "disabled" : ""}>${nextUnlocked ? "Next lesson →" : "🔒 Next lesson"}</button>`
        : "";

    target.innerHTML = `
        <span class="eyebrow">${courseNames[course]} ACADEMY · TOPIC ${index + 1} OF ${courses[course].length}</span>
        <div class="lesson-heading-row">
            <h2>${lesson.title}</h2>
            <span class="lesson-status ${done ? "passed" : "pending"}">${done ? "✓ Quiz passed" : "Quiz required"}</span>
        </div>

        <h3>What you will learn</h3>
        <p>${lesson.description}</p>

        <h3>Code example</h3>
        <pre></pre>

        <h3>Understand the concept</h3>
        <p>${lesson.explanation}</p>

        <div class="note">💡 <strong>Practice tip:</strong> ${lesson.note}</div>

        <div class="topic-quiz-callout">
            <div>
                <strong>${done ? "Topic completed!" : "Ready to check your understanding?"}</strong>
                <p>${done ? "You passed this topic. You can retake the quiz for practice." : "Pass this short topic quiz to unlock the next lesson."}</p>
            </div>
            <button class="primary-button" onclick="startTopicQuiz('${course}', ${index})">${done ? "Retake quiz" : "Take topic quiz →"}</button>
        </div>

        <div class="lesson-actions">
            <button class="secondary-button" onclick="openLessonInPlayground('${course}', ${index})">Try in Playground ↗</button>
            ${previousButton}
            ${nextButton}
        </div>
    `;

    target.querySelector("pre").textContent = lesson.syntax;
}

function completeLesson() {
    showToast("Lessons are completed by passing their topic quiz.");
}

function openLessonInPlayground(course, index) {
    const lesson = courses[course][index];
    let html = "";
    let css = "";
    let js = "";

    if (course === "html") {
        html = lesson.syntax;
    } else if (course === "css") {
        html = `<main class="demo-card"><h1>Try CSS styling!</h1><p>Change the styles and see what happens.</p><button>Example button</button></main>`;
        css = lesson.syntax;
    } else {
        html = `<h1 id="title">Hello World</h1><button id="btn">Click me</button>`;
        js = lesson.syntax.replace(
            /\/\/ HTML:.*\n/g,
            ""
        );
    }

    document.getElementById("html-code").value = html;
    document.getElementById("css-code").value = css;
    document.getElementById("js-code").value = js;
    savePlaygroundDraft();

    switchEditor("html");
    showPage("playground");
    runCode();
}

// ========================================
// PLAYGROUND
// ========================================

const starterHTML = `<main class="welcome-card">
    <span class="tag">MY FIRST WEBSITE</span>
    <h1>Hello, World! 👋</h1>
    <p>Welcome to my first website built with CodeNest.</p>
    <button onclick="sayHello()">Click Me</button>
</main>`;

const starterCSS = `* {
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background: #f2f5ed;
    padding: 40px;
    color: #29372e;
}

.welcome-card {
    max-width: 560px;
    margin: 30px auto;
    padding: 35px;
    text-align: center;
    background: white;
    border-radius: 20px;
    box-shadow: 0 12px 35px rgba(40, 60, 40, 0.10);
}

.tag {
    color: #718875;
    font-size: 11px;
    letter-spacing: 2px;
    font-weight: bold;
}

h1 {
    color: #354e3e;
}

button {
    background: #354e3e;
    color: white;
    padding: 12px 22px;
    border: none;
    border-radius: 9px;
    cursor: pointer;
}`;

const starterJS = `function sayHello() {
    alert("Welcome to CodeNest!");
}`;

function switchEditor(language) {
    document.querySelectorAll(".editor-panel").forEach(panel => panel.classList.remove("active"));
    document.querySelectorAll(".editor-tab").forEach(tab => tab.classList.remove("active"));

    const panel = document.getElementById("editor-" + language);
    const tab = document.querySelector('.editor-tab[data-editor="' + language + '"]');

    if (panel) panel.classList.add("active");
    if (tab) tab.classList.add("active");
}

function savePlaygroundDraft() {
    const draft = {
        html: document.getElementById("html-code").value,
        css: document.getElementById("css-code").value,
        js: document.getElementById("js-code").value
    };
    localStorage.setItem(STORAGE_KEYS.playground, JSON.stringify(draft));
    window.syncProgress?.();
}

function resetPlayground() {
    document.getElementById("html-code").value = starterHTML;
    document.getElementById("css-code").value = starterCSS;
    document.getElementById("js-code").value = starterJS;
    savePlaygroundDraft();
    switchEditor("html");
    runCode();
    showToast("Starter code restored.");
}

function runCode() {
    const html = document.getElementById("html-code").value;
    const css = document.getElementById("css-code").value;
    const js = document.getElementById("js-code").value;

    const safeHTML = html.replace(/<\/script/gi, "<\\/script");
    const safeCSS = css.replace(/<\/style/gi, "<\\/style");
    const jsPayload = JSON.stringify(js).replace(/</g, "\\u003c");

    const output = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<style>
body { font-family: Arial, sans-serif; color: #29372e; padding: 18px; }
${safeCSS}
#codenest-runtime-error {
    display: none; margin: 16px 0; padding: 12px;
    border-radius: 8px; color: #8b3025; background: #fff0ed;
    border: 1px solid #edc2b8; white-space: pre-wrap;
}
</style>
</head>
<body>
<div id="codenest-runtime-error"></div>
${safeHTML}
<script>
window.addEventListener("error", function(event) {
    const box = document.getElementById("codenest-runtime-error");
    if (box) {
        box.style.display = "block";
        box.textContent = "JavaScript error: " + event.message;
    }
});
<\/script>
<script>
try {
    (0, eval)(${jsPayload});
} catch (error) {
    const box = document.getElementById("codenest-runtime-error");
    if (box) {
        box.style.display = "block";
        box.textContent = "JavaScript error: " + error.message;
    }
}
<\/script>
</body>
</html>`;

    document.getElementById("code-output").srcdoc = output;
    savePlaygroundDraft();
}

let previewTimer;

function initializePlayground() {
    const saved = readStoredJSON(STORAGE_KEYS.playground, null);
    document.getElementById("html-code").value = saved?.html ?? starterHTML;
    document.getElementById("css-code").value = saved?.css ?? starterCSS;
    document.getElementById("js-code").value = saved?.js ?? starterJS;

    ["html-code", "css-code", "js-code"].forEach(id => {
        const editor = document.getElementById(id);

        editor.addEventListener("keydown", event => {
            if (event.key === "Tab") {
                event.preventDefault();
                const start = editor.selectionStart;
                const end = editor.selectionEnd;
                editor.setRangeText("    ", start, end, "end");
                editor.dispatchEvent(new Event("input", { bubbles: true }));
            }

            if (event.ctrlKey && event.key === "Enter") {
                event.preventDefault();
                runCode();
                showToast("Preview updated.");
            }
        });

        editor.addEventListener("input", () => {
            savePlaygroundDraft();
            clearTimeout(previewTimer);
            previewTimer = setTimeout(runCode, 650);
        });
    });
}

// ========================================
// GENERAL PRACTICE QUIZ + TOPIC QUIZZES
// ========================================

const questions = [
    {
        question: "What does HTML stand for?",
        options: [
            "HyperText Markup Language",
            "HighText Machine Language",
            "Hyper Tool Markup Language",
            "Home Text Markup Language"
        ],
        answer: 0,
        explanation: "HTML stands for HyperText Markup Language."
    },
    {
        question: "Which element creates a paragraph?",
        options: ["<h1>", "<p>", "<div>", "<br>"],
        answer: 1,
        explanation: "The p element represents a paragraph."
    },
    {
        question: "Which language is used to style websites?",
        options: ["HTML", "Python", "CSS", "SQL"],
        answer: 2,
        explanation: "CSS styles HTML content."
    },
    {
        question: "Which CSS property changes text color?",
        options: ["font-style", "background", "text-size", "color"],
        answer: 3,
        explanation: "The color property sets the foreground text color."
    },
    {
        question: "Which symbol begins a CSS class selector?",
        options: [".", "#", "@", "$"],
        answer: 0,
        explanation: "A dot selects an element by its class."
    },
    {
        question: "Which keyword declares a variable that can be reassigned?",
        options: ["const", "let", "static", "define"],
        answer: 1,
        explanation: "let declares a block-scoped variable that can be reassigned."
    },
    {
        question: "Which method displays information in the console?",
        options: ["print()", "show()", "console.log()", "display()"],
        answer: 2,
        explanation: "console.log() writes information to the console."
    },
    {
        question: "What is the first index of a JavaScript array?",
        options: ["1", "-1", "2", "0"],
        answer: 3,
        explanation: "JavaScript array indexing starts at zero."
    },
    {
        question: "Which statement checks a condition?",
        options: ["if", "repeat", "echo", "style"],
        answer: 0,
        explanation: "The if statement executes code when its condition is true."
    },
    {
        question: "Which method listens for a browser event?",
        options: ["getElement()", "addEventListener()", "makeEvent()", "listen()"],
        answer: 1,
        explanation: "addEventListener() registers an event handler."
    }
];

let currentQuestion = 0;
let selectedAnswer = false;
let quizCorrect = 0;
let quizMode = "general";
let activeQuizQuestions = questions;
let activeTopic = null;

function shuffleQuestionOptions(question) {
    const pairs = question.options.map((option, index) => ({
        option,
        correct: index === question.answer
    }));

    for (let i = pairs.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pairs[i], pairs[j]] = [pairs[j], pairs[i]];
    }

    return {
        ...question,
        options: pairs.map(pair => pair.option),
        answer: pairs.findIndex(pair => pair.correct)
    };
}

function createTopicQuiz(course, index) {
    const lesson = courses[course][index];
    const otherLessons = courses[course].filter((_, i) => i !== index);

    const firstDistractors = otherLessons
        .filter(item => item.description !== lesson.description)
        .slice(0, 3)
        .map(item => item.description);

    const secondDistractors = otherLessons
        .filter(item => item.note !== lesson.note)
        .slice(0, 3)
        .map(item => item.note);

    return [
        shuffleQuestionOptions({
            question: `Which statement best explains "${lesson.title.replace(/^\d+\.\s*/, "")}"?`,
            options: [lesson.description, ...firstDistractors],
            answer: 0,
            explanation: lesson.explanation
        }),
        shuffleQuestionOptions({
            question: `Which practice task is most relevant to "${lesson.title.replace(/^\d+\.\s*/, "")}"?`,
            options: [lesson.note, ...secondDistractors],
            answer: 0,
            explanation: "This practice task is taken from the lesson you just studied."
        })
    ];
}

function startTopicQuiz(course, index) {
    if (!isLessonUnlocked(course, index)) {
        showToast("🔒 Complete the previous topic first.");
        return;
    }

    quizMode = "topic";
    activeTopic = { course, index };
    activeQuizQuestions = createTopicQuiz(course, index);
    currentQuestion = 0;
    selectedAnswer = false;
    quizCorrect = 0;

    const heading = document.querySelector("#page-quiz .page-heading h1");
    const description = document.querySelector("#page-quiz .page-heading p");
    if (heading) heading.textContent = `${courseNames[course]} · ${courses[course][index].title}`;
    if (description) description.textContent = "Pass this topic quiz to unlock your next lesson. You need 2 correct answers.";

    showPage("quiz");
    renderQuestion();
}

function startQuiz() {
    quizMode = "general";
    activeTopic = null;
    activeQuizQuestions = questions;
    currentQuestion = 0;
    selectedAnswer = false;
    quizCorrect = 0;

    const heading = document.querySelector("#page-quiz .page-heading h1");
    const description = document.querySelector("#page-quiz .page-heading p");
    if (heading) heading.textContent = "Practice Quiz";
    if (description) description.textContent = "Choose the correct answer and improve your coding knowledge.";

    renderQuestion();
}

function renderQuestion() {
    const question = activeQuizQuestions[currentQuestion];

    document.getElementById("quiz-number").textContent = "Question " + (currentQuestion + 1);
    document.getElementById("quiz-progress").textContent =
        (currentQuestion + 1) + " / " + activeQuizQuestions.length;
    document.getElementById("quiz-fill").style.width =
        ((currentQuestion + 1) / activeQuizQuestions.length * 100) + "%";
    document.getElementById("quiz-question").textContent = question.question;
    document.getElementById("quiz-feedback").textContent = "";

    const nextButton = document.getElementById("next-question");
    nextButton.disabled = true;
    nextButton.style.display = "inline-block";
    nextButton.textContent =
        currentQuestion === activeQuizQuestions.length - 1 ? "Finish quiz →" : "Next question →";

    const options = document.getElementById("quiz-options");
    options.innerHTML = "";

    question.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.className = "quiz-option";
        button.textContent = option;
        button.addEventListener("click", () => checkAnswer(index));
        options.appendChild(button);
    });

    selectedAnswer = false;
}

function checkAnswer(index) {
    if (selectedAnswer) return;
    selectedAnswer = true;

    const question = activeQuizQuestions[currentQuestion];
    const buttons = document.querySelectorAll(".quiz-option");

    buttons.forEach((button, i) => {
        button.disabled = true;
        if (i === question.answer) button.classList.add("correct");
        else if (i === index) button.classList.add("wrong");
    });

    const feedback = document.getElementById("quiz-feedback");

    if (index === question.answer) {
        quizCorrect++;
        feedback.textContent = "Correct! 🎉 " + question.explanation;
        feedback.style.color = "#557E50";
    } else {
        feedback.textContent = "Not quite. " + question.explanation;
        feedback.style.color = "#A15F4D";
    }

    document.getElementById("next-question").disabled = false;
}

function finishTopicQuiz() {
    const { course, index } = activeTopic;
    const passed = quizCorrect === activeQuizQuestions.length;
    const key = lessonKey(course, index);
    const wasAlreadyComplete = completedLessons.includes(key);

    if (passed) {
        if (!wasAlreadyComplete) {
            completedLessons.push(key);
            quizPoints += 20;
            saveLessons();
            localStorage.setItem(STORAGE_KEYS.points, quizPoints);
            window.syncProgress?.();
        }

        renderCourse(course);
        updateDashboard();
        updateProgress();

        const nextIndex = index + 1;
        let actionButton = "";

        if (nextIndex < courses[course].length) {
            actionButton = `<button class="primary-button" onclick="selectLesson('${course}', ${nextIndex}); showPage('${course}');">Continue to next topic →</button>`;
        } else if (course === "html") {
            actionButton = `<button class="primary-button" onclick="showPage('css')">HTML complete — unlock CSS →</button>`;
        } else if (course === "css") {
            actionButton = `<button class="primary-button" onclick="showPage('javascript')">CSS complete — unlock JavaScript →</button>`;
        } else {
            actionButton = `<button class="primary-button" onclick="showPage('projects')">Explore beginner projects →</button>`;
        }

        document.getElementById("quiz-options").innerHTML = `
            <div class="quiz-result success">
                <div class="result-icon">✓</div>
                <h2>${wasAlreadyComplete ? "Quiz passed again!" : "Topic unlocked! 🎉"}</h2>
                <p>You answered ${quizCorrect} out of ${activeQuizQuestions.length} questions correctly.</p>
                <p>${wasAlreadyComplete ? "Your previous points were kept." : "You earned 20 points and completed this topic."}</p>
                ${actionButton}
            </div>
        `;
        document.getElementById("quiz-feedback").textContent = "Great work. Keep your momentum going!";
    } else {
        document.getElementById("quiz-options").innerHTML = `
            <div class="quiz-result retry">
                <div class="result-icon">↻</div>
                <h2>Not quite — try once more</h2>
                <p>You scored ${quizCorrect} out of ${activeQuizQuestions.length}. You need 2 out of 2 to unlock the next topic.</p>
                <button class="primary-button" onclick="startTopicQuiz('${course}', ${index})">Retry topic quiz</button>
                <button class="secondary-button" onclick="showPage('${course}')">Review lesson</button>
            </div>
        `;
        document.getElementById("quiz-feedback").textContent = "No progress was lost. Review the lesson and try again.";
    }

    document.getElementById("next-question").style.display = "none";
}

function nextQuestion() {
    if (!selectedAnswer) return;

    currentQuestion++;

    if (currentQuestion < activeQuizQuestions.length) {
        renderQuestion();
        return;
    }

    if (quizMode === "topic" && activeTopic) {
        finishTopicQuiz();
        return;
    }

    const points = quizCorrect * 10;
    quizPoints += points;
    localStorage.setItem(STORAGE_KEYS.points, quizPoints);
    window.syncProgress?.();

    document.getElementById("quiz-question").textContent = "Quiz completed! 🎉";
    document.getElementById("quiz-options").innerHTML = `
        <div class="quiz-result">
            <h2>Your score: ${quizCorrect} / ${activeQuizQuestions.length}</h2>
            <p>You earned ${points} points.</p>
            <button class="primary-button" onclick="startQuiz()">Try again</button>
        </div>
    `;
    document.getElementById("quiz-feedback").textContent = "Keep practising and improving!";
    document.getElementById("next-question").style.display = "none";

    updateDashboard();
    updateProgress();
}

// ========================================
// STREAK + DASHBOARD + PROGRESS
// ========================================

function updateStreak() {
    const today = new Date().toLocaleDateString("en-CA");
    const yesterday = new Date(Date.now() - 86400000).toLocaleDateString("en-CA");
    const lastDate = localStorage.getItem("codenestLastDate");
    let streak = Number(localStorage.getItem("codenestStreak") || 0);

    if (lastDate !== today) {
        streak = lastDate === yesterday ? streak + 1 : 1;
        localStorage.setItem("codenestStreak", streak);
        localStorage.setItem("codenestLastDate", today);
    }

    return streak;
}

let currentStreak = updateStreak();

function updateDashboard() {
    document.getElementById("lesson-stat").textContent = completedLessons.length;
    document.getElementById("score-stat").textContent = quizPoints;
    document.getElementById("home-streak").textContent = currentStreak + " days";
    document.getElementById("streak-count").textContent = currentStreak;

    const cards = document.querySelectorAll(".academy-card");
    const courseOrder = ["html", "css", "javascript"];

    cards.forEach((card, index) => {
        const course = courseOrder[index];
        if (!course) return;
        const button = card.querySelector("button");
        const unlocked = isCourseUnlocked(course);
        const done = isCourseComplete(course);

        card.classList.toggle("course-locked", !unlocked);
        if (button) {
            button.textContent = !unlocked
                ? "🔒 Locked"
                : done
                    ? "Review course →"
                    : `Continue ${courseNames[course]} →`;
        }
    });
}

function updateProgress() {
    document.getElementById("progress-lessons").textContent = completedLessons.length;
    document.getElementById("progress-score").textContent = quizPoints;
    document.getElementById("progress-streak").textContent = currentStreak;

    const target = document.getElementById("course-progress-list");
    target.innerHTML = Object.keys(courses).map(course => {
        const total = courses[course].length;
        const done = courses[course].filter((_, index) => isLessonComplete(course, index)).length;
        const percent = Math.round(done / total * 100);
        const unlocked = isCourseUnlocked(course);

        return `
            <div class="progress-row">
                <div>
                    <strong>${courseNames[course]} ${!unlocked ? "🔒" : ""}</strong>
                    <span>${done} / ${total} topics · ${percent}%</span>
                </div>
                <div class="progress-track">
                    <div class="progress-fill" style="width:${percent}%"></div>
                </div>
            </div>
        `;
    }).join("");
}

function clearProgress() {
    if (!confirm("Reset all passed topic quizzes, quiz points and learning progress?")) return;

    completedLessons = [];
    quizPoints = 0;
    localStorage.removeItem(STORAGE_KEYS.lessons);
    localStorage.removeItem(STORAGE_KEYS.points);
    window.syncProgress?.();

    selectedLessons = { html: 0, css: 0, javascript: 0 };
    renderCourse("html");
    renderCourse("css");
    renderCourse("javascript");
    updateDashboard();
    updateProgress();
    showToast("Your learning progress has been reset.");
}

// ========================================
// NOTIFICATIONS
// ========================================

let toastTimer;

function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
}

// ========================================
// INITIALIZE
// ========================================

function initializeCodeNest() {
    renderCourse("html");
    renderCourse("css");
    renderCourse("javascript");
    initializePlayground();
    startQuiz();
    updateDashboard();
    updateProgress();
    runCode();
}

initializeCodeNest();

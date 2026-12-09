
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

let activeLectureFilter = "All";
let activeLectureId = null;

function getCompletedLectureIds() {
    return JSON.parse(
        localStorage.getItem("eduSmartCompletedLectures") || "[]"
    );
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
    const matchingLectures = lectureCatalog.filter(lecture => {
        const matchesCourse =
            activeLectureFilter === "All" ||
            lecture.course === activeLectureFilter;
        const searchableText = [
            lecture.course,
            lecture.title,
            lecture.summary,
            ...lecture.takeaways
        ].join(" ").toLowerCase();

        return matchesCourse && searchableText.includes(searchTerm);
    });

    grid.textContent = "";
    document.getElementById("lectureEmptyState").hidden =
        matchingLectures.length > 0;

    matchingLectures.forEach(lecture => {
        const card = document.createElement("article");
        const category = document.createElement("span");
        const meta = document.createElement("div");
        const title = document.createElement("h3");
        const summary = document.createElement("p");
        const button = document.createElement("button");
        const isCompleted = completedLectureIds.includes(lecture.id);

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

        card.append(category, meta, title, summary, button);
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
    document.getElementById("lectures").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

function showNotes() {
    showLecture();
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

    document.getElementById("profileName").innerText =
        localStorage.getItem("studentName") || "Student";

    document.getElementById("profileEmail").innerText =
        localStorage.getItem("studentEmail") || "Not Added";
}

function editProfile() {
    let name = prompt("Enter your name:");
    let email = prompt("Enter your email:");

    if (name && email) {
        localStorage.setItem("studentName", name);
        localStorage.setItem("studentEmail", email);
        showProfile();
    }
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
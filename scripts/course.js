
const courses = [
    { id: 1, name: "Intro to Web Design", type: "WDD", completed: true, credits: 3 },
    { id: 2, name: "JavaScript Basics", type: "WDD", completed: false, credits: 3 },
    { id: 3, name: "Computer Science 101", type: "CSE", completed: true, credits: 4 },
    { id: 4, name: "Database Fundamentals", type: "CSE", completed: false, credits: 3 }
];

const courseContainer = document.getElementById('courseCards');
const totalCreditsSpan = document.getElementById('totalCredits');

function displayCourses(filteredCourses) {
    if (!courseContainer || !totalCreditsSpan) return;

    courseContainer.innerHTML = '';

    filteredCourses.forEach(course => {
        const card = document.createElement('div');
        card.classList.add('course-card');
        if (course.completed) card.classList.add('completed');

        card.innerHTML = `
            <h3>${course.name}</h3>
            <p>Type: ${course.type}</p>
            <p>Credits: ${course.credits}</p>
            <p>Status: ${course.completed ? "Completed" : "Not Completed"}</p>
        `;
        courseContainer.appendChild(card);
    });

    const totalCredits = filteredCourses.reduce((sum, course) => sum + course.credits, 0);
    totalCreditsSpan.textContent = totalCredits;
}

displayCourses(courses);

const allBtn = document.getElementById('allCourses');
const wddBtn = document.getElementById('wddCourses');
const cseBtn = document.getElementById('cseCourses');

if (allBtn) allBtn.addEventListener('click', () => displayCourses(courses));
if (wddBtn) wddBtn.addEventListener('click', () => displayCourses(courses.filter(c => c.type === "WDD")));
if (cseBtn) cseBtn.addEventListener('click', () => displayCourses(courses.filter(c => c.type === "CSE")));

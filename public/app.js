const studentsContainer = document.getElementById('studentsContainer');

const totalPresent = document.getElementById('totalPresent');
const totalAbsent = document.getElementById('totalAbsent');

let students = [];

async function loadStudents() {
    try {

        const response = await fetch('/api/students');

        students = await response.json();

        renderStudents();
        updateStatistics();

    } catch (error) {
        console.error(error);
    }
}

function renderStudents() {

    studentsContainer.innerHTML = '';

    students.forEach(student => {

        const card = document.createElement('article');

        card.classList.add('student-card');

        card.innerHTML = `
            <img
                src="${student.photo_student}"
                alt="${student.name_student}"
                width="150"
            >

            <h3>${student.name_student}</h3>

            <p>
                Estado:
                <strong>
                    ${student.status_student ? 'Asistió' : 'Faltó'}
                </strong>
            </p>

            <button class="present-btn">
                Asistió
            </button>

            <button class="absent-btn">
                Faltó
            </button>
        `;

        const presentBtn = card.querySelector('.present-btn');

        const absentBtn = card.querySelector('.absent-btn');

        presentBtn.addEventListener('click', () => {
            changeStatus(student._id, true);
        });

        absentBtn.addEventListener('click', () => {
            changeStatus(student._id, false);
        });

        studentsContainer.appendChild(card);
    });
}

async function changeStatus(id, status) {

    try {

        await fetch(`/api/students/${id}/status`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                status
            })
        });

        await loadStudents();

    } catch (error) {
        console.error(error);
    }
}

function updateStatistics() {

    const present = students.filter(
        student => student.status_student
    ).length;

    const absent = students.filter(
        student => !student.status_student
    ).length;

    totalPresent.textContent = present;
    totalAbsent.textContent = absent;
}

loadStudents();

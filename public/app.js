const API_URL = '/api/students';

const studentsContainer = document.getElementById('students-container');
const attendanceCount = document.getElementById('attendance-count');
const absenceCount = document.getElementById('absence-count');

let students = [];


/*
|--------------------------------------------------------------------------
| Obtener estudiantes
|--------------------------------------------------------------------------
*/
async function loadStudents() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error('No se pudieron obtener los estudiantes');
        }

        students = await response.json();

        renderStudents();
        updateSummary();

    } catch (error) {
        console.error(error);
    }
}


/*
|--------------------------------------------------------------------------
| Mostrar estudiantes
|--------------------------------------------------------------------------
*/
function renderStudents() {

    studentsContainer.innerHTML = '';

    students.forEach(student => {

        const card = document.createElement('article');
        card.classList.add('student-card');

        card.innerHTML = `
            <img
                src="${student.photo_student}"
                alt="Foto de ${student.name_student}"
                class="student-photo"
            >

            <h3>${student.name_student}</h3>

            <div class="buttons">

                <button
                    class="attendance-btn"
                    data-id="${student._id}"
                >
                    Asistencia
                </button>

                <button
                    class="absence-btn"
                    data-id="${student._id}"
                >
                    Falta
                </button>

            </div>
        `;

        studentsContainer.appendChild(card);
    });

    addButtonEvents();
}


/*
|--------------------------------------------------------------------------
| Eventos de botones
|--------------------------------------------------------------------------
*/
function addButtonEvents() {

    const attendanceButtons =
        document.querySelectorAll('.attendance-btn');

    const absenceButtons =
        document.querySelectorAll('.absence-btn');


    attendanceButtons.forEach(button => {

        button.addEventListener('click', async () => {

            const id = button.dataset.id;

            await updateStudentStatus(id, true);
        });
    });


    absenceButtons.forEach(button => {

        button.addEventListener('click', async () => {

            const id = button.dataset.id;

            await updateStudentStatus(id, false);
        });
    });
}


/*
|--------------------------------------------------------------------------
| Actualizar estado
|--------------------------------------------------------------------------
*/
async function updateStudentStatus(id, status) {

    try {

        const response = await fetch(
            `${API_URL}/${id}/status`,
            {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    status: status
                })
            }
        );

        if (!response.ok) {
            throw new Error('Error al actualizar estado');
        }

        const updatedStudent = await response.json();

        const index = students.findIndex(
            student => student._id === id
        );

        if (index !== -1) {
            students[index] = updatedStudent;
        }

        updateSummary();

    } catch (error) {
        console.error(error);
    }
}


/*
|--------------------------------------------------------------------------
| Resumen
|--------------------------------------------------------------------------
*/
function updateSummary() {

    const attended = students.filter(
        student => student.status_student === true
    ).length;

    const absent = students.filter(
        student => student.status_student === false
    ).length;

    attendanceCount.textContent = attended;
    absenceCount.textContent = absent;
}


/*
|--------------------------------------------------------------------------
| Inicio
|--------------------------------------------------------------------------
*/
loadStudents();

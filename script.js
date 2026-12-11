// База даних студентів
const studentsDatabase = {
    student1: {
        firstName: 'Роман',
        lastName: 'Романич',
        age: 18,
        isStudying: true,
        subject: 'Програмування',
        g1: 90,
        g2: 85,
        g3: 88
    },
    student2: {
        firstName: 'Олена',
        lastName: 'Коваленко',
        age: 19,
        isStudying: true,
        subject: 'Вища математика',
        g1: 95,
        g2: 92,
        g3: 98
    },
    student3: {
        firstName: 'Максим',
        lastName: 'Шевченко',
        age: 22,
        isStudying: false,
        subject: 'Бази даних',
        g1: 75,
        g2: 68,
        g3: 72
    }
};
// функція обчислень данних
function renderStudentData(studentName, studentLastName, studentAge, isStudying, favoriteSubject, grade1, grade2, grade3) {
    let averageGrade = (grade1 + grade2 + grade3) / 3;

    let academicStatus = '';
    if (averageGrade >= 90) {
        academicStatus = 'Відмінник';
    } else if (averageGrade >= 80) {
        academicStatus = 'Хорошист';
    } else if (averageGrade >= 60) {
        academicStatus = 'Трійочник';
    } else {
        academicStatus = 'Двійочник';
    }

    let ageCategory = '';
    if (studentAge < 18) {
        ageCategory = 'Неповнолітній студент';
    } else if (studentAge <= 20) {
        ageCategory = 'Молодий студент';    
    } else {
        ageCategory = 'Зрілий студент';
    }

    let fullName = studentName + ' ' + studentLastName;
    let maxGrade = Math.max(grade1, grade2, grade3);
    let minGrade = Math.min(grade1, grade2, grade3);
    let gradeDifference = maxGrade - minGrade;
    let successPercentage = (averageGrade / 100) * 100;

    // Валідація даних
    let errors = [];
    if (typeof studentAge !== 'number' || isNaN(studentAge) || studentAge < 16 || studentAge > 100) {
        errors.push("Некоректний вік! Вкажіть число від 16 до 100.");
    }
    const grades = [grade1, grade2, grade3];
    grades.forEach((grade, index) => {
        if (typeof grade !== 'number' || isNaN(grade) || grade < 0 || grade > 100) {
            errors.push(`Некоректна оцінка №${index + 1} (${grade})! Оцінка має бути числом від 0 до 100.`);
        }
    });

    const validationStatusHTML = errors.length === 0
        ? `<p><strong>Статус даних:</strong> <span style="color: green;">Дані коректні та пройшли перевірку</span></p>`
        : `<p><strong>Помилка даних:</strong><br><span style="color: red;">${errors.join('<br>')}</span></p>`;

    // 1. Блок основної інформації
    document.getElementById('main-info').innerHTML = `
        <p><strong>ПІБ студента:</strong> ${fullName}</p>
        <p><strong>Вік:</strong> ${studentAge} років</p>
        <p><strong>Статус навчання:</strong> ${isStudying ? 'Навчається' : 'Ні'}</p>
        <p><strong>Улюблений предмет:</strong> ${favoriteSubject}</p>
        ${validationStatusHTML}
    `;

    // 2. Блок оцінок та успішності
    document.getElementById('grades-info').innerHTML = `
        <p><strong>Оцінки з предметів:</strong> ${grade1}, ${grade2}, ${grade3}</p>
        <p><strong>Середній бал:</strong> ${averageGrade.toFixed(1)}</p>
        <p><strong>Відсоток успішності:</strong> ${successPercentage.toFixed(1)}%</p>
        <p><strong>Різниця між макс і мін оцінкою:</strong> ${gradeDifference}</p>
    `;

    // 3. Блок категорії студента
    document.getElementById('status-info').innerHTML = `
        <p><strong>Категорія успішності:</strong> ${academicStatus}</p>
        <p><strong>Вікова категорія:</strong> ${ageCategory}</p>
    `;
}
// Функція заповнення форми даними обраного студента
function fillFormWithStudentData(studentKey) {
    const student = studentsDatabase[studentKey];
    if (!student) return;

    document.getElementById('input-name').value = student.firstName;
    document.getElementById('input-lastname').value = student.lastName;
    document.getElementById('input-age').value = student.age;
    document.getElementById('input-studying').value = student.isStudying.toString();
    document.getElementById('input-subject').value = student.subject;
    document.getElementById('input-g1').value = student.g1;
    document.getElementById('input-g2').value = student.g2;
    document.getElementById('input-g3').value = student.g3;

    renderStudentData(student.firstName, student.lastName, student.age, student.isStudying, student.subject, student.g1, student.g2, student.g3);
}

// Ініціалізація
fillFormWithStudentData('student1');

// Зміна студента у випадаючому списку
document.getElementById('select-student').addEventListener('change', function(event) {
    fillFormWithStudentData(event.target.value);
});

// Збереження даних через форму
document.getElementById('student-form').addEventListener('submit', function(event) {
    event.preventDefault();
    // записує нові данні
    let newName = document.getElementById('input-name').value;
    let newLastName = document.getElementById('input-lastname').value;
    let newAge = Number(document.getElementById('input-age').value);
    let newIsStudying = document.getElementById('input-studying').value === 'true';
    let newSubject = document.getElementById('input-subject').value;
    let newG1 = Number(document.getElementById('input-g1').value);
    let newG2 = Number(document.getElementById('input-g2').value);
    let newG3 = Number(document.getElementById('input-g3').value);

    renderStudentData(newName, newLastName, newAge, newIsStudying, newSubject, newG1, newG2, newG3);
});
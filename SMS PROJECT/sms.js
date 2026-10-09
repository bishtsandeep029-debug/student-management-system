// =============================
// Get HTML Elements
// =============================

let nameInput = document.getElementById("name");
let courseInput = document.getElementById("course");
let marksInput = document.getElementById("marks");

let studentForm = document.getElementById("selection");

let addBtn = document.getElementById("add");
let clearBtn = document.getElementById("clear");

let searchInput = document.getElementById("search");

const nameError = document.getElementById("nameError");
const courseError = document.getElementById("courseError");
const marksError = document.getElementById("marksError");

let totalStd = document.getElementById("display-total");
let courseStd = document.getElementById("display-courses");
let avrgStd = document.getElementById("display-average");
let highestStd = document.getElementById("highest-marks");

let studentlist = document.getElementById("studentList");

let emptyMessage = document.getElementById("emptyMessage");

let averageMarks = document.getElementById("footer-average-marks");

//   get data from  local storage

let students = JSON.parse(localStorage.getItem("students")) || [];

function displaystudent(studentarray = students) {
  studentlist.innerHTML = "";

  if (studentarray.length == 0) {
    totalStd.textContent = 0;
    courseStd.textContent = 0;
    highestStd.textContent = 0;
    averageMarks.textContent = 0;
    avrgStd.textContent = 0;
    emptyMessage.style.display = "block";
    return;
  }

  emptyMessage.style.display = "none";

  studentarray.forEach((student, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
           <td>${index + 1} </td>
           <td>${student.name}</td>
          <td>${student.course}</td>
          <td>${student.marks}</td>
          <td>
              <button 
                class = "edit-button"
                onclick = "editstudent('${student.id}')">
                       Edit
               </button>
                        
              <button 
                class = "delete-button"
                onclick = "deletestudent('${student.id}')">
                      Delete
               </button>
                        </td>
         `;
    studentlist.append(row);
  });

  totalStd.textContent = studentarray.length;
  updatestatistics(studentarray);
}

// set data from local storage
function savestudents() {
  localStorage.setItem("students", JSON.stringify(students));
}

//valid form
function validform() {
  let isvalid = true;

  clearerror(); // alrrady declatre

  if (nameInput.value.trim() == "") {
    nameError.innerHTML = "Name is Required ";
    isvalid = false;
  }

  if (courseInput.value.trim() == "") {
    courseError.innerHTML = "Course is required";
    isvalid = false;
  }

  if (marksInput.value.trim() == "") {
    marksError.innerHTML = "marks is required";
    isvalid = false;
  }
  const marks = Number.isNaN(marksInput.value.trim()) ? null : Number(marksInput.value.trim());

  if (marks === null || marks < 0 || marks > 100) {
    marksError.innerHTML = "Marks Should be a valid number between 0 and 100";
    isvalid = false;
  }

  return isvalid;
}

function clearerror() {
  nameError.innerHTML = "";
  courseError.innerHTML = "";
  marksError.innerHTML = "";
}

studentForm.addEventListener("submit", (e) => {
  e.preventDefault();
  clearerror();

  if (!validform()) {
    return;
  }

  const name = nameInput.value.trim();
  const course = courseInput.value.trim();
  const marks = marksInput.value.trim();

  addstudent(name, course, marks);
});

function addstudent(name, course, marks) {
  const newstudent = {
    id: Date.now().toString(),
    name: name,
    course: course,
    marks: marks,
  };

  validform();

  students.push(newstudent);
  savestudents();

  displaystudent();
  studentForm.reset();
}

function updatestatistics(studentarray = students) {
  // total course
  const studentcourse = new Set(
    studentarray.map((student) => {
      return student.course.trim().toLowerCase();
    }),
  );
  courseStd.textContent = studentcourse.size;

  // highest marks
  let int_max = 0;
  let max = 0;
  studentarray.forEach((student) => {
    const number = Number(student.marks);
    max = Math.max(number, int_max);
    if (max > int_max) {
      int_max = max;
    }
  });
  highestStd.textContent = max;

  // Average marks
  let averge = 0;
  let sum = 0;
  studentarray.forEach((student) => {
    const num = Number(student.marks);
    sum += num;
  });
  averge = sum / studentarray.length;
  avrgStd.textContent = averge.toFixed(2);
  averageMarks.textContent = averge.toFixed(2);
}

function deletestudent(id) {
  const index = students.findIndex((student) => student.id === id);

  if (index !== -1 && confirm("Do you want to delete this student?")) {
    students.splice(index, 1);
    savestudents();
    displaystudent();
  }
}

function editstudent(id) {
  let student = students.find((student) => student.id === id);

  if (!student) {
    return;
  }

  nameInput.value = student.name;
  courseInput.value = student.course;
  marksInput.value = student.marks;

  // remove old student

  students = students.filter((student) => student.id !== id);

  savestudents();
  displaystudent();
  updatestatistics();
}

searchInput.addEventListener("input", (e) => {
  const searchtext = searchInput.value.trim().toLowerCase();

  const filterstudent = students.filter((student) => {
    return (
      student.name.toLowerCase().includes(searchtext) ||
      student.course.toLowerCase().includes(searchtext)
    );
  });

  displaystudent(filterstudent);
});

displaystudent();

import { students } from "./students.js";

let studentList = students; // SAME ARRAY POINTED

// 1️⃣ Add Student
function addStudent({ id = null, name, age, marks }) {
  if (typeof name !== "string" || name.trim() === "") {
    console.log("Invalid name.");
    return null;
  }
  if (typeof age !== "number" || age <= 0) {
    console.log("Invalid age.");
    return null;
  }
  if (typeof marks !== "number" || marks < 0 || marks > 100) {
    console.log("Invalid marks.");
    return null;
  }

  const newId = id === null ? getNextId() : id;
  if (studentList.some((s) => s.id === newId)) {
    console.log(`ID ${newId} already exists.`);
    return null;
  }

  const student = { id: newId, name: name.trim(), age, marks };
  studentList.push(student);
  console.log("✔ Student added:", student);
  return student;
}

// 2️⃣ Get Next ID
function getNextId() {
  if (studentList.length === 0) return 1;
  return Math.max(...studentList.map((s) => s.id)) + 1;
}

// 3️⃣ View Students
function viewStudents() {
  if (studentList.length === 0) {
    console.log("No students available.");
    return;
  }
  console.log("------ Students List ------");
  studentList.forEach((s) =>
    console.log(
      `ID: ${s.id} | Name: ${s.name} | Age: ${s.age} | Marks: ${s.marks}`
    )
  );
}

// 4️⃣ Search Student
function searchStudent(id) {
  const student = studentList.find((s) => s.id === id);
  if (!student) {
    console.log(`❌ Student with ID ${id} not found.`);
    return null;
  }
  console.log("✔ Student found:", student);
  return student;
}

// 5️⃣ Update Student
function updateStudent(id, fields = {}) {
  const index = studentList.findIndex((s) => s.id === id);
  if (index === -1) {
    console.log(`❌ Student with ID ${id} not found.`);
    return null;
  }

  const current = studentList[index];
  const updated = { ...current, ...fields };

  if (fields.age && typeof updated.age !== "number") {
    console.log("Invalid age.");
    return null;
  }
  if (fields.marks && typeof updated.marks !== "number") {
    console.log("Invalid marks.");
    return null;
  }

  studentList[index] = updated;
  console.log("✔ Student updated:", updated);
  return updated;
}

// 6️⃣ Delete Student
function deleteStudent(id) {
  const index = studentList.findIndex((s) => s.id === id);
  if (index === -1) {
    console.log(`❌ Student with ID ${id} not found.`);
    return false;
  }
  const removed = studentList.splice(index, 1)[0];
  console.log("✔ Student deleted:", removed);
  return true;
}

// 7️⃣ Calculate Average Marks
function calculateAverage() {
  if (studentList.length === 0) {
    console.log("No students to calculate average.");
    return 0;
  }
  const total = studentList.reduce((sum, s) => sum + s.marks, 0);
  const avg = total / studentList.length;
  console.log(
    `Average marks of ${studentList.length} students: ${avg.toFixed(2)}`
  );
  return avg;
}

// Export functions if needed for index.js
export {
  addStudent,
  getNextId,
  viewStudents,
  searchStudent,
  updateStudent,
  deleteStudent,
  calculateAverage,
};

// Table me data le jane ke liye
const tbody = document.querySelector("#studentTable tbody");

studentList.forEach((s) => {
  const tr = document.createElement("tr");
  tr.innerHTML = `
    <td>${s.id}</td>
    <td>${s.name}</td>
    <td>${s.age}</td>
    <td>${s.marks}</td>
    <td>
        <button class="update-btn" onclick="updateStudent(${s.id})">
            Update
        </button>
        <button class="delete-btn" onclick="deleteStudent(${s.id})">
            Delete
        </button>
    </td>
  `;
  tbody.appendChild(tr);
});

// Expose updateStudent globally so onclick can access it
window.updateStudent = function (id) {
  alert("Update clicked for Student ID: " + id);
};
window.deleteStudent = function (id) {
  alert("Delete clicked for Student ID: " + id);
};

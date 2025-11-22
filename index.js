import {
  addStudent,
  viewStudents,
  searchStudent,
  updateStudent,
  deleteStudent,
  calculateAverage,
} from "./script.js";

// Test calls
viewStudents();
addStudent({ name: "Dayal", age: 20, marks: 90 });
updateStudent(2, { marks: 95 });
searchStudent(3);
deleteStudent(5);
calculateAverage();
viewStudents();

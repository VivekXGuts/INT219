"use strict";
let student1 = {
    id: 1,
    name: "John Doe",
    course: "BTECH CSE",
    isActive: true
};
function displayStudent(student) {
    return "ID: " + student.id +
        "<br>Name: " + student.name +
        "<br>Active: " + student.isActive +
        "<br>Course: " + student.course;
}
document.getElementById("output").innerHTML =
    displayStudent(student1);

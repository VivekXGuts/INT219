interface Student {
    id: number;
    name: string;
    course: string;
    isActive: boolean;
}

let student1: Student = {
    id: 1,
    name: "John Doe",
    course: "BTECH CSE",
    isActive: true
};

function displayStudent(student: Student): string {
    return "ID: " + student.id +
        "<br>Name: " + student.name +
        "<br>Active: " + student.isActive +
        "<br>Course: " + student.course;
}

document.getElementById("output")!.innerHTML =
    displayStudent(student1);
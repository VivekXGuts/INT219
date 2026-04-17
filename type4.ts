let student = {
    name: "vivek",
    age: 20,
    id: 101
};

const demoElement = document.getElementById("demo");
if (demoElement) {
    demoElement.innerHTML =
        student.name + " " + student.age + " " + student.id;
}
interface Employee {
    id: number;
    name: string;
    salary?: number;
}

let emp: Employee = {
    id: 1,
    name: "Ram"
};

const e1 = document.getElementById("output");

if (e1) {
    e1.innerHTML =
        "ID: " + emp.id +
        "<br>Name: " + emp.name +
        "<br>Salary: " + (emp.salary ?? "Not provided");
}
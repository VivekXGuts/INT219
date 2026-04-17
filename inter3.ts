export{}

interface Registration{
    name: string;
    email: string;
    phone?: string;
    address?: string;
}
let user: Registration = {
    name: "Vivek",
    email: "vk@gmail.com",
    
}
const e1 = document.getElementById("form");

if (e1) {
    e1.innerHTML =
        "name: " + user.name +
        "<br>email: " + user.email
}
let user = {
    name: "Vivek",
    email: "vk@gmail.com",
};
const e1 = document.getElementById("form");
if (e1) {
    e1.innerHTML =
        "name: " + user.name +
            "<br>email: " + user.email;
}
export {};

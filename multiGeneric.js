function pair(key, value) {
    return [key, value];
}
const result = pair("Age", 21);
document.addEventListener("DOMContentLoaded", () => {
    const output = document.getElementById("output");
    if (output) {
        output.innerHTML = `
        Key: ${result[0]} <br>
        Value: ${result[1]}
        `;
    }
});
export {};

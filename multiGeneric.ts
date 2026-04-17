export {}

function pair<K, V>(key: K, value: V): [K, V] {
    return [key, value];
}

const result = pair<string, number>("Age", 21);

document.addEventListener("DOMContentLoaded", () => {
    const output = document.getElementById("output");

    if (output) {
        output.innerHTML = `
        Key: ${result[0]} <br>
        Value: ${result[1]}
        `;
    }
});
let A = [1, 2, 3, 6];
let B = [3, 4, 5, 6];
// Union
function getUnion(arr, arr2) {
    return [...new Set([...arr, ...arr2])];
}
// Intersection
function getIntersection(arr1, arr2) {
    return arr1.filter(item => arr2.includes(item));
}
// Run after DOM loads
document.addEventListener("DOMContentLoaded", () => {
    let unionResult = getUnion(A, B);
    let intersectionResult = getIntersection(A, B);
    let result = `Array A: [${A}] <br>
    Array B: [${B}] <br><br>

    <b>Union:</b> [${unionResult}] <br>
    <b>Intersection:</b> [${intersectionResult}] <br>`;
    const output = document.getElementById("output");
    if (output) {
        output.innerHTML = result;
    }
});
export {};

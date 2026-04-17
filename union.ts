export {}

let A: number[] = [1, 2, 3, 6];
let B: number[] = [3, 4, 5, 6];

// Union
function getUnion(arr: number[], arr2: number[]): number[] {
    return [...new Set([...arr, ...arr2])];
}

// Intersection
function getIntersection(arr1: number[], arr2: number[]): number[] {
    return arr1.filter(item => arr2.includes(item));
}

// Run after DOM loads
document.addEventListener("DOMContentLoaded", () => {

    let unionResult: number[] = getUnion(A, B);
    let intersectionResult: number[] = getIntersection(A, B);

    let result: string = 
    `Array A: [${A}] <br>
    Array B: [${B}] <br><br>

    <b>Union:</b> [${unionResult}] <br>
    <b>Intersection:</b> [${intersectionResult}] <br>`;

    const output = document.getElementById("output");

    if (output) {
        output.innerHTML = result;
    }
});
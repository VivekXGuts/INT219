export{}

function add(a:number, b:number):number {
    return a+b
}

let result: number = add(5,3)

document.getElementById("demo")!.innerHTML=result.toString();
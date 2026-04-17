import { getMessage } from "./message.js"
import { changeColor } from "./style.js"

window.changeText = function() {
    const element = document.getElementById("title")
    
    if (element) {
        element.textContent = getMessage()
        element.style.color = changeColor()
    }
}
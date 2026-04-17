import { changeFont } from './style1.js';
import { changeContent } from './content.js';

const btn = document.getElementById("btn");

btn.addEventListener("click", () => {
    changeFont();
    changeContent();
});
const startBtn=document.getElementById("start-btn");
startBtn.addEventListener("click",()=>{
    startBtn.disabled=true;
        getQuiz().then((quiz)=>{
            console.log(quiz);
        })
})

const loadQuestion=()=>{
    return new Promise((resolve)=>{
        setTimeout(()=>{
            resolve({
                question:"India is a ?",
                Options:["country","state","world","none"],
                answer:"Country"
            })
        },2000)
    })
}

startBtn.addEventListener("click",()=>{
    startBtn.textContent="Loading..."
    loadQuestion().then(data=>{
        startBtn.style.display="none"
        quizDiv.innerHTML=
        <h3></h3>

        const button=document.querySelectorAll(".option")
        button.forEach(btn=)
    })  
    bt
})
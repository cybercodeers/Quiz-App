var questions = [
    {
        question: "HTML Stands For _________",
        options: [
            "Anchor Text Language",
            "HTML",
            "Case Cading Style Sheet",
            "HyperText markup language",
        ],
        correctAns: "HyperText markup language",
    },
    {
        question: "CSS Stands For _________",
        options: [
            "Casecading Style Sheet",
            "Java",
            "Ram",
            "Hypertext markup language",
        ],
        correctAns: "Casecading Style Sheet",
    },
    {
        question: "JS Stands For _________",
        options: ["Java Style", "Java Script", "Script", "Script Src"],
        correctAns: "Java Script",
    },
    {
        question: "DOM Stands For _________",
        options: ["Document Object Model", "html", "Css", "Java"],
        correctAns: "Document Object Model",
    },
    {
        question: "RAM Stands For _________",
        options: ["Read Only Memory", "Dom", "Random Acccess Memory", "For Pc"],
        correctAns: "Random Acccess Memory",
    },
    {
        question: "ROM Stands For _________",
        options: [
            "Hyper Text Markup Language",
            "html",
            "HTml",
            "Read Only Memory",
        ],
        correctAns: "Read Only Memory",
    },
]
var currant = document.getElementById("currantqustion")
var last = document.getElementById("lastqustion")
var question = document.getElementById("question")
var Ans = document.getElementById("ans")
var currantindex = 0
var score =0

function showquestion() {
    currant.innerHTML = currantindex + 1
    last.innerHTML = questions.length
    question.innerHTML = questions[currantindex].question
    for (var i = 0; i < questions[currantindex].options.length; i++) {
        Ans.innerHTML += `<button class="ob" onclick="chackans('${questions[currantindex].options[i]}','${questions[currantindex].correctAns}')" >${questions[currantindex].options[i]}</button>`
    }
}
showquestion()
function Next() {
    if(currantindex == questions.length-1){
        alert(`final score ${score}`)
        currantindex=0
    }else{
     currantindex = currantindex + 1
    }
    Ans.innerHTML = ""
    showquestion()
}

function chackans(userAns,correctAns){
if(userAns== correctAns){
    score++
}
Next()
}


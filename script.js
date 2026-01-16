const quizData = [
    { question: "What is HTML?", options: ["Programming","Markup","Database","Framework"], answer: "Markup" },
    { question: "CSS stands for?", options: ["Cascading Style Sheets","Computer Style Sheets","Colorful Sheets","Creative"], answer: "Cascading Style Sheets" },
    { question: "Which language is used for web apps?", options: ["Python","JavaScript","C++","Java"], answer: "JavaScript" },
    { question: "Tag for headings?", options: ["<head>","<h1>","<title>","<p>"], answer: "<h1>" }
];

let current = 0, score = 0, timer, timeLeft = 30, userName = "";

function startQuiz() {
    userName = document.getElementById("userName").value.trim() || "User";
    document.getElementById("startScreen").style.display = "none";
    document.getElementById("quiz").style.display = "block";
    document.getElementById("greeting").innerText = `Hello, ${userName}! Good Luck!`;
    loadQuestion();
    startTimer();
}

function loadQuestion() {
    document.getElementById("question").innerText = quizData[current].question;
    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    quizData[current].options.forEach(option => {
        const btn = document.createElement("button");
        btn.innerText = option;
        btn.onclick = () => selectAnswer(option);
        optionsDiv.appendChild(btn);
    });

    document.getElementById("nextBtn").disabled = true;
    timeLeft = 30;
    document.getElementById("timeLeft").innerText = timeLeft;
}

function selectAnswer(option) {
    if(option === quizData[current].answer) score++;
    document.getElementById("nextBtn").disabled = false;
    Array.from(document.getElementById("options").children).forEach(btn => btn.disabled = true);
}

function nextQuestion() {
    current++;
    if(current < quizData.length) loadQuestion();
    else showResult();
}

function startTimer() {
    timer = setInterval(() => {
        timeLeft--;
        document.getElementById("timeLeft").innerText = timeLeft;
        if(timeLeft <= 0) {
            clearInterval(timer);
            nextQuestion();
        }
    }, 1000);
}

function showResult() {
    clearInterval(timer);
    document.getElementById("quiz").style.display = "none";
    document.getElementById("result").style.display = "block";
    document.getElementById("userScoreName").innerText = userName;
    document.getElementById("score").innerText = score;
    document.getElementById("total").innerText = quizData.length;

    // High Score
    const highScore = localStorage.getItem("highScore") || 0;
    if(score > highScore) {
        localStorage.setItem("highScore", score);
        document.getElementById("highScore").innerText = `New High Score! 🎉`;
    } else {
        document.getElementById("highScore").innerText = `High Score: ${highScore}`;
    }
}

function restartQuiz() {
    current = 0; score = 0;
    document.getElementById("result").style.display = "none";
    document.getElementById("quiz").style.display = "block";
    loadQuestion();
    startTimer();
}

const questions = [
{
    question: "Which language is used for web development?",
    options: ["Python", "JavaScript", "C++", "Java"],
    answer: "JavaScript"
},
{
    question: "What does HTML stand for?",
    options: [
        "Hyper Text Markup Language",
        "Home Tool Markup Language",
        "Hyperlinks and Text Markup Language",
        "Hyper Transfer Markup Language"
    ],
    answer: "Hyper Text Markup Language"
},
{
    question: "Which company developed React?",
    options: ["Google", "Microsoft", "Facebook", "Amazon"],
    answer: "Facebook"
},
{
    question: "Which CSS property changes text color?",
    options: ["font-color", "text-color", "color", "background"],
    answer: "color"
},
{
    question: "What does API stand for?",
    options: [
        "Application Programming Interface",
        "Advanced Program Integration",
        "Application Process Interface",
        "Automated Programming Internet"
    ],
    answer: "Application Programming Interface"
}
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");

function loadQuestion(){

    const q = questions[currentQuestion];

    questionEl.textContent = q.question;

    optionsEl.innerHTML = "";

    q.options.forEach(option => {

        const button =
            document.createElement("button");

        button.classList.add("option");

        button.textContent = option;

        button.addEventListener(
            "click",
            () => selectAnswer(button, option)
        );

        optionsEl.appendChild(button);
    });
}

function selectAnswer(button, selected){

    const correctAnswer =
        questions[currentQuestion].answer;

    const buttons =
        document.querySelectorAll(".option");

    buttons.forEach(btn => {

        btn.disabled = true;

        if(btn.textContent === correctAnswer){
            btn.classList.add("correct");
        }
    });

    if(selected === correctAnswer){

        score++;

    }else{

        button.classList.add("wrong");
    }
}

nextBtn.addEventListener("click", () => {

    currentQuestion++;

    if(currentQuestion < questions.length){

        loadQuestion();

    }else{

        showResult();
    }
});

function showResult(){

    document.getElementById("quiz")
        .classList.add("hidden");

    document.getElementById("result")
        .classList.remove("hidden");

    document.getElementById("score")
        .textContent =
        `${score} / ${questions.length}`;
}

function restartQuiz(){

    currentQuestion = 0;
    score = 0;

    document.getElementById("quiz")
        .classList.remove("hidden");

    document.getElementById("result")
        .classList.add("hidden");

    loadQuestion();
}

loadQuestion();
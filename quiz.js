const questions = [
    {
        question:"How many countries are there in the continent Africa?",
        answers: [
            { Text: "3000 countries", correct: false},
            {Text: "Africa is a country, not a continent", correct: false},
            {Text: "54 countries", correct: true},
            {Text: "120 countries", correct: false},     
        ]
    },
    {
        question:"What is the biggest animal in the world?",
        answers: [
            { Text: "Shark", correct: false},
            {Text: "Elephant", correct: true},
            {Text: "Giraffe", correct: false},
            {Text: "Chicken", correct: false},     
        ]
    },
    {
        question:"What is the highest speed allowed to drive in traffic?",
        answers: [
            { Text: "100 km/h", correct: false},
            {Text: "220 km/h", correct: false},
            {Text: "80 km/h", correct: false},
            {Text: "120 km/h", correct: true},     
        ]
    },
    {
        question:"What is the easiest way to succeed in life?",
        answers: [
            { Text: "Travel alone on vacation when you can", correct: false},
            {Text: "Eat a lot and save the rest", correct: false},
            {Text: "Focus on your goals until they are met", correct: true},
            {Text: "Seek advice from everyone", correct: false},     
        ]
    },
    {
        question:"Why do we sleep?",
        answers: [
            { Text: "To recover from the tiredness and be energetic and alert after resting", correct: true},
            {Text: "To relax", correct: false},
            {Text: "For motivation the next day", correct: false},
            {Text: "For pleasure", correct: false},     
        ]
    },
    {
        question:"Whats the oldest a human can get alive?",
        answers: [
            { Text: "200 years old", correct: false},
            {Text: "23 years old", correct: false},
            {Text: "600 years", correct: false},
            {Text: "120 years old", correct: true},     
        ]
    }
    
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answwer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz(){
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

    function showQuestion(){
        resetState();
        let currentQuestion = questions[currentQuestionIndex];
        let questionNo = currentQuestionIndex + 1;
        questionElement.innerHTML = questionNo + ". " + currentQuestion.
        question;

        currentQuestion.answers.forEach(answer => {
            const button = document.createElement("button");
            button.innerHTML = answer.Text;
            button.classList.add("btn");
            answerButtons.appendChild(button);
            if(answer.correct){
                button.dataset.correct = answer.correct;
            }
            button.addEventListener("click", selectAnswer);
        });
    }

    function resetState(){
        nextButton.style.display = "none";
        while(answerButtons.firstChild){
            answerButtons.removeChild(answerButtons.firstChild);
        }
    }


    function selectAnswer(e){
        const selectedBtn = e.target;
        const isCorrect = selectedBtn.dataset.correct === "true";
        if(isCorrect){
            selectedBtn.classList.add("correct");
            score++;
        }else{
            selectedBtn.classList.add("incorrect");
        }

        Array.from(answerButtons.children).forEach(button => {
            if(button.dataset.correct === "true"){
                button.classList.add("correct");
            }
            button.disabled = true;
        });
        nextButton.style.display = "block";


    }

    function showScore(){
        resetState();
        questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`;
        nextButton.innerHTML ="Play Again";
        nextButton.style.display = "block";
    }


    function handleNextButton(){
        currentQuestionIndex++;
        if(currentQuestionIndex < questions.length){
            showQuestion();
        }else{
            showScore();
        }
    }

    nextButton.addEventListener("click", ()=>{
        if(currentQuestionIndex < questions.length){
            handleNextButton();
        }else{
            startQuiz();
        }
    });

    startQuiz();
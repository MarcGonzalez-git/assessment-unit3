// Idioms array
const idioms = [
    {
        idiom: "Break the ice",
        context: "I told a joke to break the ice at the meeting.",
        options: [
            "To make people feel more comfortable",
            "To end a conversation",
            "To become angry"
        ],
        correctAnswer: 0,
        example: "She told a funny story to break the ice."
    },

    {
        idiom: "A piece of cake",
        context: "The exam was a piece of cake for Tom.",
        options: [
            "Something very expensive",
            "Something very easy",
            "Something very difficult"
        ],
        correctAnswer: 1,
        example: "The homework was a piece of cake."
    },

    {
        idiom: "Under the weather",
        context: "John didn't go to work because he was feeling under the weather.",
        options: [
            "Feeling ill",
            "Feeling excited",
            "Feeling nervous"
        ],
        correctAnswer: 0,
        example: "I'm feeling under the weather today."
    },

    {
        idiom: "Once in a blue moon",
        context: "We only visit that restaurant once in a blue moon.",
        options: [
            "Very frequently",
            "Very rarely",
            "Every weekend"
        ],
        correctAnswer: 1,
        example: "He plays videogames once in a blue moon."
    },

    {
        idiom: "Spill the beans",
        context: "I accidentally spilled the beans about the surprise party.",
        options: [
            "To cook something",
            "To make a mess",
            "To reveal a secret"
        ],
        correctAnswer: 2,
        example: "Don't spill the beans about my present!"
    },

    {
        idiom: "Hit the books",
        context: "I have an important exam tomorrow, so I need to hit the books.",
        options: [
            "To start studying",
            "To buy new books",
            "To stop reading"
        ],
        correctAnswer: 0,
        example: "It's time to hit the books for the exam."
    },

    {
        idiom: "Cost an arm and a leg",
        context: "The new iPhone costs an arm and a leg.",
        options: [
            "To be very cheap",
            "To be very expensive",
            "To be free"
        ],
        correctAnswer: 1,
        example: "My computer costs an arm and a leg."
    },

    {
        idiom: "When pigs fly",
        context: "My sister said she would clean my room when pigs fly.",
        options: [
            "Something that happens every day",
            "Something that happens soon",
            "Something that will never happen"
        ],
        correctAnswer: 2,
        example: "I'll reveal my secret when pigs fly."
    },

    {
        idiom: "Get out of hand",
        context: "The party got out of hand when everyone started shouting.",
        options: [
            "To become difficult to control",
            "To finish early",
            "To become boring"
        ],
        correctAnswer: 0,
        example: "The situation quickly got out of hand."
    },

    {
        idiom: "Keep an eye on",
        context: "Can you keep an eye on my bag while I get a drink?",
        options: [
            "To ignore something",
            "To watch or look after something",
            "To lose something"
        ],
        correctAnswer: 1,
        example: "Please keep an eye on the children."
    },

    {
        idiom: "The ball is in your court",
        context: "I've given you all the information. Now the ball is in your court.",
        options: [
            "It's your turn to make a decision",
            "You have won a game",
            "You need to leave"
        ],
        correctAnswer: 0,
        example: "I've done my part. Now the ball is in your court."
    },

    {
        idiom: "Bite off more than you can chew",
        context: "Mark joined five clubs and took three extra courses. He bit off more than he could chew.",
        options: [
            "To eat too quickly",
            "To take on more than you can handle",
            "To avoid responsibilities"
        ],
        correctAnswer: 1,
        example: "Don't bite off more than you can chew."
    }

];


// Quiz variables
let questions = [];
let currentQuestionIndex = 0;
let score = 0;

// HTML elements
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultsScreen = document.getElementById("results-screen");

const startButton = document.getElementById("start-button");
const nextButton = document.getElementById("next-button");
const restartButton = document.getElementById("restart-button");

const progressElement = document.getElementById("progress");
const scoreElement = document.getElementById("score");
const idiomElement = document.getElementById("idiom");
const contextElement = document.getElementById("context");
const optionsElement = document.getElementById("options");

const feedbackElement = document.getElementById("feedback");
const feedbackMessage = document.getElementById("feedback-message");
const exampleElement = document.getElementById("example");

const finalScoreElement = document.getElementById("final-score");


// Shuffle questions randomly
function shuffleQuestions(array) {
    return [...array].sort(() => Math.random() - 0.5);
}


// Start quiz
function startQuiz() {
    questions = shuffleQuestions(idioms);
    currentQuestionIndex = 0;
    score = 0;

    startScreen.hidden = true;
    resultsScreen.hidden = true;
    quizScreen.hidden = false;

    showQuestion();
}


// Show current question
function showQuestion() {
    const question = questions[currentQuestionIndex];

    progressElement.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;

    scoreElement.textContent = `Score: ${score}`;

    idiomElement.textContent = question.idiom;
    contextElement.textContent = question.context;

    optionsElement.innerHTML = "";
    feedbackElement.hidden = true;

    question.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.textContent = option;

        button.addEventListener("click", () => {
            checkAnswer(index);
        });

        optionsElement.appendChild(button);
    });
}


// Check selected answer
function checkAnswer(selectedAnswer) {
    const question = questions[currentQuestionIndex];
    const buttons = optionsElement.querySelectorAll("button");

    const isCorrect = selectedAnswer === question.correctAnswer;

    if (isCorrect) {
        score++;
        feedbackMessage.textContent = "Correct!";
    } else {
        feedbackMessage.textContent = `Incorrect. The correct answer is: ${question.options[question.correctAnswer]}`;
    }

    buttons.forEach(button => {
        button.disabled = true;
    });

    scoreElement.textContent = `Score: ${score}`;

    exampleElement.textContent = `Example: ${question.example}`;

    feedbackElement.hidden = false;

    if (currentQuestionIndex === questions.length - 1) {
        nextButton.textContent = "See Results";
    } else {
        nextButton.textContent = "Next";
    }
}


// Move to next question
function nextQuestion() {
    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showResults();
    }
}


// Show final results
function showResults() {
    quizScreen.hidden = true;
    resultsScreen.hidden = false;

    const percentage = Math.round((score / questions.length) * 100);

    finalScoreElement.textContent = `Your score: ${score} / ${questions.length} (${percentage}%)`;
}


// Button events
startButton.addEventListener("click", startQuiz);
nextButton.addEventListener("click", nextQuestion);
restartButton.addEventListener("click", startQuiz);
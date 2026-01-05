// Quiz Application JavaScript

// Sample quiz questions data
const quizData = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Tech Modern Language", 
            "Home Tool Markup Language",
            "Hyperlink and Text Markup Language"
        ],
        correct: 0
    },
    {
        question: "Which CSS property is used to change the text color?",
        options: [
            "font-color",
            "text-color",
            "color",
            "background-color"
        ],
        correct: 2
    },
    {
        question: "What is the correct way to declare a JavaScript variable?",
        options: [
            "variable myVar;",
            "var myVar;",
            "v myVar;",
            "declare myVar;"
        ],
        correct: 1
    },
    {
        question: "Which HTML tag is used to create a hyperlink?",
        options: [
            "<link>",
            "<href>",
            "<a>",
            "<url>"
        ],
        correct: 2
    },
    {
        question: "What does CSS stand for?",
        options: [
            "Computer Style Sheets",
            "Creative Style Sheets",
            "Cascading Style Sheets",
            "Colorful Style Sheets"
        ],
        correct: 2
    }
];

// Quiz state variables
let currentQuestionIndex = 0;
let score = 0;
let selectedAnswer = null;
let timer = null;
let timeLeft = 10;

// DOM elements
const homePage = document.getElementById('home-page');
const quizPage = document.getElementById('quiz-page');
const resultPage = document.getElementById('result-page');
const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const questionText = document.getElementById('question-text');
const optionBtns = document.querySelectorAll('.option-btn');
const currentQuestionSpan = document.getElementById('current-question');
const totalQuestionsSpan = document.getElementById('total-questions');
const timerSpan = document.getElementById('timer');
const scorePercentage = document.getElementById('score-percentage');
const totalScore = document.getElementById('total-score');
const correctAnswers = document.getElementById('correct-answers');
const wrongAnswers = document.getElementById('wrong-answers');

// Initialize the quiz application
function initializeQuiz() {
    // Set total questions count
    totalQuestionsSpan.textContent = quizData.length;
    
    // Add event listeners
    startBtn.addEventListener('click', startQuiz);
    nextBtn.addEventListener('click', nextQuestion);
    restartBtn.addEventListener('click', restartQuiz);
    
    // Add click listeners to option buttons
    optionBtns.forEach((btn, index) => {
        btn.addEventListener('click', () => selectAnswer(index));
    });
}

// Start the quiz
function startQuiz() {
    // Reset quiz state
    currentQuestionIndex = 0;
    score = 0;
    selectedAnswer = null;
    
    // Show quiz page
    showPage('quiz');
    
    // Load first question
    loadQuestion();
}

// Show specific page
function showPage(page) {
    // Hide all pages
    homePage.classList.remove('active');
    quizPage.classList.remove('active');
    resultPage.classList.remove('active');
    
    // Show selected page
    switch(page) {
        case 'home':
            homePage.classList.add('active');
            break;
        case 'quiz':
            quizPage.classList.add('active');
            break;
        case 'result':
            resultPage.classList.add('active');
            break;
    }
}

// Load current question
function loadQuestion() {
    const currentQuestion = quizData[currentQuestionIndex];
    
    // Update question counter
    currentQuestionSpan.textContent = currentQuestionIndex + 1;
    
    // Set question text
    questionText.textContent = currentQuestion.question;
    
    // Set option texts
    optionBtns.forEach((btn, index) => {
        const optionText = btn.querySelector('.option-text');
        optionText.textContent = currentQuestion.options[index];
        
        // Reset button styles
        btn.classList.remove('selected', 'correct', 'wrong');
        btn.disabled = false;
    });
    
    // Reset selected answer and next button
    selectedAnswer = null;
    nextBtn.disabled = true;
    
    // Start timer
    startTimer();
}

// Start question timer
function startTimer() {
    timeLeft = 10;
    timerSpan.textContent = timeLeft;
    
    timer = setInterval(() => {
        timeLeft--;
        timerSpan.textContent = timeLeft;
        
        // Change timer color when time is running out
        if (timeLeft <= 3) {
            timerSpan.parentElement.style.borderColor = '#e74c3c';
            timerSpan.parentElement.style.color = '#e74c3c';
        }
        
        // Auto-submit when time runs out
        if (timeLeft <= 0) {
            clearInterval(timer);
            autoSubmitAnswer();
        }
    }, 1000);
}

// Stop timer
function stopTimer() {
    if (timer) {
        clearInterval(timer);
        timer = null;
    }
    
    // Reset timer color
    timerSpan.parentElement.style.borderColor = '#e74c3c';
    timerSpan.parentElement.style.color = '#e74c3c';
}

// Handle answer selection
function selectAnswer(answerIndex) {
    // Prevent selection if time is up or already answered
    if (timeLeft <= 0 || selectedAnswer !== null) return;
    
    selectedAnswer = answerIndex;
    
    // Remove previous selections
    optionBtns.forEach(btn => btn.classList.remove('selected'));
    
    // Mark selected option
    optionBtns[answerIndex].classList.add('selected');
    
    // Enable next button
    nextBtn.disabled = false;
}

// Auto-submit answer when time runs out
function autoSubmitAnswer() {
    // If no answer selected, mark as wrong
    if (selectedAnswer === null) {
        selectedAnswer = -1; // Invalid answer
    }
    
    // Show correct answer and disable options
    showAnswerResult();
    
    // Auto-proceed to next question after 2 seconds
    setTimeout(() => {
        nextQuestion();
    }, 2000);
}

// Show answer result (correct/wrong)
function showAnswerResult() {
    const currentQuestion = quizData[currentQuestionIndex];
    const correctAnswerIndex = currentQuestion.correct;
    
    // Stop timer
    stopTimer();
    
    // Disable all option buttons
    optionBtns.forEach(btn => btn.disabled = true);
    
    // Show correct answer
    optionBtns[correctAnswerIndex].classList.add('correct');
    
    // Show wrong answer if selected incorrectly
    if (selectedAnswer !== correctAnswerIndex && selectedAnswer !== -1) {
        optionBtns[selectedAnswer].classList.add('wrong');
    }
    
    // Update score if correct
    if (selectedAnswer === correctAnswerIndex) {
        score++;
    }
    
    // Enable next button
    nextBtn.disabled = false;
}

// Move to next question
function nextQuestion() {
    // Show answer result if not already shown
    if (timer !== null) {
        showAnswerResult();
        return;
    }
    
    currentQuestionIndex++;
    
    // Check if quiz is complete
    if (currentQuestionIndex >= quizData.length) {
        showResults();
    } else {
        loadQuestion();
    }
}

// Show quiz results
function showResults() {
    // Calculate results
    const totalQuestions = quizData.length;
    const correctCount = score;
    const wrongCount = totalQuestions - correctCount;
    const percentage = Math.round((correctCount / totalQuestions) * 100);
    
    // Update result display
    scorePercentage.textContent = `${percentage}%`;
    totalScore.textContent = `${correctCount}/${totalQuestions}`;
    correctAnswers.textContent = correctCount;
    wrongAnswers.textContent = wrongCount;
    
    // Update score circle color based on performance
    const scoreCircle = document.querySelector('.score-circle');
    if (percentage >= 80) {
        scoreCircle.style.background = 'linear-gradient(135deg, #4CAF50, #45a049)';
    } else if (percentage >= 60) {
        scoreCircle.style.background = 'linear-gradient(135deg, #FF9800, #F57C00)';
    } else {
        scoreCircle.style.background = 'linear-gradient(135deg, #f44336, #d32f2f)';
    }
    
    // Show result page
    showPage('result');
}

// Restart quiz
function restartQuiz() {
    // Reset all variables
    currentQuestionIndex = 0;
    score = 0;
    selectedAnswer = null;
    
    // Stop any running timer
    stopTimer();
    
    // Show home page
    showPage('home');
}

// Initialize the quiz when page loads
document.addEventListener('DOMContentLoaded', initializeQuiz);
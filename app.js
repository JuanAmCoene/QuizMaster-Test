// Game State
let currentCategory = 'general';
let currentDifficulty = 'easy';
let questions = [];
let currentQuestionIndex = 0;
let score = 0;
let timer;
let timeLeft = 30;
let totalTime = 0;
let startTime;

// DOM Elements
const startScreen = document.getElementById('startScreen');
const quizScreen = document.getElementById('quizScreen');
const resultsScreen = document.getElementById('resultsScreen');
const startBtn = document.getElementById('startBtn');
const categoryBtns = document.querySelectorAll('.category-btn');
const difficultyBtns = document.querySelectorAll('.difficulty-btn');
const questionNumber = document.getElementById('questionNumber');
const scoreDisplay = document.getElementById('score');
const progressFill = document.getElementById('progressFill');
const timerDisplay = document.getElementById('timer');
const categoryBadge = document.getElementById('categoryBadge');
const questionElement = document.getElementById('question');
const answersElement = document.getElementById('answers');
const nextBtn = document.getElementById('nextBtn');
const playAgainBtn = document.getElementById('playAgainBtn');
const changeCategoryBtn = document.getElementById('changeCategory');

// Event Listeners
categoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        categoryBtns.forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        currentCategory = btn.dataset.category;
    });
});

difficultyBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        difficultyBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentDifficulty = btn.dataset.difficulty;
    });
});

startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', nextQuestion);
playAgainBtn.addEventListener('click', () => {
    resetQuiz();
    startQuiz();
});
changeCategoryBtn.addEventListener('click', resetQuiz);

// Initialize - select first category
categoryBtns[0].classList.add('selected');

// Start Quiz
function startQuiz() {
    // Filter questions by category and difficulty
    questions = quizData[currentCategory]
        .filter(q => q.difficulty === currentDifficulty)
        .sort(() => Math.random() - 0.5)
        .slice(0, 10); // Get 10 random questions
    
    if (questions.length < 10) {
        // If not enough questions for selected difficulty, add from other difficulties
        const allQuestions = quizData[currentCategory]
            .sort(() => Math.random() - 0.5);
        while (questions.length < 10 && allQuestions.length > 0) {
            const q = allQuestions.pop();
            if (!questions.includes(q)) {
                questions.push(q);
            }
        }
    }
    
    currentQuestionIndex = 0;
    score = 0;
    totalTime = 0;
    startTime = Date.now();
    
    showScreen(quizScreen);
    displayQuestion();
    startTimer();
}

// Display Question
function displayQuestion() {
    const question = questions[currentQuestionIndex];
    
    // Update header
    questionNumber.textContent = `Question ${currentQuestionIndex + 1}/${questions.length}`;
    scoreDisplay.textContent = `Score: ${score}`;
    
    // Update progress bar
    const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
    progressFill.style.width = `${progress}%`;
    
    // Display category badge
    categoryBadge.textContent = getCategoryName(currentCategory);
    
    // Display question
    questionElement.textContent = question.question;
    
    // Display answers
    answersElement.innerHTML = '';
    question.answers.forEach((answer, index) => {
        const button = document.createElement('button');
        button.classList.add('answer-btn');
        button.textContent = answer;
        button.addEventListener('click', () => selectAnswer(index));
        answersElement.appendChild(button);
    });
    
    // Reset timer
    timeLeft = 30;
    timerDisplay.textContent = timeLeft;
    timerDisplay.classList.remove('warning');
    nextBtn.style.display = 'none';
}

// Start Timer
function startTimer() {
    clearInterval(timer);
    timer = setInterval(() => {
        timeLeft--;
        timerDisplay.textContent = timeLeft;
        
        if (timeLeft <= 10) {
            timerDisplay.classList.add('warning');
        }
        
        if (timeLeft <= 0) {
            clearInterval(timer);
            selectAnswer(-1); // Time's up, no answer selected
        }
    }, 1000);
}

// Select Answer
function selectAnswer(selectedIndex) {
    clearInterval(timer);
    
    const question = questions[currentQuestionIndex];
    const answerButtons = document.querySelectorAll('.answer-btn');
    
    // Disable all buttons
    answerButtons.forEach(btn => btn.disabled = true);
    
    // Show correct and wrong answers
    answerButtons.forEach((btn, index) => {
        if (index === question.correct) {
            btn.classList.add('correct');
        }
        if (index === selectedIndex && index !== question.correct) {
            btn.classList.add('wrong');
        }
    });
    
    // Update score if correct
    if (selectedIndex === question.correct) {
        score++;
        scoreDisplay.textContent = `Score: ${score}`;
    }
    
    // Show next button after a delay
    setTimeout(() => {
        nextBtn.style.display = 'block';
    }, 500);
}

// Next Question
function nextQuestion() {
    currentQuestionIndex++;
    
    if (currentQuestionIndex < questions.length) {
        displayQuestion();
        startTimer();
    } else {
        showResults();
    }
}

// Show Results
function showResults() {
    clearInterval(timer);
    totalTime = Math.floor((Date.now() - startTime) / 1000);
    
    const percentage = Math.round((score / questions.length) * 100);
    const correctAnswers = score;
    const wrongAnswers = questions.length - score;
    
    // Update results display
    document.getElementById('finalScore').textContent = score;
    document.querySelector('.score-label').textContent = `/ ${questions.length}`;
    document.getElementById('percentage').textContent = `${percentage}%`;
    document.getElementById('correctAnswers').textContent = correctAnswers;
    document.getElementById('wrongAnswers').textContent = wrongAnswers;
    document.getElementById('timeTaken').textContent = `${totalTime}s`;
    
    // Set emoji and message based on performance
    const resultEmoji = document.getElementById('resultEmoji');
    const resultTitle = document.getElementById('resultTitle');
    const performanceMessage = document.getElementById('performanceMessage');
    
    if (percentage >= 90) {
        resultEmoji.textContent = '🏆';
        resultTitle.textContent = 'Outstanding!';
        performanceMessage.textContent = 'Perfect! You\'re a true expert in this category!';
    } else if (percentage >= 70) {
        resultEmoji.textContent = '🎉';
        resultTitle.textContent = 'Great Job!';
        performanceMessage.textContent = 'Excellent work! You really know your stuff!';
    } else if (percentage >= 50) {
        resultEmoji.textContent = '👍';
        resultTitle.textContent = 'Good Effort!';
        performanceMessage.textContent = 'Not bad! Keep practicing to improve your score!';
    } else {
        resultEmoji.textContent = '📚';
        resultTitle.textContent = 'Keep Learning!';
        performanceMessage.textContent = 'Don\'t give up! Try again to improve your knowledge!';
    }
    
    showScreen(resultsScreen);
}

// Reset Quiz
function resetQuiz() {
    clearInterval(timer);
    currentQuestionIndex = 0;
    score = 0;
    timeLeft = 30;
    totalTime = 0;
    showScreen(startScreen);
}

// Show Screen
function showScreen(screen) {
    startScreen.classList.remove('active');
    quizScreen.classList.remove('active');
    resultsScreen.classList.remove('active');
    screen.classList.add('active');
}

// Get Category Name
function getCategoryName(category) {
    const names = {
        general: '🌍 General Knowledge',
        science: '🔬 Science & Nature',
        tech: '💻 Technology',
        history: '📚 History'
    };
    return names[category] || category;
}

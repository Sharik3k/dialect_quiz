let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let questionsPerGame = 15;

const gameScreen = document.getElementById('game-screen');
const resultScreen = document.getElementById('result-screen');
const questionText = document.getElementById('question-text');
const answersGrid = document.getElementById('answers-grid');
const scoreDisplay = document.getElementById('score');
const counterDisplay = document.getElementById('question-counter');

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function startGame() {
    const urlParams = new URLSearchParams(window.location.search);
    const difficulty = urlParams.get('difficulty') || 'medium';
    const numQuestions = urlParams.get('numQuestions') || '15';

    score = 0;
    currentQuestionIndex = 0;

    let filteredQuestions = dialectData;
    if (difficulty === 'easy') {
        filteredQuestions = dialectData.filter(q => q.difficulty === 'easy');
    } else if (difficulty === 'medium') {
        filteredQuestions = dialectData.filter(q => q.difficulty === 'easy' || q.difficulty === 'medium');
    }

    questionsPerGame = numQuestions === 'all' ? filteredQuestions.length : parseInt(numQuestions, 10);

    const shuffledData = shuffleArray(filteredQuestions);
    currentQuestions = shuffledData.slice(0, questionsPerGame);

    updateScore();
    loadQuestion();
}

function loadQuestion() {
    if (currentQuestionIndex >= currentQuestions.length) {
        endGame();
        return;
    }
    const data = currentQuestions[currentQuestionIndex];
    counterDisplay.innerText = `${currentQuestionIndex + 1}/${questionsPerGame}`;
    questionText.innerText = `Що означає \"${data.word}\"?`;
    answersGrid.innerHTML = '';
    const shuffledOptions = shuffleArray([...data.options]);
    shuffledOptions.forEach(option => {
        const btn = document.createElement('button');
        btn.innerText = option;
        btn.onclick = () => checkAnswer(btn, option, data.correct);
        answersGrid.appendChild(btn);
    });
}

function checkAnswer(btn, selected, correct) {
    const allButtons = answersGrid.querySelectorAll('button');
    allButtons.forEach(b => b.disabled = true);

    if (selected === correct) {
        btn.classList.add('correct');
        score++;
        updateScore();
    } else {
        btn.classList.add('wrong');
        allButtons.forEach(b => {
            if (b.innerText === correct) {
                b.classList.add('correct');
            }
        });
    }

    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < questionsPerGame) {
            loadQuestion();
        } else {
            endGame();
        }
    }, 1500);
}

function updateScore() {
    scoreDisplay.innerText = `${score}`;
}

function endGame() {
    gameScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    const finalScoreEl = document.getElementById('final-score');
    const msgEl = document.getElementById('result-message');
    finalScoreEl.innerText = `${score}`;
    document.getElementById('question-counter').innerText = `${questionsPerGame}`;

    const percentage = score / questionsPerGame;
    if (percentage === 1) {
        msgEl.innerText = "Йой! Та ти справжній мольфар! Знаєш усе! 🏔️🥇";
    } else if (percentage >= 0.7) {
        msgEl.innerText = "Дуже файно! Ти явно свій чоловік. 😎";
    } else if (percentage >= 0.4) {
        msgEl.innerText = "Непогано, але треба ще трохи поїсти баношу. 😉";
    } else {
        msgEl.innerText = "Ой леле... Тобі треба терміново в Карпати на канікули! 🌲";
    }
}

// Start the game as soon as the page loads
const backToMenuBtn = document.getElementById('back-to-menu-btn');

backToMenuBtn.addEventListener('click', () => {
    const confirmation = confirm('Ви впевнені, що хочете вийти? Ваш прогрес не буде збережено.');
    if (confirmation) {
        window.location.href = 'index.html';
    }
});

document.addEventListener('DOMContentLoaded', startGame);

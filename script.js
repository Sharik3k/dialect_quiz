const difficultySelect = document.getElementById('difficulty');
const numQuestionsSelect = document.getElementById('num-questions');
const startBtn = document.getElementById('start-btn');

startBtn.addEventListener('click', () => {
    const difficulty = difficultySelect.value;
    const numQuestions = numQuestionsSelect.value;
    
    window.location.href = `game.html?difficulty=${difficulty}&numQuestions=${numQuestions}`;
});
const state = {
    view: {
        squares: document.querySelectorAll('.square'),
        enemy: document.querySelector('.enemy'),
        timeLeft: document.querySelector('#time-left'),
        score: document.querySelector('#score'),
    },
    values: {
        timerId: null,
        countdownTimerId: setInterval(countdown, 1000),
        currentTime: 60,
        gameVelocity: 1000,
        timeLeft: 0,
        score: 0,
        currentEnemyPosition: null,
    },
}

function countdown(){
    state.values.currentTime--;
    state.view.timeLeft.textContent = state.values.currentTime;
    if(state.values.currentTime === 0){
        clearInterval(state.values.countdownTimerId);
        clearInterval(state.values.timerId);
        alert('Game Over! Your final score is ' + state.values.score);
    }
}

function playSound(){
    let audio = new Audio('../src/audios/hit.ma4');
    audio.play();
}

function randomSquare(){
    state.view.squares.forEach((square) => {
        square.classList.remove('enemy');
    });

    let randomNumber = Math.floor(Math.random() * state.view.squares.length);
    let randomSquare = state.view.squares[randomNumber];
    randomSquare.classList.add('enemy');
    state.values.currentEnemyPosition = randomSquare.id;
}

function moveEnemy(){
    state.values.timerId = setInterval(randomSquare, state.values.gameVelocity);
}

function addListenerHitBox(){
    state.view.squares.forEach((square) => {
        square.addEventListener('mousedown', () => {
            if(square.id === state.values.currentEnemyPosition){
                state.values.score++;
                state.view.score.textContent = state.values.score;
                state.values.currentEnemyPosition = null;
                playSound();
                square.classList.remove('enemy');
            }
        });
    });
}

function initialize() {
    moveEnemy();
    addListenerHitBox();
}

initialize();
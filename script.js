let options = ['rock', 'paper', 'sciessors'];
let score = {
    win: 0,
    loss: 0,
    tie: 0
}
let images = ['rock.png', 'paper.png', 'sciessors.png'];
const img = document.getElementsByTagName('img');
const resultDiv = document.getElementById('resultCard');
const winP = document.getElementById('win');
const loseP = document.getElementById('lose');
const tieP = document.getElementById('tie');
const imageDiv = document.querySelector('.imgDiv');

function pickComputerMove() {
    let computerMove = '';

    const randomNumber = Math.floor(Math.random() * 3);

    if (randomNumber == 0) {
        computerMove = options[randomNumber];
    } else if (randomNumber == 1) {
        computerMove = options[randomNumber];
    } else if (randomNumber == 2) {
        computerMove = options[randomNumber];
    }

    return computerMove;

}



function playGame(playerMove) {

    const computerMove = pickComputerMove();
    let result = '';

    if (playerMove === 'sciessors') {
        if (computerMove === 'rock') {
            result = 'You lose.';
            score.loss++;
        } else if (computerMove === 'paper') {
            result = 'You win.';
            score.win++;
        } else if (computerMove === 'sciessors') {
            result = 'Tie.';
            score.tie++;
        }

    } else if (playerMove === 'paper') {

        if (computerMove === 'rock') {
            result = 'You win.';
            score.win++;
        } else if (computerMove === 'paper') {
            result = 'Tie.';
            score.tie++;
        } else if (computerMove === 'sciessors') {
            result = 'You lose.';
            score.loss++;
        }

    } else if (playerMove === 'rock') {

        if (computerMove === 'rock') {
            result = 'Tie.';
            score.tie++;
        } else if (computerMove === 'paper') {
            result = 'You lose.';
            score.loss++;
        } else if (computerMove === 'sciessors') {
            result = 'You win.';
            score.win++;
        }

    }

    resultDiv.innerText = '';
    const imgDiv = document.createElement('div');
    imgDiv.classList = 'imgDiv';
    const vpara = document.createElement('p');
    vpara.innerText = 'VS';
    const img1 = document.createElement('img');
    img1.src = `${playerMove}.png`;
    const img2 = document.createElement('img');
    img2.src = `${computerMove}.png`;
    const para = document.createElement('p');
    para.classList = 'para';


    if (result === 'You win.') {
        para.classList = 'green';
    } else if (result === 'You lose.') {
        para.classList = 'red';
    }


    para.innerText = `You Choose ${playerMove} And Computer Choose ${computerMove} so ${result}`;
    imgDiv.append(img1, vpara, img2);
    resultDiv.append(imgDiv, para);

    winP.innerText = `Win : ${score.win}`;
    loseP.innerText = `Lose : ${score.loss}`;
    tieP.innerText = `Tie : ${score.tie}`;

    // alert(`You Choose ${playerMove} And Computer Choose ${computerMove} so ${result}
    //        Win : ${score.win}  , Loss : ${score.loss} And Tie : ${score.tie}
    //     `);

}


function reset() {
    score.win = 0;
    score.loss = 0;
    score.tie = 0;
    winP.innerText = `Win : ${score.win}`;
    loseP.innerText = `Lose : ${score.loss}`;
    tieP.innerText = `Tie : ${score.tie}`;
    resultDiv.innerText = '';
}
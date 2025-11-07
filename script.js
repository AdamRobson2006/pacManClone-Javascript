// This function will be called whenever the player movement changes

function resetPlayerMovement() {
    upPressed = false;
    downPressed = false;
    leftPressed = false;
    rightPressed = false;
};

// This function will be called per slot in the maze that can be randomised

function fillMazeSlot() {

    // There is a 50% chance that either a wall or point is generated

    rand = Math.random()
    if (rand < 0.5) {x = 1} 
    else {x = 0};
    return x;
    
}

//Player = 2, Wall = 1, Enemy = 3, Point = 0, Power Up = 4
// This function creates the arrays for the maze

function createMaze() {

    // The areas calling the fillMazeSlot() function can be random while always being
    // accessible. This function only does the array.

    const row1 =  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
    let row2 =    [0, 0, 0, 0, fillMazeSlot(), fillMazeSlot(), 0, 0, 0, 0]
    let row3 =    [0, 0, fillMazeSlot(), fillMazeSlot(), 0, 0, fillMazeSlot(), fillMazeSlot(), 0, 0]
    let row4 =    [0, 0, fillMazeSlot(), fillMazeSlot(), 0, 0, fillMazeSlot(), fillMazeSlot(), 0, 0]
    let row5 =    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
    let row6 =    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
    let row7 =    [0, 0, fillMazeSlot(), fillMazeSlot(), 0, 0, fillMazeSlot(), fillMazeSlot(), 0, 0]
    let row8 =    [0, 0, fillMazeSlot(), fillMazeSlot(), 0, 0, fillMazeSlot(), fillMazeSlot(), 0, 0]
    let row9 =    [0, 0, 0, 0, fillMazeSlot(), fillMazeSlot(), 0, 0, 0, 0]
    const row10 = [1, 1, 1, 1, 1, 1, 1, 1, 1, 1]

    // This section works on placing the ghosts in the ghost zone.
    // There is currently a logic error where ghosts can override others. 
    // Attempts to move the ghost to the next slot along simply move
    // where the error is happening, as there could be another, which could continue
    // to loop forever. I tried to record known positions in an array but this didn't
    // work for me. The error is known.

    for (let i = 0; i < 3; i++ ) {
    rand = Math.random()
    randX = Math.ceil(Math.random() * 9)
    if (rand < 0.5) {row5[randX] = 3} 
    else {row6[randX] = 3};}

    // This section picks a corner in which to place the player in, adding another
    // level of randomisation. The powerup should always be the furthest point from
    // the player.

    randPlayer = Math.ceil(Math.random() * 4)
    if (randPlayer == 1) {
        
        row2[1] = 2
        row9[8] = 4
    
    }
    else if (randPlayer == 2) {
        
        row2[8] = 2
        row9[1] = 4

    }
    else if (randPlayer == 3) {
        
        row9[1] = 2
        row2[8] = 4

    }
    else if (randPlayer == 4) {
        
        row9[8] = 2
        row2[1] = 4
    
    }

    let maze = [row1, row2, row3, row4, row5, row6, row7, row8, row9, row10,];
    return maze;



}

//Populates the maze in the HTML

// This function will update the array's appearance. It should be called
// after the new array is set.

function updateMaze() {

    for (let y of maze) {

        // Here we place the vertical borders on the maze.
        // This could also be done in the create maze function.
        // This is done on the first level of the for loop. 

        y[0] = 1
        y[y.length - 1] = 1

        for (let x of y) {

            let block = document.createElement('div');
            block.classList.add('block');

            switch (x) {
                case 1:
                    block.classList.add('wall');
                    break;
                case 2:
                    block.id = 'player';
                    let mouth = document.createElement('div');
                    mouth.classList.add('mouth');
                    block.appendChild(mouth);
                    break;
                case 3:
                    block.classList.add('enemy');
                    break;
                case 4:
                    block.classList.add('powerUp')
                    block.style.height = '2vh';
                    block.style.width = '2vh';
                    break;
                default:
                    block.classList.add('point');
                    block.style.height = '1vh';
                    block.style.width = '1vh';
            }

            main.appendChild(block);
        }
    }
}

//Player movement

function keyUp(event) {
    if (event.key === 'ArrowUp') {
        upPressed = false;
    } else if (event.key === 'ArrowDown') {
        downPressed = false;
    } else if (event.key === 'ArrowLeft') {
        leftPressed = false;
    } else if (event.key === 'ArrowRight') {
        rightPressed = false;
    }
}

function keyDown(event) {
    
    // Boolean player states are always reset before they're changed
    // to avoid conflicts.

    resetPlayerMovement()

    if (event.key === 'ArrowUp') {
        upPressed = true;
    } else if (event.key === 'ArrowDown') {
        downPressed = true;
    } else if (event.key === 'ArrowLeft') {
        leftPressed = true;
    } else if (event.key === 'ArrowRight') {
        rightPressed = true;
    }
}

// This function will reset the animation of the player
// so they can be seen as hit again, or be seen as dead

function resetPlayerAnimation() {

    player.className = 'block';

}

setInterval(function() {

    // We run the point check function on a time loop


    
    // This collision method is not perfect, but it works as a start.
    // We create the two edges that will be colliding with the wall, dependent
    // on the player's direction, and move them accordingly if there is not a wall.


    if(downPressed) {
        resetPlayerMovement()
        downPressed = true
        let position = player.getBoundingClientRect();
        let newBottom = position.bottom + 1;

        let bottomLeftEdge = document.elementFromPoint(position.left, newBottom);
        let bottomRightEdge = document.elementFromPoint(position.right, newBottom);

        if (bottomLeftEdge.classList.contains('wall') == false && bottomRightEdge.classList.contains('wall') == false ) {
            playerTop++;
            player.style.top = playerTop + 'px';       
            playerMouth.classList = 'down';
            };
    }

    else if(upPressed) {
        resetPlayerMovement()
        upPressed = true
        let position = player.getBoundingClientRect();
        let newTop = position.top - 1;
        
        let topLeftEdge = document.elementFromPoint(position.left, newTop);
        let topRightEdge = document.elementFromPoint(position.right, newTop);

        if (topLeftEdge.classList.contains('wall') == false && topRightEdge.classList.contains('wall') == false ) {
            playerTop--;
            player.style.top = playerTop + 'px';       
            playerMouth.classList = 'up';
            };
    }

    else if(leftPressed) {
        resetPlayerMovement()
        leftPressed = true
        let position = player.getBoundingClientRect();
        let newLeft = position.left - 1;
        
        let topLeftEdge = document.elementFromPoint(newLeft, position.top);
        let bottomLeftEdge = document.elementFromPoint(newLeft, position.bottom);

        if (topLeftEdge.classList.contains('wall') == false && bottomLeftEdge.classList.contains('wall') == false ) {
            playerLeft--;
            player.style.left = playerLeft + 'px';       
            playerMouth.classList = 'left';
            };
    }
    else if(rightPressed) {
        resetPlayerMovement()
        rightPressed = true
        let position = player.getBoundingClientRect();
        let newRight = position.right + 1;
        
        let topLeftEdge = document.elementFromPoint(newRight, position.top);
        let bottomLeftEdge = document.elementFromPoint(newRight, position.bottom);

        if (topLeftEdge.classList.contains('wall') == false && bottomLeftEdge.classList.contains('wall') == false ) {
            playerLeft++;
            player.style.left = playerLeft + 'px';       
            playerMouth.classList = 'right';
            };
    }
}, 10);

// This function will create a new game

function newGame() {

    document.querySelector('main').innerHTML = ''
    document.querySelector('.leaderboard ol').innerHTML = ''
    document.addEventListener('keydown', keyDown)
    document.addEventListener('keyup', keyUp);

    clearInterval(ghostMover)
    ghostLimiter = ghostLimiter - (ghostLimiter/20)
    ghostMover = setInterval(moveGhost, ghostLimiter)

    let newMaze = createMaze()
    maze = newMaze
    updateMaze()
    getScores()


    player = document.querySelector('#player');
    playerMouth = player.querySelector('.mouth');
    playerTop = 0;
    playerLeft = 0;
    
    return ghostLimiter
    ;}

// This function will run a check for points remaining in the maze

function pointCheck() {
    
    // Here we define the position of the player, and 
    // retrieve the list of points currently present in the maze

    const position = player.getBoundingClientRect();
    const points = document.querySelectorAll('.point');

    // On the condition of there being no points left, we clear
    // the original maze and create a new one in it's place,
    // using the same functions we used to create the first.

    // We also recreate the player values. This is why I had to go back
    // and change the initial declaration of player from const to let,
    // so that when the game continues, it reads from the current player
    // rather than the original, which gets replaced upon each progression

    if (points.length == 0) {

        clearInterval(playerInterval)
        clearInterval(ghostMover)
        clearInterval(lifeChecker)
        clearInterval(pointChecker)
        clearInterval(ghostMoverReset)

        let continueBttn = document.querySelector('#start')
        let continueText = document.querySelector('#start h1')
        let logo = document.querySelector('#start img')
        logo.style.display = 'none'
        continueBttn.style.display = 'block'
        continueText.innerHTML = 'Level Beat. Click here to continue.'
        document.removeEventListener('keydown', keyDown)
        document.removeEventListener('keyup', keyUp);
        resetPlayerMovement()
        continueBttn.addEventListener('click', newGame);

    }


    // For each point found, we check it's position relative to the player.
    // We compare the area, and if it's found that they make contact, then that
    // point is deleted from the maze and added to the score.

    // This collision method could be used in other instances

    for (let i = 0; i < points.length; i++) {

        let pointPosition = points[i].getBoundingClientRect();
        
        if (
            position.right > pointPosition.left &&
            position.left < pointPosition.right &&
            position.bottom > pointPosition.top &&
            position.top < pointPosition.bottom) 
                {points[i].classList.remove('point')
                    let newScore = document.getElementById('scoreValue')
                    newScore.innerHTML = String(Number(newScore.innerHTML) + 1)
                    
                };

    }

    let powerUpList = document.getElementsByClassName('powerUp');

    for (let i of powerUpList) {
        let powerUp = i;
        let powerUpPosition = powerUp.getBoundingClientRect();

        if (
            position.right > powerUpPosition.left &&
            position.left < powerUpPosition.right &&
            position.bottom > powerUpPosition.top &&
            position.top < powerUpPosition.bottom) 
                {
                    randPowerUp = Math.ceil(Math.random() * 2)
                    if (randPowerUp == 1) {slowTime()}
                    else {killGhost()}

                    powerUp.classList.remove('powerUp');
                    
                };
        
    };






};

// This function will allow for us to add lives, which can be used as a power up

function addLife() {

    const li = document.createElement('li');
    const ul = document.querySelector('.lives ul')
    ul.appendChild(li);

}

// This function will add three lives at once

function resetLives() {

    let li1 = document.createElement('li');
    let li2 = document.createElement('li');
    let li3 = document.createElement('li');

    const ul = document.querySelector('.lives ul')

    ul.appendChild(li1);
    ul.appendChild(li2);
    ul.appendChild(li3);


}

// This function will remove lives, which will be used when ghosts come in contact
// with the player

function removeLife() {
    const li = document.querySelector('.lives ul li');
    li.parentNode.removeChild(li);

}

// This function will allow a score to be recorded in local storage, retrieving the
// score currently in the counter, and using the player's username as the key

function setScore(username) {

    score = document.getElementById('scoreValue')
    scoreValue = score.innerHTML
    newListItem = localStorage.setItem(username, scoreValue);
}

// This function is what will add the scores to the HTML list

function addToLB([key,value]) {
    const li = document.createElement('li')
    let ol = document.querySelector('.leaderboard ol')
    ol.append(li)
    const textNode = document.createTextNode(`${key} with score ${value}`)
    li.append(textNode)
    return ol;
}

// This function will get the data from local storage, sort the keys
// so we can have the highest 5, and then add them to the HTML list

function getScores() {

    scoresDB = []

    for(let i = 0; i < localStorage.length; i++) {
        let key = localStorage.key(i);
        let value = parseInt(localStorage.getItem(key));
        scoreRecord = [key,value];
        scoresDB.push(scoreRecord)}

        scoresDB.sort((a, b) => b[1] - a[1]);

        for (i = 0; i < Math.min(5, scoresDB.length); i++) {
            addToLB(scoresDB[i])
        }
}

// This function will check to see if the player still has any lives left,
// and will determine whether or not the game can continue

function lifeCheck() {

    const position = player.getBoundingClientRect();
    const ghosts = document.querySelectorAll('.enemy');
    const lives = document.querySelectorAll('.lives li');

    for (let i = 0; i < ghosts.length; i++) {

        let ghostPosition = ghosts[i].getBoundingClientRect();

        if (
            position.right > ghostPosition.left &&
            position.left < ghostPosition.right &&
            position.bottom > ghostPosition.top &&
            position.top < ghostPosition.bottom) 
            
                {                

                    if (ghosts[i].dataset.direction == 'up')
                    {ghosts[i].dataset.direction = 'down';
                        player.className = 'hit';
                        removeLife();
                    }

                    else if (ghosts[i].dataset.direction == 'down')
                        {ghosts[i].dataset.direction = 'up';
                            player.className = 'hit';
                            removeLife();
                        }

                    else if (ghosts[i].dataset.direction == 'left')
                        {ghosts[i].dataset.direction = 'right';
                            player.className = 'hit';
                            removeLife();
                        }

                    else if (ghosts[i].dataset.direction == 'right')
                        {ghosts[i].dataset.direction = 'left';
                            player.className = 'hit';
                            removeLife();
                        }

                    
    
                };
        };

    if (lives.length == 0) {

        clearInterval(playerInterval)
        clearInterval(ghostMover)
        clearInterval(lifeChecker)
        clearInterval(pointChecker)
        clearInterval(ghostMoverReset)

        player = document.querySelector('#player')
        player.classList = 'dead'
        player = null
        document.removeEventListener('keydown', keyDown)
        document.removeEventListener('keyup', keyUp)
        
        const username = prompt('Enter your username:')

        setScore(username)

        document.removeEventListener('keydown', keyDown)
        document.removeEventListener('keyup', keyUp);
        let restartBttn = document.querySelector('#start')
        let restartText = document.querySelector('#start h1')
        let logo = document.querySelector('#start img')
        logo.style.display = 'none'
        restartBttn.style.display = 'block'
        restartText.innerHTML = 'Game Over. Restart?'  
        document.getElementById('scoreValue').innerHTML = '0'    
        restartBttn.addEventListener('click', newGame)
        restartBttn.addEventListener('click', resetLives)




        // Create a new startDiv with inner text 'Game Over. Restart?'
        // Add Event Listener to the startDiv
        // Run new game function
        
    };



}

// This function uses random numbers again to pick a random direction
// for the enemy character and returns it as a string from the array.

function directGhost() {

    let directions = ['up', 'left', 'down', 'right']
    rand = Math.floor(Math.random() * directions.length)
    return directions[rand];
    
}

// This function will be what is used to move the enemies randomly

function moveGhost() {

    // As we did with the points, we take all the ghosts and add them to a list
    // using querySelectorAll

    const ghosts = document.querySelectorAll('.enemy');

    for (let i of ghosts) {

        // For each ghost, we add a custom attribute to each ghost called direction.
        // This means we can check if each ghost is already moving a certain way. Using
        // four boolean values would repeat a lot of code.

        let direction = i.dataset.direction;



        if (!direction) {
            direction = directGhost();
            i.dataset.direction = direction;
            ;

        }

        // We use parseInt to cast the string to a number.
        // We could also subtract the last two characters and use Number()
        // but this method does that for us. The OR comparison " || " makes sure
        // it is not 0.

        let ghostTop = parseInt(i.style.top) || 0;
        let ghostLeft = parseInt(i.style.left) || 0;

        let enemyPosition = i.getBoundingClientRect();

        if (direction === 'down') {
            let newBottom = enemyPosition.bottom + 1;
            let bottomLeftEdge = document.elementFromPoint(enemyPosition.left, newBottom);
            let bottomRightEdge = document.elementFromPoint(enemyPosition.right, newBottom);

            if (!bottomLeftEdge?.classList.contains('wall') && !bottomRightEdge?.classList.contains('wall')) {
                ghostTop++;
                i.style.top = ghostTop + 'px';
            } else {
                i.dataset.direction = directGhost();

            }
        }

        else if (direction === 'up') {
            let newTop = enemyPosition.top - 1;
            let topLeftEdge = document.elementFromPoint(enemyPosition.left, newTop);
            let topRightEdge = document.elementFromPoint(enemyPosition.right, newTop);

            if (!topLeftEdge?.classList.contains('wall') && !topRightEdge?.classList.contains('wall')) {
                ghostTop--;
                i.style.top = ghostTop + 'px';
            } else {
                i.dataset.direction = directGhost();
            }
        }

        else if (direction === 'left') {
            let newLeft = enemyPosition.left - 1;
            let topLeftEdge = document.elementFromPoint(newLeft, enemyPosition.top);
            let bottomLeftEdge = document.elementFromPoint(newLeft, enemyPosition.bottom);

            if (!topLeftEdge?.classList.contains('wall') && !bottomLeftEdge?.classList.contains('wall')) {
                ghostLeft--;
                i.style.left = ghostLeft + 'px';
            } else {
                i.dataset.direction = directGhost();
            }
        }

        else if (direction === 'right') {
            let newRight = enemyPosition.right + 1;
            let topRightEdge = document.elementFromPoint(newRight, enemyPosition.top);
            let bottomRightEdge = document.elementFromPoint(newRight, enemyPosition.bottom);

            if (!topRightEdge?.classList.contains('wall') && !bottomRightEdge?.classList.contains('wall')) {
                ghostLeft++;
                i.style.left = ghostLeft + 'px';
            } else {
                i.dataset.direction = directGhost();
            }
        }
    }
}

// The time inbetween the ghost movement is increased
// creating the illusion of slowing time

function slowTime() {

    clearInterval(ghostMover)
    ghostMover = setInterval(moveGhost, 50);

    return ghostMover
}

// The ghost array is accessed and the last one is removed

function killGhost() {

    const ghosts = document.querySelectorAll('.enemy')

    ghosts[ghosts.length - 1].classList.remove('enemy')


}

function resetGhostMovementInterval() {
    
    clearInterval(ghostMover)
    ghostMover = setInterval(moveGhost, ghostLimiter)
}

// This function will start the game

function startGame() {

    // Event listeners are added for player controls, and the ghost
    // movement begins. 

    getScores()
    startBttn.style.display = 'none'
    controls.style.display = 'grid';
    ghostMover = setInterval(moveGhost, ghostLimiter)
    lifeChecker = setInterval(lifeCheck, 10)
    pointChecker = setInterval(pointCheck, 10)
    ghostMoverReset = setInterval(resetGhostMovementInterval, 5000)
  
    document.addEventListener('keydown', keyDown)
    document.addEventListener('keyup', keyUp);

    const upBttn = document.querySelector('#ubttn')
    const downBttn = document.querySelector('#dbttn')
    const leftBttn = document.querySelector('#lbttn')
    const rightBttn = document.querySelector('#rbttn')

    function updateUp(){
        upPressed = true
        downPressed = false
        leftPressed = false
        rightPressed = false
        ;
    }
    
    function updateDown(){
        upPressed = false
        downPressed = true
        leftPressed = false
        rightPressed = false
        ;
    }
    
    function updateLeft(){
        upPressed = false
        downPressed = false
        leftPressed = true
        rightPressed = false
        ;
    }
    
    function updateRight(){
        upPressed = false
        downPressed = false
        leftPressed = false
        rightPressed = true
        ;
    }

    upBttn.addEventListener('click', updateUp)
    downBttn.addEventListener('click', updateDown)
    leftBttn.addEventListener('click', updateLeft)
    rightBttn.addEventListener('click', updateRight)

;}



// Local storage must be cleared before running the game so no previous attempts register

localStorage.clear()

// The controls are hidden before the game begins

controls = document.querySelector('div.controls');
controls.style.display = 'none';

// Initial player movement states are false

let upPressed = false; 
let downPressed = false;
let leftPressed = false;
let rightPressed = false;

// We add an event listener to the start button, so we
// can add functionality.

const startBttn = document.querySelector('#start');
startBttn.addEventListener('click', startGame);

// The player animation is reset to it's original state every 1.5 secs so it
// can be visually hurt again

let playerInterval = setInterval(resetPlayerAnimation, 1500)

// We can retrieve the contents of main using this variable

const main = document.querySelector('main');

// Here we create the starting maze

let maze = createMaze()
updateMaze()

// Here the first player instance is defined

let player = document.querySelector('#player');
let playerMouth = player.querySelector('.mouth');
let playerTop = 0;
let playerLeft = 0;

// Here we give the player their first three lives

resetLives();

//Initial interval for ghost mover function

ghostLimiter = 10
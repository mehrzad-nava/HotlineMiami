/* map transform with key down */
var wallkSteps = 10;
var timeMove = 25;
var mapTranslateX = 20;
var mapTranslateY = -500;
var transformStart = false;

var w_key_down = false;
var s_key_down = false;
var d_key_down = false;
var a_key_down = false;

var w_interval;
var s_interval;
var d_interval;
var a_interval;

var rotatePlayer = 90

var isMouseDown = false;

mainMenu.addEventListener('click', (e) => {
  if (!e.target.classList.contains('startGame')) {
    mainMenuAudio.play()        
  }
});

map_transform = (Y, X) => {
  mapTranslateY += Y;
  mapTranslateX += X;
  mapLevel.style.transform = `scale(1.5) translate(${mapTranslateX}px , ${mapTranslateY}px)`;
};

/* key down functions */

var roomDivList = false
var playerInRoom = false

wallsRun = ( json ,newLeft, newBottom, newRight, newTop) => {
  for (a of json) {
    let wallsLeft = a.wallLeftPos;
    let wallsBottom = a.wallBottomPos;
    let wallsRight = a.wallRightPos;
    let wallsTop = a.wallTopPos;

    if (
      newLeft <= wallsRight &&
      newRight >= wallsLeft &&
      newTop >= wallsBottom &&
      newBottom <= wallsTop
    ) {
      roomDivList = levelRoom[a.id]
      if(json == wallsPosInfo && mapWalls[a.id].classList.contains('allDoor')){
        if (!mapWalls[a.id].classList.contains('openDoor')) doorOpenAudio.play();
        mapWalls[a.id].classList.add('openDoor')
        return false
      }
      return true;
    }
  }
  return false;
};

enemiesInRoom = () =>{
  for(a of enemiesClassInfo){
    if(roomDivList.classList.contains(a)) return a
  }
}

enemiesRotation = (playerX , playerY , enimX , enimY) =>{
  let enemyDegreeX = playerX - enimX
  let enemyDegreeY = playerY - enimY

  let angle = Math.atan2(enemyDegreeY , enemyDegreeX)
  let degree = Math.round(angle*180 / Math.PI)

  if(!enemies[i].classList.contains('enemyDie')){
    enemies[i].style.transform = `scale(3.2) rotate(${-degree}deg)`
  }
}




enemyEvent = (playerX , playerY , enimX , enimY , enimInRoomClassName) =>{
  let playerEnemyDistanceX = playerX - enimX
  let playerEnemyDistanceY = playerY - enimY

  if((playerEnemyDistanceX < 40 && playerEnemyDistanceX > -40)
  && (playerEnemyDistanceY < 40 && playerEnemyDistanceY > -40)
  && (!enimInRoomClassName.classList.contains('enemyDie'))){
    return true
  }
  return false
}

enemyAttack = (enimInRoomClassName) =>{
  if(playerBody.classList.contains('playerPunch')){
    enimInRoomClassName.classList.add('enemyDie')
  }
  else{
    setTimeout(() => {
      if(!enimInRoomClassName.classList.contains('enemyDie')) {
        enimInRoomClassName.classList.add('enemyAttackBat')
        playerPunchAudio.play()
        setTimeout(() => {
          enimInRoomClassName.classList.remove('enemyAttackBat')
          playerOne.classList.add('playerDie')
        }, 400);
      }
    }, 300);
  }
}

playerNewPosSet = (posX, posY, posR, posT) =>{
  playerBottomPos = posY;
  playerLeftPos = posX;
  playerRightPos = posR;
  playerTopPos = posT;

  playerOne.style.bottom = playerBottomPos + "px";
  playerOne.style.left = playerLeftPos + "px";
}

movePlayer = (py, px, ty, tx) => {
  let posY = playerBottomPos + py;
  let posX = playerLeftPos + px;
  let posR = posX + playerWidth;
  let posT = posY + playerHeight;

  /* player wall collision */

  if (!wallsRun(wallsPosInfo , posX, posY, posR, posT)) {
    playerNewPosSet(posX, posY, posR, posT)
    map_transform(ty, tx);
  }

  /* player entering room */

  if (wallsRun(roomsPosInfo , posX, posY, posR, posT)) {
    classListRoom = enemiesInRoom()
    for(i=0 ; i < enemies.length ; i++){

      if(enemies[i].classList.contains(classListRoom)){

        let enimLeftPos = parseInt(getComputedStyle(enemies[i]).left)
        let enimBottomPos = parseInt(getComputedStyle(enemies[i]).bottom)
        let enimClass = enemies[i]

        enemiesRotation(posX, posY , enimLeftPos  , enimBottomPos)
        if(enemyEvent(posX, posY , enimLeftPos  , enimBottomPos , enimClass)){
          enemyAttack(enimClass)
        }
      }
    }
  }
};


playerWalkFunction = ()=>{
  if (isMouseDown == false) {
    playerBody.classList.add('playerWalk')
  }
  playerLegs.classList.add('playerWalkLegs')
}

/* key down functions */

keyDown_w = () => {
  if (!w_key_down) {
    playerWalkFunction()
    rotatePlayer = -90
    playerOne.style.transform = `scale(3.2) rotate(${rotatePlayer}deg)`
    w_interval = setInterval(() => {
      movePlayer(wallkSteps, 0, wallkSteps, 0);
      if (!transformStart) {
        mapTranslateY = -600;
        transformStart = true;
      }
    }, timeMove);
    w_key_down = true;
  }
};

keyDown_s = () => {
  if (!s_key_down) {
    playerWalkFunction()
    rotatePlayer = 90
    playerOne.style.transform = `scale(3.2) rotate(${rotatePlayer}deg)`
    s_interval = setInterval(() => {
      movePlayer(-wallkSteps, 0, -wallkSteps, 0);
    }, timeMove);
    s_key_down = true;
  }
};

keyDown_d = () => {
  if (!d_key_down) {
    playerWalkFunction()
    rotatePlayer = 0
    playerOne.style.transform = `scale(3.2) rotate(${rotatePlayer}deg)`
    d_interval = setInterval(() => {
      movePlayer(0, wallkSteps, 0, -wallkSteps);
    }, timeMove);
    d_key_down = true;
  }
};

keyDown_a = () => {
  if (!a_key_down) {
    playerWalkFunction()
    rotatePlayer = -180
    playerOne.style.transform = `scale(3.2) rotate(${rotatePlayer}deg)`
    a_interval = setInterval(() => {
      movePlayer(0, -wallkSteps, 0, wallkSteps);
    }, timeMove);
    a_key_down = true;
  }
};

player_stop = (intervalName) => {
  clearInterval(intervalName);
  playerBody.classList.remove('playerWalk')
  playerLegs.classList.remove('playerWalkLegs')
};

/* key down call for move function */

player_move = (e) => {
  if (e.key.toLowerCase() == "w" ||e.key.toLowerCase() == "ص" ||e.key == "ArrowUp") keyDown_w();
  if (e.key.toLowerCase() == "s" ||e.key.toLowerCase() == "س" ||e.key == "ArrowDown") keyDown_s();
  if (e.key.toLowerCase() == "d" ||e.key.toLowerCase() == "ی" ||e.key == "ArrowRight") keyDown_d();
  if (e.key.toLowerCase() == "a" ||e.key.toLowerCase() == "ش" ||e.key == "ArrowLeft") keyDown_a();
};

keyUp_player_move = (e) => {
  if (e.key.toLowerCase() == "w" || e.key.toLowerCase() == "ص" || e.key == "ArrowUp") {
    player_stop(w_interval);
    w_key_down = false;
  }
  if (e.key.toLowerCase() == "s" ||e.key.toLowerCase() == "س" ||e.key == "ArrowDown") {
    player_stop(s_interval);
    s_key_down = false;
  }
  if (e.key.toLowerCase() == "d" ||e.key.toLowerCase() == "ی" ||e.key == "ArrowRight") {
    player_stop(d_interval);
    d_key_down = false;
  }
  if (e.key.toLowerCase() == "a" ||e.key.toLowerCase() == "ش" ||e.key == "ArrowLeft") {
    player_stop(a_interval);
    a_key_down = false;
  }
};

/* key down event listener */

document.addEventListener("keydown", (e) => {
  if(!playerOne.classList.contains('playerDie')) player_move(e);
});

document.addEventListener("keyup", (e) => {
  if(!playerOne.classList.contains('playerDie')) keyUp_player_move(e);
});

mapLevel.addEventListener("click" , ()=>{
  playerBody.classList.add('playerPunch')
  playerBody.classList.remove('playerWalk')
  setTimeout(() => {
  playerBody.classList.remove('playerPunch')
  }, 250);
})

mapLevel.addEventListener("mousedown" , ()=>{
  if (!playerOne.classList.contains('playerDie')) {
    playerPunchAudio.play()
    playerPunchAudio.loop = true
  }

  playerBody.classList.add('playerPunch')
  playerBody.classList.remove('playerWalk')
  isMouseDown = true
})

mapLevel.addEventListener("mouseup" , ()=>{
  playerPunchAudio.loop = false
  playerBody.classList.remove('playerPunch')
  playerBody.classList.add('playerWalk')
  isMouseDown = false
})

/* start game with click in menu btn */

audioDelay = (audio, delay, mmd) =>{
  setTimeout(() => {
    audio.play()
    console.log(mmd);
  }, delay);
}

levelOneFadeIn = () =>{
  carEngineAudio.play()
  screenFadeIn.classList.add('fadeInAnim')
  audioDelay(carDoorCloseAudio, 1500,)
  audioDelay(levelOneAudio, 1500, 'tttt')  
}

startGameClick = () => {
  mainMenuAudio.pause()
  mainMenu.classList.add("displayNone");
  mapLevel.classList.remove("displayNone");
  levelOneFadeIn()
};
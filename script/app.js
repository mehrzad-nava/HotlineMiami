/* map transform with key down */

let wallkSteps = 10;
let timeMove = 25;
let mapTranslateX = 20;
let mapTranslateY = -500;
let transformStart = false;

let w_key_down = false;
let s_key_down = false;
let d_key_down = false;
let a_key_down = false;

let w_interval;
let s_interval;
let d_interval;
let a_interval;

var rotatePlayer = 90

let isMouseDown = false;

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

let roomDivList = false
let playerInRoom = false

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

movePlayer = (py, px, ty, tx) => {
  let posY = playerBottomPos + py;
  let posX = playerLeftPos + px;
  let posR = posX + playerWidth;
  let posT = posY + playerHeight;

  /* player wall collision */

  if (!wallsRun(wallsPosInfo , posX, posY, posR, posT)) {
    playerBottomPos = posY;
    playerLeftPos = posX;
    playerRightPos = posR;
    playerTopPos = posT;

    playerOne.style.bottom = playerBottomPos + "px";
    playerOne.style.left = playerLeftPos + "px";

    map_transform(ty, tx);
  }

  /* player entering room */

  if (wallsRun(roomsPosInfo , posX, posY, posR, posT)) {
    classListRoom = enemiesInRoom()
    for(i=0 ; i < enemies.length ; i++){

      if(enemies[i].classList.contains(classListRoom)){

        enimLeftPos = parseInt(getComputedStyle(enemies[i]).left)
        enimBottomPos = parseInt(getComputedStyle(enemies[i]).bottom)

        let enemyDegreeX = posX - enimLeftPos
        let enemyDegreeY = posY - enimBottomPos

        let angle = Math.atan2(enemyDegreeY , enemyDegreeX)
        let degree = Math.round(angle*180 / Math.PI)

        if(!enemies[i].classList.contains('enemyDie')){
          enemies[i].style.transform = `scale(3.2) rotate(${-degree}deg)`
        }
        let enimClass = enemies[i]

        let playerEnemyDistanceX = posX - enimLeftPos
        let playerEnemyDistanceY = posY - enimBottomPos

        if((playerEnemyDistanceX < 40 && playerEnemyDistanceX > -40)
        && (playerEnemyDistanceY < 40 && playerEnemyDistanceY > -40)
        && (!enimClass.classList.contains('enemyDie'))){
          if(playerBody.classList.contains('playerPunch')){
            enimClass.classList.add('enemyDie')
          } 
          else{
            setTimeout(() => {
              if(!enimClass.classList.contains('enemyDie')) {
                playerOne.classList.add('playerDie')
                playerOne.style.transform = `scale(3.2) rotate(${degree}deg)`
              }
            }, 500);
          }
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

keyDown_w = () => {
  if (!w_key_down) {
    playerWalkFunction()
    rotatePlayer = -90
    playerOne.style.transform = `scale(3.2) rotate(${rotatePlayer}deg)`
    w_interval = setInterval(() => {
      movePlayer(wallkSteps, 0, wallkSteps, 0);
      if (!transformStart) {
        mapTranslateY = -550;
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
  if (
    e.key.toLowerCase() == "w" ||
    e.key.toLowerCase() == "ص" ||
    e.key == "ArrowUp"
  )
    keyDown_w();
  if (
    e.key.toLowerCase() == "s" ||
    e.key.toLowerCase() == "س" ||
    e.key == "ArrowDown"
  )
    keyDown_s();
  if (
    e.key.toLowerCase() == "d" ||
    e.key.toLowerCase() == "ی" ||
    e.key == "ArrowRight"
  )
    keyDown_d();
  if (
    e.key.toLowerCase() == "a" ||
    e.key.toLowerCase() == "ش" ||
    e.key == "ArrowLeft"
  )
    keyDown_a();
};

keyUp_player_move = (e) => {
  if (
    e.key.toLowerCase() == "w" ||
    e.key.toLowerCase() == "ص" ||
    e.key == "ArrowUp"
  ) {
    player_stop(w_interval);
    w_key_down = false;
  }
  if (
    e.key.toLowerCase() == "s" ||
    e.key.toLowerCase() == "س" ||
    e.key == "ArrowDown"
  ) {
    player_stop(s_interval);
    s_key_down = false;
  }
  if (
    e.key.toLowerCase() == "d" ||
    e.key.toLowerCase() == "ی" ||
    e.key == "ArrowRight"
  ) {
    player_stop(d_interval);
    d_key_down = false;
  }
  if (
    e.key.toLowerCase() == "a" ||
    e.key.toLowerCase() == "ش" ||
    e.key == "ArrowLeft"
  ) {
    player_stop(a_interval);
    a_key_down = false;
  }
};

/* key down event listener */

document.addEventListener("keydown", (e) => {
  player_move(e);
});

document.addEventListener("keyup", (e) => {
  keyUp_player_move(e);
});

mapLevel.addEventListener("click" , ()=>{
  playerBody.classList.add('playerPunch')
  playerBody.classList.remove('playerWalk')
  setTimeout(() => {
  playerBody.classList.remove('playerPunch')
  }, 250);
})

mapLevel.addEventListener("mousedown" , ()=>{
  playerPunchAudio.play()
  playerPunchAudio.loop = true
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

startGameClick = () => {
  mainMenuAudio.pause()
  levelOneAudio.play()
  mainMenu.classList.add("displayNone");
  mapLevel.classList.remove("displayNone");
};


// document.addEventListener('mousemove' , (e)=>{
//     if(!mapLevel.classList.contains('displayNone')){
//         let mouseCoordsX = e.pageX - 25
//         let mouseCoordsY = e.pageY - 25
//         crosshair.style.display = "block"
//         crosshair.style.left = mouseCoordsX + 'px'
//         crosshair.style.top = mouseCoordsY + 'px'        
//     }
// })
/* map transform with key down */
audioDelay = (audio, delay) =>{
  setTimeout(() => {
    audio.play()
  }, delay);
}

creditScreen = ()=>{
  menuCredits.style.display = 'flex'
  creditsChibiAudio.play()
  audioDelay(creditsTextAudio, 500)
  setTimeout(() => {
    menuCredits.style.display = 'none'
    menuText.style.display = 'flex'
    overlayVHS.classList.remove('displayNone')
    mainMenuAudio.play()
  }, 3000);
}

// creditScreen()

map_transform = (Y, X) => {
  mapTranslateY += Y;
  mapTranslateX += X;
  mapLevel.style.transform = `scale(1.5) translate(${mapTranslateX}px , ${mapTranslateY}px)`;
};

doorOpen = (doorNumber) =>{
  if (!doorNumber.classList.contains('openDoor')) doorOpenAudio.play();
  doorNumber.classList.add('openDoor')
}

rotationDeg = (playerX , playerY , enimX , enimY ) =>{
  let enemyDegreeX = playerX - enimX
  let enemyDegreeY = playerY - enimY

  let angle = Math.atan2(enemyDegreeY , enemyDegreeX)
  let degree = Math.round(angle*180 / Math.PI)

  return degree
}

enemiesRotation = (playerX , playerY , enimX , enimY , enimInRoomClassName) =>{

  let degree = rotationDeg(playerX , playerY , enimX , enimY )

  if(!enimInRoomClassName.classList.contains('enemyDie')){
    enimInRoomClassName.style.transform = `scale(3.2) rotate(${-degree}deg)`
  }
}

/* key down functions */

playerCollisionFunction = ( json ,newLeft, newBottom, newRight, newTop) => {
  for (a of json) {
    if (
      newLeft <= a.RightPos &&
      newRight >= a.LeftPos &&
      newTop >= a.BottomPos &&
      newBottom <= a.TopPos
    ) {
      roomDivList = levelRoom[a.id]
      
      if(json == wallsPosInfo && mapWalls[a.id].classList.contains('allDoor')){
        doorOpen(mapWalls[a.id])
        return false
      }

      if(json == weaponDropInfo)  return [ true , weaponLocDrop[a.id]]
      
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

enimHaveDrop = (haveClass) =>{
  for(have of enemiesHave){
    if(haveClass.classList.contains(have)) return have
  }
  return false
}

dropWeaponWithEnimDie = (enimClass , enimPosX , enimPosY) =>{
  enimClass.classList.add('enemyDie')

  let enimWeapon = enimHaveDrop(enimClass)
  let dropWeapon = document.createElement('div')
  dropWeapon.classList.add('dropWeapon')
  mapLevel.appendChild(dropWeapon)
  weaponDropInfo.push({'id': weaponId++ , 'LeftPos': enimPosX , 'BottomPos': enimPosY , 'RightPos': enimPosX+50 , 'TopPos': enimPosY+50 })
  
  dropWeapon.classList.add(enimWeapon)
  dropWeapon.style.left = enimPosX + 'px'
  dropWeapon.style.bottom = enimPosY + 'px'

  weaponLocDrop.push(dropWeapon)

}

enemyAttack = (enimInRoomClassName , enimPosX , enimPosY) =>{
  animAttack = true
  if(playerBody.classList.contains('playerAttack')){
    playerPunchAudio.play()
    dropWeaponWithEnimDie(enimInRoomClassName , enimPosX , enimPosY)
  }
  else{
    setTimeout(() => {
      if(!enimInRoomClassName.classList.contains('haveGun') &&
      !enimInRoomClassName.classList.contains('enemyDie')) {
        enimInRoomClassName.classList.add('enemyAttackBat')
        playerHitAudio.volume = 0.5
        playerHitAudio.play()
        setTimeout(() => {
          if(!playerOne.classList.contains('oneDamage')){
            playerOne.classList.add('oneDamage')
            mapLevel.style.transform = `scale(1.7) translate(${mapTranslateX}px , ${mapTranslateY}px)`;
            playerHeal.style.right = '50%'
            bloodScreen.classList.add('active')
            levelOne.classList.add('blur')
            playerHeal.style.background = 'linear-gradient(to top, rgba(0, 0, 0, 0.5) , transparent 100%), linear-gradient(90deg,  #4cd9afff 50%,  transparent 0%)'
          }
          else{
            enimInRoomClassName.classList.remove('enemyAttackBat')
            playerPunchAudio.play()
            playerOne.classList.add('playerDie')
          }
          enimInRoomClassName.classList.remove('enemyAttackBat')
        }, 400);
      }
    }, 300);
  }
  setTimeout(()=>{
    animAttack = false
  },300)
}

playerNewPosSet = (posX, posY, posR, posT) =>{
  playerBottomPos = posY;
  playerLeftPos = posX;
  playerRightPos = posR;
  playerTopPos = posT;

  playerOne.style.bottom = playerBottomPos + "px";
  playerOne.style.left = playerLeftPos + "px";
}

enemiesMovement = (enimClass , enimLeftPos , posX , enimBottomPos , posY) =>{
  let enimX_distance = enimLeftPos - posX
  let enimY_distance = enimBottomPos - posY

  let all_distance = Math.floor(Math.sqrt((enimX_distance ** 2) + (enimY_distance ** 2))) 

  let animMoveTimeing = (all_distance / 100)

  enimClass.style.transition = `left ${animMoveTimeing}s , bottom ${animMoveTimeing}s`

  enimClass.style.left = posX + 'px'
  enimClass.style.bottom = posY + 'px'  
  enemyWalkAnimFunction(enimClass)
}

aneimShot = (enimClass , playerX , playerY , enimX , enimY) =>{
  if(enimClass.classList.contains('haveGun') && !enimClass.classList.contains('enemyDie')){
    let bullet = document.createElement('div')
    bullet.classList.add('bullet')
    mapLevel.appendChild(bullet)
    
    bullet.style.left = enimX + 'px'
    bullet.style.bottom = enimY + 'px'
    
    setTimeout(()=>{
      bullet.style.left = playerX + 'px'
      bullet.style.bottom = playerY + 'px'
    },100)
    setTimeout(()=>{
      bullet.remove()
    },200)
  }
}

animHaveGunFight = (enimClass , posX , posY , enimLeftPos , enimBottomPos) =>{
    /* miss shot */
    if(!shotInterval){
      shotInterval = true
      clearInterval(bullletMiss)
      bullletMiss = setInterval(()=>{
        aneimShot(enimClass , posX , posY + 100, enimLeftPos , enimBottomPos)
      },100)
      setTimeout(()=>{
        shotInterval = false
      },500)
    }
    
    /* bullet collision */

    clearInterval(bulletoCllision)
    bulletoCllision = setInterval(()=>{
      clearInterval(bullletMiss)
      aneimShot(enimClass , posX , posY, enimLeftPos , enimBottomPos)
      if(!enimClass.classList.contains('enemyDie') 
      && playerOne.classList.contains('inRoom')) playerOne.classList.add('playerDie')
    },100)
}

var weaponClassName = false

movePlayer = (py, px, ty, tx) => {
  let posY = playerBottomPos + py;
  let posX = playerLeftPos + px;
  let posR = posX + playerWidth;
  let posT = posY + playerHeight;
  
  /* player wall collision */

  if (!playerCollisionFunction(wallsPosInfo , posX, posY, posR, posT) && !playerOne.classList.contains('playerDie')) {
    playerNewPosSet(posX, posY, posR, posT)
    map_transform(ty, tx);
  } 

  /* player entering room */

  if (playerCollisionFunction(roomsPosInfo , posX, posY, posR, posT) && !playerOne.classList.contains('playerDie')) {
    let classListRoom = enemiesInRoom()
    playerOne.classList.add('inRoom')
    for(i=0 ; i < enemies.length ; i++){

      if(enemies[i].classList.contains(classListRoom)){

        let enimLeftPos = parseInt(getComputedStyle(enemies[i]).left)
        let enimBottomPos = parseInt(getComputedStyle(enemies[i]).bottom)
        let enimClass = enemies[i]

        if(enimClass.classList.contains('backDoor') &&
        !enimClass.classList.contains('enemyDie')){enimClass.classList.add('enemyDie')}

        if(!enimClass.classList.contains('haveGun') &&
        !enimClass.classList.contains('enemyDie')){enemiesMovement(enimClass , enimLeftPos , posX , enimBottomPos , posY)}

        enemiesRotation(posX, posY , enimLeftPos  , enimBottomPos , enimClass)

        if(enimClass.classList.contains('haveGun')) animHaveGunFight(enimClass , posX , posY , enimLeftPos , enimBottomPos)

        if(enemyEvent(posX, posY , enimLeftPos  , enimBottomPos , enimClass)){
          if(animAttack == false) enemyAttack(enimClass , enimLeftPos, enimBottomPos)
        }
      }
    }
  }  
  else playerOne.classList.remove('inRoom')

  /* player get weapon */

  if(playerCollisionFunction(weaponDropInfo , posX, posY, posR, posT)[0]){
    weaponDroped = playerCollisionFunction(weaponDropInfo , posX, posY, posR, posT)[1]
    weaponClassName = enimHaveDrop(weaponDroped)    
  }
  else if(Boolean(weaponDroped)){
    weaponClassName = false
  }
};

playerWalkAnimFunction = ()=>{
  playerBody.classList.add('playerWalk')
  playerLegs.classList.add('playerWalkLegs')
}

enemyWalkAnimFunction = (enimClass)=>{
  enimClass.classList.add('enemyWalkBat')
  enimClass.classList.add('enemyWalkLegs')
}

/* key down functions */

keyDown_w = (time , step) => {
  if (!w_key_down) {
    playerWalkAnimFunction()
    rotatePlayer = -90
    playerOne.style.transform = `scale(3.2) rotate(${rotatePlayer}deg)`
    w_interval = setInterval(() => {
      movePlayer(step, 0, step, 0);
      if (!transformStart) {
        mapTranslateY = -670;
        transformStart = true;
      }
    }, time);
    w_key_down = true;
  }
};

keyDown_s = (time , step) => {
  if (!s_key_down) {
    playerWalkAnimFunction()
    rotatePlayer = 90
    playerOne.style.transform = `scale(3.2) rotate(${rotatePlayer}deg)`
    s_interval = setInterval(() => {
      movePlayer(-step, 0, -step, 0);
    }, time);
    s_key_down = true;
  }
};

keyDown_d = (time , step) => {
  if (!d_key_down) {
    playerWalkAnimFunction()
    rotatePlayer = 0
    playerOne.style.transform = `scale(3.2) rotate(${rotatePlayer}deg)`
    d_interval = setInterval(() => {
      movePlayer(0, step, 0, -step);
    }, time);
    d_key_down = true;
  }
};

keyDown_a = (time , step) => {
  if (!a_key_down) {
    playerWalkAnimFunction()
    rotatePlayer = -180
    playerOne.style.transform = `scale(3.2) rotate(${rotatePlayer}deg)`
    a_interval = setInterval(() => {
      movePlayer(0, -step, 0, step);
    }, time);
    a_key_down = true;
  }
};

player_stop = (intervalName) => {
  clearInterval(intervalName);
  playerBody.classList.remove('playerWalk')
  playerLegs.classList.remove('playerWalkLegs')
};

/* key down call for move function */

playerMoveTimeing = () =>{
  if(!playerOne.classList.contains('oneDamage')) return 10
  else return 3 
}

playerDamageHeal = () =>{
  if((playerOne.classList.contains('oneDamage')) && (!playerOne.classList.contains('playerDie'))){
    setTimeout(()=>{
      bloodScreen.classList.remove('active')
      levelOne.classList.remove('blur')
      playerOne.classList.remove('oneDamage')
      playerHeal.style.width = '100%'
    },4000)
  }
}

player_move = (e) => {
  playerDamageHeal()
  if (e.key.toLowerCase() == "w" ||e.key.toLowerCase() == "ص" ||e.key == "ArrowUp") keyDown_w(timeMove , playerMoveTimeing());
  if (e.key.toLowerCase() == "s" ||e.key.toLowerCase() == "س" ||e.key == "ArrowDown") keyDown_s(timeMove , playerMoveTimeing());
  if (e.key.toLowerCase() == "d" ||e.key.toLowerCase() == "ی" ||e.key == "ArrowRight") keyDown_d(timeMove , playerMoveTimeing());
  if (e.key.toLowerCase() == "a" ||e.key.toLowerCase() == "ش" ||e.key == "ArrowLeft") keyDown_a(timeMove , playerMoveTimeing());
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

playerAttackFunction = () =>{
  playerBody.classList.add('playerAttack')
  playerBody.classList.remove('playerWalk')
  setTimeout(() => {
  playerBody.classList.remove('playerAttack')
  }, 250);
}

playerGetWeaponFromFloor = () =>{  
  if(weaponClassName){
    for(a of enemiesHave){
      if(playerOne.classList.contains(a)) playerOne.classList.remove(a)
    }
    weaponPickupAudio.play()
    playerOne.classList.add(weaponClassName)
  }
}

document.addEventListener("keydown", (e) => {
  if(e.keyCode == '32' && !playerOne.classList.contains('haveGun')) {playerAttackFunction(); playerSwingAudio.play()}
  if(e.keyCode == '69') {playerGetWeaponFromFloor()}
  if(!playerOne.classList.contains('playerDie')) player_move(e);
});

document.addEventListener("keyup", (e) => {
  if(!playerOne.classList.contains('playerDie')) keyUp_player_move(e);
});

mapLevel.addEventListener("mousedown" , (e)=>{
  playerAttackFunction()
  if(playerOne.classList.contains('haveGun')) {
    gunShootAudio.play()
  }
  else{
    playerSwingAudio.play()
  }
})

enemies.forEach((el)=>{
  el.addEventListener('mousedown' , ()=>{
    if(playerOne.classList.contains('haveGun')
    && playerOne.classList.contains('inRoom'))
    {
      let enimPosX = parseInt(getComputedStyle(el).left);
      let enimPosY = parseInt(getComputedStyle(el).bottom);
      if(!el.classList.contains('enemyDie')) dropWeaponWithEnimDie(el , enimPosX , enimPosY)
    }
  })
})

/* start game with click in menu btn */

levelOneFadeIn = () =>{
  carEngineAudio.play()
  screenFadeIn.classList.add('fadeInAnim')
  audioDelay(carDoorCloseAudio, 1500)
  audioDelay(levelOneAudio, 1500)  
}

startGameClick = () => {
  mainMenuAudio.pause()
  mainMenu.classList.add("displayNone");
  mapLevel.classList.remove("displayNone");
  levelOneFadeIn()
};

creditsClick = () =>{
  menuText.style.display = 'none'
  creditsMenu.style.display = 'flex'
}

creditsBackClick = () =>{
  menuText.style.display = 'flex'
  creditsMenu.style.display = 'none'
}

gameStartBtn = ()=>{
  gameStartMenu.style.display = 'none'
  creditScreen()
}
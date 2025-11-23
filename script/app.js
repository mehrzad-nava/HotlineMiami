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
  levelTranslatePos[retLevelNumber()].mapTranslateY += Y;
  levelTranslatePos[retLevelNumber()].mapTranslateX += X;
  mapLevel[retLevelNumber()].style.transform =
   `scale(1.5) translate(${levelTranslatePos[retLevelNumber()].mapTranslateX}px , ${levelTranslatePos[retLevelNumber()].mapTranslateY}px)`;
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
      roomDivList = levelRoom[retLevelNumber()][a.id]
      
      if(json == wallsPosInfo[retLevelNumber()] && mapWalls[retLevelNumber()][a.id].classList.contains('allDoor')){
        doorOpen(mapWalls[retLevelNumber()][a.id])
        return false
      }

      if(json == weaponDropInfo)  return [ true , weaponLocDrop[a.id] , a.id]
      
      return true;
    }
  }
  return false;
};

enemiesInRoom = () =>{
  for(a of enemiesClassInfo[retLevelNumber()]){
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

dropWeaponWithEnimDie = (enimClass , enimPosX , enimPosY) =>{
  enimClass.classList.add('enemyDie')
  pointsGet(50)
  let enimWeapon = enimHaveDrop(enimClass)
  let dropWeapon = document.createElement('div')
  dropWeapon.classList.add('dropWeapon')
  mapLevel[retLevelNumber()].appendChild(dropWeapon)
  weaponDropInfo.push({'id': weaponId++ , 'LeftPos': enimPosX , 'BottomPos': enimPosY , 'RightPos': enimPosX+50 , 'TopPos': enimPosY+50 , canGet : true })
  
  dropWeapon.classList.add(enimWeapon)
  dropWeapon.style.left = enimPosX + 'px'
  dropWeapon.style.bottom = enimPosY + 'px'

  weaponLocDrop.push(dropWeapon)

}

playerDie = ()=>{
  playerOne[retLevelNumber()].classList.add('playerDie')
  ptsCounter.innerHTML = "YOU'RE DEAD!"
  ptsCounter.classList.add('fastAnim')
  restartCont.classList.remove('displayNone')
  playerHeal.style.width = '0%'
}

enemyAnimClassRemove = ()=>{
  AllEnim.forEach(enim => {
    enim.classList.remove('enemyAttackBat')
    enim.classList.remove('enemyWalkLegs')
    enim.classList.remove('enemyWalkBat')
    enim.classList.remove('enemySit')
  }); 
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
          if(!playerOne[retLevelNumber()].classList.contains('oneDamage')){
            playerOne[retLevelNumber()].classList.add('oneDamage')
            mapLevel[retLevelNumber()].style.transform =
             `scale(1.7) translate(${levelTranslatePos[retLevelNumber()].mapTranslateX}px , ${levelTranslatePos[retLevelNumber()].mapTranslateY}px)`;
            playerHeal.style.width = '50%'
            bloodScreen.classList.add('active')
            levelOne.classList.add('blur')
          }
          else{
            playerDie()
            enemyAnimClassRemove()
            playerPunchAudio.play()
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
  playerPosInLevels[retLevelNumber()].playerBottomPos = posY;
  playerPosInLevels[retLevelNumber()].playerLeftPos = posX;
  playerPosInLevels[retLevelNumber()].playerRightPos = posR;
  playerPosInLevels[retLevelNumber()].playerTopPos = posT;

  playerOne[retLevelNumber()].style.bottom = playerPosInLevels[retLevelNumber()].playerBottomPos + "px";
  playerOne[retLevelNumber()].style.left = playerPosInLevels[retLevelNumber()].playerLeftPos + "px";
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
    mapLevel[retLevelNumber()].appendChild(bullet)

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
      && playerOne[retLevelNumber()].classList.contains('inRoom')
      && enimClass.classList.contains(classListRoom)) {
        playerDie()
        enemyAnimClassRemove()
        bloodScreen.classList.add('active')
        levelOne.classList.add('blur')
        setTimeout(() => {
          bloodScreen.classList.remove('active')
          levelOne.classList.remove('blur')
        }, 4000);
        clearInterval(bulletoCllision)
      }
    },500)
}

AllEnimDieCheck = () =>{
  for(a of enemies[retLevelNumber()]){
     if(!a.classList.contains('enemyDie')) return false   
  }
  return true
}

changeFloor = () =>{
  if(changeFloorVar){
    changeFloorVar = false

    if(AllEnimDieCheck() && levelOneWrapper.classList.contains('isLevelOne')){
      if(Boolean(checkPLayerHaves(0))) playerOne[1].classList.add(checkPLayerHaves(0))
      levelOneWrapper.classList.replace('isLevelOne' , 'isLevelTwo')
      mapLevel[0].classList.add('displayNone')
      mapLevel[1].classList.remove('displayNone')
    }
    else if(levelOneWrapper.classList.contains('isLevelTwo')){
      if(Boolean(checkPLayerHaves(1))) playerOne[0].classList.add(checkPLayerHaves(1))
      levelOneWrapper.classList.replace('isLevelTwo' , 'isLevelOne')
      mapLevel[1].classList.add('displayNone')
      mapLevel[0].classList.remove('displayNone')
    }

    setTimeout(()=>{
      changeFloorVar = true
    } , 3000)
  }

}

enemiesAllFonctionsContainer = (classListRoom , posX , posY) =>{
  for(i=0 ; i < enemies[retLevelNumber()].length ; i++){

    if(enemies[retLevelNumber()][i].classList.contains(classListRoom)){

      let enimLeftPos = parseInt(getComputedStyle(enemies[retLevelNumber()][i]).left)
      let enimBottomPos = parseInt(getComputedStyle(enemies[retLevelNumber()][i]).bottom)
      let enimClass = enemies[retLevelNumber()][i]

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

var weaponInFloorId

movePlayer = (py, px, ty, tx) => {
  let posY = playerPosInLevels[retLevelNumber()].playerBottomPos + py;
  let posX = playerPosInLevels[retLevelNumber()].playerLeftPos + px;
  let posR = posX + playerWidth;
  let posT = posY + playerHeight;
  
  /* player wall collision */

  if (!playerCollisionFunction(wallsPosInfo[retLevelNumber()] , posX, posY, posR, posT) && !playerOne[retLevelNumber()].classList.contains('playerDie')) {
    playerNewPosSet(posX, posY, posR, posT)
    map_transform(ty, tx);
  } 

  /* player entering room */

  if (playerCollisionFunction(roomsPosInfo[retLevelNumber()] , posX, posY, posR, posT)
  && !playerOne[retLevelNumber()].classList.contains('playerDie')) {
    classListRoom = enemiesInRoom()

    playerOne[retLevelNumber()].classList.add(classListRoom)

    if(classListRoom == 'stairs'){
      changeFloor()
    }
    playerOne[retLevelNumber()].classList.add('inRoom')
    enemiesAllFonctionsContainer(classListRoom , posX , posY)
  }  
  else{ 
    playerOne[retLevelNumber()].classList.remove('inRoom')
    playerOne[retLevelNumber()].classList.remove(classListRoom)
  }

  /* player get weapon */

  let inWeaponCkeck = playerCollisionFunction(weaponDropInfo , posX, posY, posR, posT)

  if(inWeaponCkeck[0]){
    weaponDroped = inWeaponCkeck[1]
    weaponInFloorId = inWeaponCkeck[2]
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
    playerOne[retLevelNumber()].style.transform = `scale(3.2) rotate(${rotatePlayer}deg)`
    w_interval = setInterval(() => {
      movePlayer(step, 0, step, 0);
    }, time);
    w_key_down = true;
  }
};

keyDown_s = (time , step) => {
  if (!s_key_down) {
    playerWalkAnimFunction()
    rotatePlayer = 90
    playerOne[retLevelNumber()].style.transform = `scale(3.2) rotate(${rotatePlayer}deg)`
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
    playerOne[retLevelNumber()].style.transform = `scale(3.2) rotate(${rotatePlayer}deg)`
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
    playerOne[retLevelNumber()].style.transform = `scale(3.2) rotate(${rotatePlayer}deg)`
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
  if(!playerOne[retLevelNumber()].classList.contains('oneDamage')) return 10
  else return 3 
}

playerDamageHeal = () =>{
  if((playerOne[retLevelNumber()].classList.contains('oneDamage')) && (!playerOne[retLevelNumber()].classList.contains('playerDie'))){
    setTimeout(()=>{
      bloodScreen.classList.remove('active')
      levelOne.classList.remove('blur')
      playerOne[retLevelNumber()].classList.remove('oneDamage')
      if (!playerOne[retLevelNumber()].classList.contains('playerDie')) {
        playerHeal.style.width = '100%'
      }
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
  if(playerOne[retLevelNumber()].classList.contains(enemiesHave[0])){
    setTimeout(() => {
    playerBody.classList.remove('playerAttack')
    }, 800);    
  }
  else{
    setTimeout(() => {
    playerBody.classList.remove('playerAttack')
    }, 250);
  }
}


enimHaveDrop = (haveClass) =>{
  for(have of enemiesHave){
    if(haveClass.classList.contains(have)) return have
  }
  return false
}

checkPLayerHaves = (num) =>{
  for(let a of enemiesHave){
    if(playerOne[num].classList.contains(a)) return a
  }
  return false
}

playerGetWeaponFromFloor = () =>{  
  if(weaponClassName && weaponDropInfo[weaponInFloorId].canGet == true){
    let check = checkPLayerHaves(retLevelNumber())
    if(Boolean(check)) playerOne[retLevelNumber()].classList.remove(check)

    if(check != false){
      weaponDroped.classList.replace(weaponClassName , check)
    }
    else{
      weaponDroped.classList.add('displayNone')
      weaponDropInfo[weaponInFloorId].canGet = false
    }
    
    weaponPickupAudio.play()
    playerOne[retLevelNumber()].classList.add(weaponClassName)
  }
}

document.addEventListener("keydown", (e) => {
  if(e.keyCode == '32' && !playerOne[retLevelNumber()].classList.contains('haveGun')) {playerAttackFunction(); playerSwingAudio.play()}
  if(e.keyCode == '69') {playerGetWeaponFromFloor()}
  if(!playerOne[retLevelNumber()].classList.contains('playerDie')) player_move(e);
  if(e.keyCode == 82 && playerOne[retLevelNumber()].classList.contains('playerDie')) location.reload();
});

document.addEventListener("keyup", (e) => {
  if(!playerOne[retLevelNumber()].classList.contains('playerDie')) keyUp_player_move(e);
});

mapLevel[retLevelNumber()].addEventListener("mousedown" , (e)=>{
  playerAttackFunction()
  if(playerOne[retLevelNumber()].classList.contains('haveGun')) {
    gunShootAudio.play()
  }
  else{
    playerSwingAudio.play()
  }
})

AllEnim.forEach((el)=>{
  el.addEventListener('mousedown' , ()=>{
    if(playerOne[retLevelNumber()].classList.contains('haveGun'))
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
  screenFadeInLevel.style.display = 'flex'
  screenFadeInLevel.classList.add('fadeInAnim')  
  audioDelay(carDoorCloseAudio, 1500)
  audioDelay(levelOneAudio, 1500)  
}

startGameClick = () => {
  screenFadeOut[0].classList.add('fadeOutAnim')
  setTimeout(() => {
    mainMenuAudio.pause()
    mainMenu.classList.add("displayNone");
    levelOne.classList.remove("displayNone");
    levelNameChapter()
    setTimeout(() => {
      levelOneFadeIn()
    }, 8500);
  }, 2000);
};

menuBtnsClick = (show, hide)=>{
  show.style.display = 'flex'
  hide.style.display = 'none'
}

gameStartBtn = ()=>{
  gameStartMenu.style.display = 'none'
  creditScreen()
}

audioChangeByValue = (className, elInput)=>{
  className.forEach(el => {
    el.volume = elInput.value / 100
  }); 
}

volumeChange = ()=>{
  volumeChangeInput.forEach((elInput, num) => {
    elInput.addEventListener('mousedown', ()=>{inputMouseDown = true})
    elInput.addEventListener('mousemove', ()=>{
      if (inputMouseDown == true) {
        volumeChangeStyle[num].style.width = elInput.value + '%'
        if (num == 0){audioChangeByValue(musicAudioClass, elInput)}
        else{audioChangeByValue(sfxAudioClass, elInput)}
      }
    })
    elInput.addEventListener('mouseup', ()=>{inputMouseDown = false})
  });
}

var isBahrMemes = false

bahrMemesFunc = ()=>{
  if(!isBahrMemes){
    bahrMemes.innerText = 'BAHR MEMES (ON)'
    isBahrMemes = true
  }
  else{
    bahrMemes.innerText = 'BAHR MEMES (OFF)'
    isBahrMemes = false
  }
}

volumeChange()

pointsGet = (pts)=>{
  let pointChecker = 0
  ptsCounter.classList.add('dead')
  ptsCounterCont.classList.add('pointsGet')
  let pointsCounter = setInterval(() => {
    pointChecker += 1
    points += 1
    ptsCounter.innerHTML = `${points}pts`
    if(pointChecker >= pts){
      clearInterval(pointsCounter)
      ptsCounter.classList.remove('dead')
      ptsCounterCont.classList.remove('pointsGet')
    }
  }, 10);
}

levelNameChapter = ()=>{
  levelChapterAudio.play()
  levelStartCutscene.style.display = 'flex'
  console.log(levelStartCutscene.style.display);
  screenFadeInChapter.classList.add('fadeInAnim')
  let char = 0
  setTimeout(() => {
    let chapterNameAnim = setInterval(() => {
      if (char < chapterNameChar.length) {      
        chapterNameChar[char].style.visibility = 'visible'
        chapterNameChar[char].style.animation = 'levelChapterNameText 1.5s linear forwards'
        char += 1
      }
      else{
        clearInterval(chapterNameAnim)
      }
    }, 200);
  }, 1500);
  setTimeout(() => {
    screenFadeOut[1].classList.add('fadeOutAnim')
    setTimeout(() => {
      levelStartCutscene.style.display = 'none'
      levelChapterAudio.pause()
    }, 2000);
  }, 7000);
}

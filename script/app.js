/* map transform with key down */

let mapTranslateX = 20
let mapTranslateY = -400
let transformStart = false

map_transform = (Y , X) =>{
    mapTranslateY += Y
    mapTranslateX += X
    mapLevel.style.transform = `scale(1.3) translate(${mapTranslateX}px , ${mapTranslateY}px)`
}

let wallkSteps = 20;

/* key down fuctions */

wallsRun = (newLeft , newBottom , newRight , newTop ) =>{
    for(a of wallsPosInfo){
        let wallsLeft = a.wallLeftPos
        let wallsBottom = a.wallBottomPos
        let wallsRight = a.wallRightPos
        let wallsTop = a.wallTopPos

        if(
            newLeft <= wallsRight &&
            newRight >= wallsLeft &&
            newTop >= wallsBottom &&
            newBottom <= wallsTop
        ){
            console.log(mapWalls[a.id])
            return true
        }
    }
    return false
}

movePlayer = (py , px , ty , tx) =>{
    let posY = playerBottomPos + py
    let posX = playerLeftPos + px
    let posR = posX + playerWidth
    let posT = posY + playerHeight

    if(!wallsRun(posX , posY , posR , posT)){
    playerBottomPos = posY
    playerLeftPos = posX
    playerRightPos = posR
    playerTopPos = posT

    map_transform(ty , tx) 
    }
}

keyDown_w = () =>{
    movePlayer(wallkSteps , 0 , wallkSteps , 0)
    if(!transformStart){
        mapTranslateY = -550
        transformStart = true
    }
}

keyDown_s = () =>{
    movePlayer(-wallkSteps , 0 , -wallkSteps , 0)
}

keyDown_d = () =>{
    movePlayer(0 , wallkSteps , 0 , -wallkSteps)
}

keyDown_a = () =>{
    movePlayer(0 , -wallkSteps , 0 , wallkSteps)
}

/* key down call for move fuction */

player_move = (e) =>{
    if(e.key.toLowerCase() == 'w' || e.key.toLowerCase() == 'ص') keyDown_w()
    if(e.key.toLowerCase() == 's' || e.key.toLowerCase() == 'س') keyDown_s()
    if(e.key.toLowerCase() == 'd' || e.key.toLowerCase() == 'ی') keyDown_d()
    if(e.key.toLowerCase() == 'a' || e.key.toLowerCase() == 'ش') keyDown_a()

    playerOne.style.bottom = playerBottomPos + "px";
    playerOne.style.left = playerLeftPos + "px";
}

/* key down event listener */

document.addEventListener('keydown' , (e)=>{
    player_move(e)
})

/* start game with click in menu btn */

startGameClick = () =>{
    mainMenu.classList.add('displayeNone')
    mapLevel.classList.remove('displayeNone')
}

document.addEventListener('mousemove' , (e)=>{
    let mouseCoordsX = e.pageX - 25
    let mouseCoordsY = e.pageY - 25
    crosshair.style.display = "block"
    crosshair.style.left = mouseCoordsX + 'px'
    crosshair.style.top = mouseCoordsY + 'px'

})
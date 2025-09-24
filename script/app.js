/* map transform with key down */

let mapTranslateX = 20
let mapTranslateY = -400
let transformStart = false

map_transform_w = () =>{
    if(!transformStart){
        mapTranslateY = -550
        transformStart = true
    }
    mapTranslateY += wallkSteps
    mapLevel.style.transform = `scale(1.3) translate(${mapTranslateX}px , ${mapTranslateY}px)`
}

map_transform_s = () =>{
    mapTranslateY -= wallkSteps
    mapLevel.style.transform = `scale(1.3) translate(${mapTranslateX}px , ${mapTranslateY}px)`
}

map_transform_d = () =>{
    mapTranslateX -= wallkSteps
    mapLevel.style.transform = `scale(1.3) translate(${mapTranslateX}px , ${mapTranslateY}px)`
}

map_transform_a = () =>{
    mapTranslateX += wallkSteps
    mapLevel.style.transform = `scale(1.3) translate(${mapTranslateX}px , ${mapTranslateY}px)`
}


/* wallking functions */

let wallkSteps = 25;

wall_key_w = () =>{
    playerBottomPos += wallkSteps
    map_transform_w()
}

wall_key_s = () =>{
    playerRightPos = playerLeftPos + playerWidth

    if((wallRight >= playerLeftPos && playerLeftPos > wallLeftPos) 
    || (wallLeftPos <= playerRightPos && playerRightPos < wallRight)){

        if(!(playerBottomPos <= wallTopPos && playerBottomPos > wallBottomPos)){
            playerBottomPos -= wallkSteps
            map_transform_s()
        }
    }
    else{
        playerBottomPos -= wallkSteps
        map_transform_s()
    }
}

wall_key_d = () =>{
    playerRightPos = playerLeftPos + playerWidth

    if(wallLeftPos <= playerRightPos && playerRightPos < wallRight){

        if(!(playerBottomPos >= wallBottomPos && playerBottomPos < wallTopPos)){
            playerLeftPos += wallkSteps
            map_transform_d()
        }
    }
    else{
        playerLeftPos += wallkSteps
        map_transform_d()
    }
}

wall_key_a = () =>{
    if(wallRight >= playerLeftPos && playerLeftPos > wallLeftPos){

        if(!(playerBottomPos >= wallBottomPos && playerBottomPos < wallTopPos)){
            playerLeftPos -= wallkSteps
            map_transform_a()
        }
    }
    else{
        playerLeftPos -= wallkSteps
        map_transform_a()
    }
}

/* key down fuctions */

keyDown_w = () =>{
    wall_key_w()
}

keyDown_s = () =>{
    wall_key_s()
}

keyDown_d = () =>{
    wall_key_d()
}

keyDown_a = () =>{
    wall_key_a()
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



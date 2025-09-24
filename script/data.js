 const playerOne = document.querySelector(".levelOne .player");
 const wall1 = document.querySelector(".levelOne .wall1");
const mapLevel = document.querySelector(".levelOne");

 let playerBottomPos = parseInt(getComputedStyle(playerOne).bottom);
 let playerLeftPos = parseInt(getComputedStyle(playerOne).left);
 let playerHeight = parseInt(getComputedStyle(playerOne).height);
 let playerWidth = parseInt(getComputedStyle(playerOne).width);
 let playerRightPos = playerLeftPos + playerWidth
 
 let wallBottomPos = parseInt(getComputedStyle(wall1).bottom);
 let wallLeftPos = parseInt(getComputedStyle(wall1).left);
 let wallheight = parseInt(getComputedStyle(wall1).height);
 let wallwidth = parseInt(getComputedStyle(wall1).width);
 let wallTopPos = wallBottomPos + wallheight
 let wallRight = wallLeftPos + wallwidth
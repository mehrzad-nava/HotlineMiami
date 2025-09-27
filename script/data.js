const playerOne = document.querySelector(".levelOne .player");
const mapWalls = document.querySelectorAll(".levelOne .mapWalls");
const mapLevel = document.querySelector(".levelOne");
const mainMenu = document.querySelector(".mainMenu");
const crosshair = document.querySelector(".crosshair")

let playerBottomPos = parseInt(getComputedStyle(playerOne).bottom);
let playerLeftPos = parseInt(getComputedStyle(playerOne).left);
let playerHeight = parseInt(getComputedStyle(playerOne).height);
let playerWidth = parseInt(getComputedStyle(playerOne).width);
let playerRightPos = playerLeftPos + playerWidth;
let playerTopPos = playerBottomPos + playerHeight;

wallsPosInfo = [];

for (i = 0; i < mapWalls.length; i++) {
  wallsPosInfo.push({
    id: i,
    wallBottomPos: parseInt(getComputedStyle(mapWalls[i]).bottom),
    wallLeftPos: parseInt(getComputedStyle(mapWalls[i]).left),
    wallheight: parseInt(getComputedStyle(mapWalls[i]).height),
    wallwidth: parseInt(getComputedStyle(mapWalls[i]).width),
    wallTopPos:
      parseInt(getComputedStyle(mapWalls[i]).bottom) +
      parseInt(getComputedStyle(mapWalls[i]).height),
    wallRightPos:
      parseInt(getComputedStyle(mapWalls[i]).left) +
      parseInt(getComputedStyle(mapWalls[i]).width),
  });
}

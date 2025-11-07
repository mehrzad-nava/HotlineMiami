const levelOne = document.querySelector(".levelOne")
const levelOneWrapper = document.querySelector(".levelOneWrapper")
const playerOne = document.querySelector(".levelOne .player");
const playerBody = document.querySelector(".levelOne .player .playerBody");
const playerLegs = document.querySelector(".levelOne .player .playerLegs");
const playerWalk = document.querySelector(".levelOne .player .playerWalk");
const mapWalls = document.querySelectorAll(".levelOne .mapWalls");
const levelRoom = document.querySelectorAll(".levelOne .levelRoom");
const enemies = document.querySelectorAll(".levelOne .enemies");
const enemyBody = document.querySelectorAll(".levelOne .enemies .enemyBody");
const enemyLegs = document.querySelectorAll(".levelOne .enemies .enemyLegs");
const bloodPool = document.querySelectorAll(".levelOne .enemies .bloodPool");
const mapLevel = document.querySelector(".levelOne");
const mainMenu = document.querySelector(".mainMenu");
const menuText = document.querySelector(".menu");
const menuCredits = document.querySelector(".menuCredits");
const creditsMenu = document.querySelector(".creditsMenu");
const overlayVHS = document.querySelector(".overlayVHS");
const screenFadeIn = document.querySelector(".levelOneWrapper .screenFadeIn")
const crosshair = document.querySelector(".crosshair")
const bloodScreen = document.querySelector('.bloodScreen')
const playerHeal = document.querySelector(".playerDamage .playerHeal")

let playerBottomPos = parseInt(getComputedStyle(playerOne).bottom);
let playerLeftPos = parseInt(getComputedStyle(playerOne).left);
let playerHeight = parseInt(getComputedStyle(playerOne).height);
let playerWidth = parseInt(getComputedStyle(playerOne).width);
let playerRightPos = playerLeftPos + playerWidth;
let playerTopPos = playerBottomPos + playerHeight;

wallsPosInfo = [];
roomsPosInfo = [];
enemiesPosInfo = [];

enemiesClassInfo = ['gymRoom' , 'bathRoom' , 'tvRoom' , 'cokeRoom' , 'kitchenRoom'];

infoPushToJson = (json , domClass) =>{
  for (i = 0; i < domClass.length; i++) {
    json.push({
      id: i,
      wallBottomPos: parseInt(getComputedStyle(domClass[i]).bottom),
      wallLeftPos: parseInt(getComputedStyle(domClass[i]).left),
      wallheight: parseInt(getComputedStyle(domClass[i]).height),
      wallwidth: parseInt(getComputedStyle(domClass[i]).width),
      wallTopPos:
        parseInt(getComputedStyle(domClass[i]).bottom) +
        parseInt(getComputedStyle(domClass[i]).height),
      wallRightPos:
        parseInt(getComputedStyle(domClass[i]).left) +
        parseInt(getComputedStyle(domClass[i]).width),
    });
  }
}

infoPushToJson(wallsPosInfo , mapWalls)
infoPushToJson(roomsPosInfo , levelRoom)
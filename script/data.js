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
const gameStartMenu = document.querySelector('.gameStage .gameStartMenu')

var playerBottomPos = parseInt(getComputedStyle(playerOne).bottom);
var playerLeftPos = parseInt(getComputedStyle(playerOne).left);
var playerHeight = parseInt(getComputedStyle(playerOne).height);
var playerWidth = parseInt(getComputedStyle(playerOne).width);
var playerRightPos = playerLeftPos + playerWidth;
var playerTopPos = playerBottomPos + playerHeight;

wallsPosInfo = [];
roomsPosInfo = [];
enemiesPosInfo = [];

weaponDropInfo = [];
weaponLocDrop = [];

enemiesClassInfo = ['gymRoom' , 'bathRoom' , 'tvRoom' , 'cokeRoom' , 'kitchenRoom'];
enemiesHave = ['haveBat' , 'haveCnife' , 'haveGun']

infoPushToJson = (json , domClass) =>{
  for (i = 0; i < domClass.length; i++) {
    json.push({
      id: i,
      BottomPos: parseInt(getComputedStyle(domClass[i]).bottom),
      LeftPos: parseInt(getComputedStyle(domClass[i]).left),
      height: parseInt(getComputedStyle(domClass[i]).height),
      width: parseInt(getComputedStyle(domClass[i]).width),
      TopPos:
        parseInt(getComputedStyle(domClass[i]).bottom) +
        parseInt(getComputedStyle(domClass[i]).height),
      RightPos:
        parseInt(getComputedStyle(domClass[i]).left) +
        parseInt(getComputedStyle(domClass[i]).width),
    });
  }
}

infoPushToJson(wallsPosInfo , mapWalls)
infoPushToJson(roomsPosInfo , levelRoom)

var wallkSteps = 10;
var timeMove = 25;
var mapTranslateX = 20;
var mapTranslateY = -500;
var transformStart = false;

var animAttack = false

var w_key_down = false;
var s_key_down = false;
var d_key_down = false;
var a_key_down = false;

var w_interval;
var s_interval;
var d_interval;
var a_interval;

var rotatePlayer = 90

var roomDivList = false
var playerInRoom = false

var weaponId = 0

var shotInterval = false
var bulletIntervalName

var shotInterval = false
var bulletoCllision
var bullletMiss
var weaponDroped
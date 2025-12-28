const levelOne = document.querySelector(".levelOne")
const levelOneWrapper = document.querySelector(".levelOneWrapper")
const playerBody = document.querySelector(".levelOne .player .playerBody");
const playerLegs = document.querySelector(".levelOne .player .playerLegs");
const playerWalk = document.querySelector(".levelOne .player .playerWalk");
const bloodPool = document.querySelectorAll(".levelOne .enemies .bloodPool");
const mainMenu = document.querySelector(".mainMenu");
const menuText = document.querySelector(".menu");
const menuCredits = document.querySelector(".menuCredits");
const creditsMenu = document.querySelector(".creditsMenu");
const optionsMenu = document.querySelector(".optionsMenu");
const controlsMenu = document.querySelector(".controlsMenu");
const overlayVHS = document.querySelector(".overlayVHS");
const screenFadeInLevel = document.querySelector(".levelOneWrapper .screenFadeInLevel")
const screenFadeInChapter = document.querySelector(".levelStartCutscene .screenFadeInChapter")
const screenFadeOut = document.querySelectorAll(".screenFadeOut")
const crosshair = document.querySelector(".crosshair")
const bloodScreen = document.querySelector('.bloodScreen')
const playerHeal = document.querySelector(".playerDamage .playerHeal")
const gameStartMenu = document.querySelector('.gameStage .gameStartMenu')
const volumeChangeInput = document.querySelectorAll('.inputCont input')
const volumeChangeStyle = document.querySelectorAll('.inputCont .volumeSlider')
const musicAudioClass = document.querySelectorAll('.musicAudioClass')
const sfxAudioClass = document.querySelectorAll('.sfxAudioClass')
const bahrMemes = document.querySelector('.bahrMemes')
const ptsCounter = document.querySelector('.ptsCounter');
const ptsCounterCont = document.querySelector('.ptsCounterCont');
const restartCont = document.querySelector('.restartCont');
const AllEnim = document.querySelectorAll(".enemies")
const chapterNameChar = document.querySelectorAll('.levelStartCutscene span')
const levelStartCutscene = document.querySelector('.levelStartCutscene');

retLevelNumber = () =>{
  if(levelOneWrapper.classList.contains('isLevelOne')) return 0
  if(levelOneWrapper.classList.contains('isLevelTwo')) return 1
}

const mapLevel = [
  document.querySelector(".levelOne"),
  document.querySelector(".levelTwo")
]


const playerOne = [
  document.querySelector(".levelOne .player"),
  document.querySelector(".levelTwo .player"),
];

const enemies = [
  document.querySelectorAll(".levelOne .enemies"),
  document.querySelectorAll(".levelTwo .enemies")
]


const mapWalls = [
  document.querySelectorAll(".levelOne .mapWalls"),
  document.querySelectorAll(".levelTwo .mapWalls")
]

const levelRoom = [
  document.querySelectorAll(".levelOne .levelRoom"),
  document.querySelectorAll(".levelTwo .levelRoom")
]

var playerHeight = parseInt(getComputedStyle(playerOne[0]).height);
var playerWidth = parseInt(getComputedStyle(playerOne[0]).width);

var playerPosInLevels = []

for(let i = 0 ; i < playerOne.length ; i++){
  playerPosInLevels.push(
    {
      playerLeftPos : parseInt(getComputedStyle(playerOne[i]).left) ,
      playerBottomPos : parseInt(getComputedStyle(playerOne[i]).bottom),
      playerRightPos : parseInt(getComputedStyle(playerOne[i]).left) + playerWidth,
      playerTopPos : parseInt(getComputedStyle(playerOne[i]).bottom) + playerHeight
    }
  )
}

levelTranslatePos = [
  {mapTranslateX : 20  , mapTranslateY : -700 , transformStart : false},
  {mapTranslateX : 20  , mapTranslateY : 300 , transformStart : false},
]

wallsPosInfo = [[],[]];
roomsPosInfo = [[],[]];

weaponDropInfo = [];
weaponLocDrop = [];

enemiesClassInfo = [
  ['gymRoom' , 'bathRoom' , 'tvRoom' , 'cokeRoom' , 'kitchenRoom' , 'stairs'],
  ['weedRoom' , 'bedRoom' , 'arcadeRoom' , 'bathRoom2' , 'stairs']
];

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

infoPushToJson(wallsPosInfo[0] , mapWalls[0])
infoPushToJson(wallsPosInfo[1] , mapWalls[1])

infoPushToJson(roomsPosInfo[0] , levelRoom[0])
infoPushToJson(roomsPosInfo[1] , levelRoom[1])

var wallkSteps = 10;
var timeMove = 25;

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

var inputMouseDown = false
var changeFloorVar = true;
var weaponClassName = false;

var classListRoom ;

var points = 0


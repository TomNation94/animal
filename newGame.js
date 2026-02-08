//CLASSES

class Animal {
    constructor(name, rarity, region, strength, defence, endurance, agility, type, attacks, img = '') {
      this.name = name;
      this.rarity = rarity;
      this.region = region;
      this.strength = strength;
      this.defence = defence
      this.endurance = endurance;
      this.agility = agility;
      
      this.type = type;
      this.attacks = attacks;
      this.img = img;
      this.level = 3;
      this.maxHP = 200 + (this.level * 100) + (this.endurance * 50); // Base HP formula
      this.currentHP = this.maxHP; // Start at full HP
      
      
      this.xp = 0;
      this.nextlvlAt = 100;
      this.skillPoints = 0;
    }
}

//ANIMALS
const animals = {
    parrot: new Animal('Parrot', 1, 'starter',2, 3, 5, 10, 'bird', [{name: 'Peck', damage: 50}, {name: 'Wing Attack', damage: 100}, {name: 'Block', damage: 0}], 'ngAnimals/aParrot.svg'),
    dog: new Animal('Dog', 1, 'starter', 1000, 2, 5, 3, 'mammal', [{name: 'Scratch', damage: 50}, { name: 'Bite', damage: 100}, {name: 'Block', damage: 0}], 'ngAnimals/aDog.svg'),
    turtle: new Animal('Turtle', 1, 'starter', 2, 10, 5, 3, 'reptile', [{name: 'Scratch', damage: 50}, {name: 'Bite', damage: 100}, {name: 'Block', damage: 0}], 'ngAnimals/aTurtle.svg'),
    //Asia
    snowLeopard: new Animal ('Snow Leopard', 3, 'asia', 20, 8, 2, 10, 'mammal', [ {name: 'Bone Crusher', damage: 250}, {name: 'Throat Clamp', damage: 300}, {name: 'Block', damage: 0}], 'ngAnimals/asSnowLeopard.svg'),
    
    goldenJackal: new Animal ('Golden Jackal', 2, 'asia', 10, 2, 3, 15, 'mammal', [{name: 'Takedown', damage: 150}, {name: 'Maul', damage: 200}, {name: 'Block', damage: 0}], 'ngAnimals/asGoldenJackal.svg'),
    panda : new Animal ('Panda', 2, 'asia', 10, 10, 9, 5, 'mammal', [{name: 'Takedown', damage: 150}, {name: 'Maul', damage: 200}, {name: 'Block', damage: 0}], 'ngAnimals/asPanda.svg'),
   
    redPanda: new Animal('Red Panda', 1, 'asia', 5, 2, 10, 3, 'mammal', [{name: 'Scratch', damage: 50}, {name: 'Bite', damage: 100}, {name: 'Block', damage: 0}], 'ngAnimals/asRedPanda.svg'),
    pangolin: new Animal ('Pangolin', 1, 'asia', 5, 8, 10, 3, 'mammal',[{name: 'Scratch', damage: 50}, {name: 'Bite', damage: 100}, {name: 'Block', damage: 0}], 'ngAnimals/asPangolin.svg'), 

    redHeadedVulture: new Animal ('Red-Headed Vulture', 3, 'asia', 10, 8, 8, 16, 'bird',[{name: 'Talon Frenzy', damage: 250}, {name: 'Skull Peck', damage: 300}, {name: 'Block', damage: 0}], 'ngAnimals/asRedHeadedVulture.svg'), 
    eurasianEagleOwl: new Animal ('Eurasian Eagle Owl', 3, 'asia', 8, 8, 8, 18, 'bird',[{name: 'Talon Frenzy', damage: 250}, {name: 'Skull Peck', damage: 300}, {name: 'Block', damage: 0}], 'ngAnimals/asEurasianEagleOwl.svg'), 
    
    flamingo: new Animal ('Flamingo', 2, 'asia', 8, 2, 5, 15, 'bird',[{name: 'Wing Slash', damage: 150}, {name: 'Bone Peck', damage: 200}, {name: 'Block', damage: 0}], 'ngAnimals/asFlamingo.svg'), 
    sarusCrane: new Animal ('Sarus Crane', 2, 'asia', 10, 2, 5, 13, 'bird',[{name: 'Wing Slash', damage: 150}, {name: 'Bone Peck', damage: 200}, {name: 'Block', damage: 0}], 'ngAnimals/asSarusCrane.svg'), 
    
    goldenPheasant: new Animal('Golden Pheasant', 1, 'asia',2, 2, 2, 14, 'bird', [{name: 'Peck', damage: 50}, {name: 'Wing Attack', damage: 100}, {name: 'Block', damage: 0}], 'ngAnimals/asGoldenPheasant.svg'),
    blueThroatedBeeEater: new Animal('Blue-Throated Bee-Eater', 1, 'asia',2, 4, 2, 12, 'bird', [{name: 'Peck', damage: 50}, {name: 'Wing Attack', damage: 100}, {name: 'Block', damage: 0}], 'ngAnimals/asBlueThroatedBeeEater.svg'),
   
    gharial: new Animal ('Gharial', 3, 'asia', 12, 12, 8, 10, 'reptile',[{name: 'Armor Rush', damage: 250}, {name: 'Skull Crack', damage: 300}, {name: 'Block', damage: 0}], 'ngAnimals/.asGharial.svg'), 
    kingKobra: new Animal ('King Kobra', 3, 'asia', 15, 5, 5, 15, 'reptile',[{name: 'Venmon Spray', damage: 250}, {name: 'Death Venmon', damage: 300}, {name: 'Block', damage: 0}], 'ngAnimals/asKingKobar.svg'), 
    
    pitViper: new Animal ('Pit Viper', 2, 'asia', 11, 5, 5, 11, 'reptile',[{name: 'Lunge Bite', damage: 150}, {name: 'Venom Fang', damage: 200}, {name: 'Block', damage: 0}], 'ngAnimals/asPitViper.svg'), 
    pondTurtle: new Animal ('Pond Turtle', 2, 'asia', 5, 13, 10, 2, 'reptile',[{name: 'Claw Rush', damage: 150}, {name: 'Snap Down', damage: 200}, {name: 'Block', damage: 0}], 'ngAnimals/asPondTurtle.svg'), 
    
    chineseCaveGeko: new Animal('Chinese Cave Geko', 1, 'asia',4, 3, 3, 10, 'reptile', [{name: 'Scratch', damage: 50}, {name: 'Bite', damage: 100}, {name: 'Block', damage: 0}], 'ngAnimals/asChineseCaveGeko.svg'),
    giantSalamander: new Animal('Giant Salamander', 1, 'asia',3, 7, 3, 7, 'reptile', [{name: 'Scratch', damage: 50}, {name: 'Bite', damage: 100}, {name: 'Block', damage: 0}], 'ngAnimals/asGiantSalamander.svg'),
   
};

class Item {
    constructor(name, img, cost) {
      this.name = name;
      this.img = img;
      this.cost = cost;
      this.amount = 0;

    }
}
 const items = {
    trap: new Item ('Trap', 'iTrap.svg', 100),
    firstAid: new Item ('First Aid', 'iFirstAid.svg', 200),
    bandage: new Item ('Bandage', 'iBandage.svg', 100),
    lvlUp: new Item ('Lvl Up', 'iLvlUp.svg', 1000),
    xpUp: new Item ('Xp Up', 'iXpUp.svg', 200),
    strUp: new Item ('Str Up', 'iStrUp.svg', 100),
    defUp: new Item ('Def Up', 'iDefUp.svg', 100),
    endUp: new Item ('End Up', 'iEndUp.svg', 100),
    agiUp: new Item ('Agi Up', 'iAgiUp.svg', 100),
 }

function handleButtonClick (event) {
    const buttonText = event.target.textContent;
    console.log('Button clicked:', event.target.textContent);
    switch (buttonText){
        case 'startButton':
            pickStarter();
            break;
        
    //starterScreen
        case 'pickParrot':
            addParrot();
            asia();
            as1.style.display='block';
            break;
        case 'pickDog':
            addDog();
            asia();
            as1.style.display='block';

            break;
        case 'pickTurtle':
            addTurtle();
            asia();
            as1.style.display='block';

            break;

    //Menus
        
        case 'Menu':
            displayMenuMenu()
            break;
        
        case 'Player':
            displayPlayerMenu()
            break;

        case 'Animals':
            displayAnimalsMenu()
            break;

        case 'Bag':
            displayBagMenu()
            break;

    // Attacks
    case 'Block':
        myAttack = 'Block';
        myDamage = 0;
        endMyTurn();
        break;

    case 'Scratch':
        myAttack = 'Scratch';
        myDamage = (50 + (ownedAnimals[0].strength * 5) - (choosenEnemy.defence * 5)) * typeAdvantage;
        choosenEnemy.currentHP -= myDamage;
        endMyTurn()
        break;
    
    case 'Bite':
        myAttack = 'Bite';
        myDamage = (50 + (ownedAnimals[0].strength * 5) - (choosenEnemy.defence * 5)) * typeAdvantage;
        choosenEnemy.currentHP -= myDamage;
        endMyTurn()
        break;
        
    case 'Takedown':
        myAttack = 'Takedown';
        myDamage = (150 + (ownedAnimals[0].strength * 5) - (choosenEnemy.defence * 5)) * typeAdvantage;
        choosenEnemy.currentHP -= myDamage;
        endMyTurn()
        break;
        
    case 'Maul':
        myAttack = 'Maul';
        myDamage = (200 + (ownedAnimals[0].strength * 5) - (choosenEnemy.defence * 5)) * typeAdvantage;
        choosenEnemy.currentHP -= myDamage;
        endMyTurn()
        break;
        
    case 'Bone Crusher':
        myAttack = 'Bone Crusher';
        myDamage = (250 + (ownedAnimals[0].strength * 5) - (choosenEnemy.defence * 5)) * typeAdvantage;
        choosenEnemy.currentHP -= myDamage;
        endMyTurn()
        break;
        
    case 'Throat Clamp':
        myAttack = 'Throat Clamp';
        myDamage = (300 + (ownedAnimals[0].strength * 5) - (choosenEnemy.defence * 5)) * typeAdvantage;
        choosenEnemy.currentHP -= myDamage;
        endMyTurn()
        break;
    
    case 'Peck':
        myAttack = 'Peck';
        myDamage = (50 + (ownedAnimals[0].strength * 5) - (choosenEnemy.defence * 5)) * typeAdvantage;
        choosenEnemy.currentHP -= myDamage;
        endMyTurn()
        break;
    
    case 'Wing Attack':
        myAttack = 'Wing Attack';
        myDamage = (100 + (ownedAnimals[0].strength * 5) - (choosenEnemy.defence * 5)) * typeAdvantage;
        choosenEnemy.currentHP -= myDamage;
        endMyTurn()
        break;

    //Items!!!!!!!!!!!!!!!!

    case 'Buy Str Up':
        ownedItems.push(items.strUp);
        shopScreen.style.display= 'none';


    case 'Trap':
       catchAttempt()
       break;
    }         
}







//NAVBAR
const sideBar = document.getElementById('sideBar')
document.addEventListener("DOMContentLoaded", function () {
    document.querySelector(".sideBar").addEventListener("click", handleButtonClick);

});

const menuMenu = document.getElementById("menuMenu");
const playerMenu = document.getElementById("playerMenu");
const animalsMenu = document.getElementById("animalsMenu");
const bagMenu = document.getElementById("bagMenu");





//gets ids and adds event listener to Aniamls display in bag
document.addEventListener("click", e => {
  if (e.target.id.startsWith("displayAnimal")) {
    ownedAnimals.push(ownedAnimals.shift());
    updateAnimals();
  }
});


const animalConditions1 = document.getElementById('animalConditions1')
const animalConditions2 = document.getElementById('animalConditions2')
const animalConditions3 = document.getElementById('animalConditions3')
const animalConditions4 = document.getElementById('animalConditions4')
const animalConditions5 = document.getElementById('animalConditions5')
const animalConditions6 = document.getElementById('animalConditions6')

const animalStats1 = document.getElementById('animalStats1')
const animalStats2 = document.getElementById('animalStats2')
const animalStats3 = document.getElementById('animalStats3')
const animalStats4 = document.getElementById('animalStats4')
const animalStats5 = document.getElementById('animalStats5')
const animalStats6 = document.getElementById('animalStats6')

const str1 = document.getElementById('str1');
const def1 = document.getElementById('def1');
const end1 = document.getElementById('end1');
const agi1 = document.getElementById('agi1');

const str2 = document.getElementById('str2');
const def2 = document.getElementById('def2');
const end2 = document.getElementById('end2');
const agi2 = document.getElementById('agi2');

const str3 = document.getElementById('str3');
const def3 = document.getElementById('def3');
const end3 = document.getElementById('end3');
const agi3 = document.getElementById('agi3');

const str4 = document.getElementById('str4');
const def4 = document.getElementById('def4');
const end4 = document.getElementById('end4');
const agi4 = document.getElementById('agi4');

const str5 = document.getElementById('str5');
const def5 = document.getElementById('def5');
const end5 = document.getElementById('end5');
const agi5 = document.getElementById('agi5');

const str6 = document.getElementById('str6');
const def6 = document.getElementById('def6');
const end6 = document.getElementById('end6');
const agi6 = document.getElementById('agi6');

const addButtons = [
  str1, def1, end1, agi1,
  str2, def2, end2, agi2,
  str3, def3, end3, agi3,
  str4, def4, end4, agi4,
  str5, def5, end5, agi5,
  str6, def6, end6, agi6
];

addButtons.forEach(button => {
  button.addEventListener('click', () => {
    addSkillPoint(button);
  });
});



//SCREENS!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!


const background = document.getElementById('background')
//StarterScreen
const starterScreen = document.getElementById('starterScreen')
const start = document.getElementById('startButton');
start.addEventListener('click', handleButtonClick);

const pickParrot = document.getElementById('pickParrot');
const pickDog = document.getElementById('pickDog');
const pickTurtle = document.getElementById('pickTurtle');

pickParrot.addEventListener('click', handleButtonClick);
pickDog.addEventListener('click', handleButtonClick);
pickTurtle.addEventListener('click', handleButtonClick);

const shopScreen = document.getElementById('shopScreen');
const prizeScreen = document.getElementById('prizeScreen');
const prizeButton = document.getElementById('prizeButton');
prizeButton.addEventListener('click', prizeClaim);

//Game Screen Buttons
const shopItem1 = document.getElementById('shopItem1');
const shopItem2 = document.getElementById('shopItem2');
const shopItem3 = document.getElementById('shopItem3');
const shopItem4 = document.getElementById('shopItem4');
const shopItem5 = document.getElementById('shopItem5');
const shopItem6 = document.getElementById('shopItem6');

shopItem1.addEventListener('click', handleButtonClick);
shopItem2.addEventListener('click', handleButtonClick);
shopItem3.addEventListener('click', handleButtonClick);
shopItem4.addEventListener('click', handleButtonClick);
shopItem5.addEventListener('click', handleButtonClick);
shopItem6.addEventListener('click', handleButtonClick);

function addItem() {
    shopScreen.style.display= 'none';
}

//Battle SCREEN
const myAnimal = document.getElementById('myAnimal');
const myStats1 = document.getElementById('myStats1');
const myStats2 = document.getElementById('myStats2');
const oppAnimal = document.getElementById('oppAnimal')
const oppStats1 = document.getElementById('oppStats1');
const oppStats2 = document.getElementById('oppStats2')
const battleText = document.getElementById('battleText')

//Gameover Screen
const gameOverScreen = document.getElementById('gameOverScreen')

// Battle Screen
const battleScreen = document.getElementById('battleScreen');
const controls = document.getElementById('controls');

const battleButton = document.getElementById('battleButton');
battleButton.addEventListener("click", battlePanel)

const battleButtonF = document.getElementById('battleButtonF')

const myAttack1 = document.getElementById('myAttack1');
const myAttack2 = document.getElementById('myAttack2');
const myAttack3 = document.getElementById('myAttack3');
myAttack1.addEventListener('click', handleButtonClick);
myAttack2.addEventListener('click', handleButtonClick);
myAttack3.addEventListener('click', handleButtonClick);

const bagButton = document.getElementById('bagButton');
bagButton.addEventListener('click', bagPanel);


//Bag Button
const bagButtonF = document.getElementById('bagButtonF');

const bBG1 =document.getElementById('bBG1')
const bBG2 =document.getElementById('bBG2')
const bBG3 =document.getElementById('bBG3')
const bBG4 =document.getElementById('bBG4')
const bBG5 =document.getElementById('bBG5')
const bBG6 =document.getElementById('bBG6')

const bB1 =document.getElementById('bB1')
const bB2 =document.getElementById('bB2')
const bB3 =document.getElementById('bB3')
const bB4 =document.getElementById('bB4')
const bB5 =document.getElementById('bB5')
const bB6 =document.getElementById('bB6')

bB1.addEventListener('click', handleButtonClick);
bB2.addEventListener('click', handleButtonClick);
bB3.addEventListener('click', handleButtonClick);
bB4.addEventListener('click', handleButtonClick);
bB5.addEventListener('click', handleButtonClick);
bB6.addEventListener('click', handleButtonClick);


const bT1 =document.getElementById('bT1')
const bT2 =document.getElementById('bT2')
const bT3 =document.getElementById('bT3')
const bT4 =document.getElementById('bT4')
const bT5 =document.getElementById('bT5')
const bT6 =document.getElementById('bT6')









const animalButton = document.getElementById('animalButton');
animalButton.addEventListener('click', animalsPanel);
const animalsButtonF = document.getElementById('animalsButtonF');
const bA1 = document.getElementById('bA1');
const bA2 = document.getElementById('bA2');
const bA3 = document.getElementById('bA3');
const bA4 = document.getElementById('bA4');
const bA5 = document.getElementById('bA5');
const bA6 = document.getElementById('bA6');

function moveIndexToFront(arr, index) {
  if (index < 0 || index >= arr.length) return;
  const [item] = arr.splice(index, 1);
  arr.unshift(item);

    myAnimal.style.backgroundImage = `url('${ownedAnimals[0].img}')`;
    myAnimal.style.backgroundSize = 'contain';
    myAnimal.style.backgroundRepeat = 'no-repeat';
    myAnimal.style.backgroundPosition = 'center';
    checkType();
    animalsPanel();
    animalsPanel();
}

bA2.addEventListener('click', () => {
  moveIndexToFront(ownedAnimals, 1);
});

bA3.addEventListener('click', () => {
  moveIndexToFront(ownedAnimals, 2);
});





//LEVEL BUTTONS


//ASIA
const asiaButtons = document.getElementById('asiaButtons');

const as1 = document.getElementById('as1');
as1.addEventListener("click", as1f);
const as2 = document.getElementById('as2');
as2.addEventListener("click", as2f);
const as3 = document.getElementById('as3');
as3.addEventListener("click", as3f);
const as4 = document.getElementById('as4');
as4.addEventListener("click", as4f);
const as5 = document.getElementById('as5');
as5.addEventListener("click", as5f);
const as6 = document.getElementById('as6');
as6.addEventListener("click", as6f);
const as7 = document.getElementById('as7');
as7.addEventListener("click", as7f);
const as8 = document.getElementById('as8');
as8.addEventListener("click", as8f);
const as9 = document.getElementById('as9');
as9.addEventListener("click", as9f);
const as10 = document.getElementById('as10');
as10.addEventListener("click", as10f);
const as11 = document.getElementById('as11');
as11.addEventListener("click", as11f);
const as12 = document.getElementById('as12');
as12.addEventListener("click", as12f);
const as13 = document.getElementById('as13');
as13.addEventListener("click", as13f);
const as14 = document.getElementById('as14');
as14.addEventListener("click", as14f);
const as15 = document.getElementById('as15');
as15.addEventListener("click", as15f);
const as16 = document.getElementById('as16');
as16.addEventListener("click", as16f);
const as17 = document.getElementById('as17');
as17.addEventListener("click", as17f);
const as18 = document.getElementById('as18');
as18.addEventListener("click", as18f);
const as19 = document.getElementById('as19');
as19.addEventListener("click", as19f);
const as20 = document.getElementById('as20');
as20.addEventListener("click", as20f);



function as1f() {
    startFight();
    as1.style.display='none';
    as2.style.display='block';
    as3.style.display='block';
    as4.style.display='block';
}
function as2f() {
    shop();
    as2.style.display='none';
    as3.style.display='none';
    as4.style.display='none';
    as5.style.display='block';
    as6.style.display='block';
    
}
function as3f() {
    startFight();
    as2.style.display='none';
    as3.style.display='none';
    as4.style.display='none';
    as6.style.display='block';
    
}
function as4f() {
    randomEvent();
    as2.style.display='none';
    as3.style.display='none';
    as4.style.display='none';
    as7.style.display='block';

}
function as5f() {
    randomEvent();
    as5.style.display='none';
    as6.style.display='none';
    as8.style.display='block';
    
}
function as6f() {
    randomEvent();
    as6.style.display='none';
    as9.style.display='block';
}
function as7f() {
    prize();
    as7.style.display='none';
    as9.style.display='block';
    as10.style.display='block';

    
}
function as8f() {
    startFight();
    as8.style.display='none';
    as11.style.display='block';
}
function as9f() {
    shop();
    as9.style.display='none';
    as12.style.display='block';
    as13.style.display='block';

    
}
function as10f() {
    randomEvent();
    as9.style.display='none';
    as10.style.display='none';
    as13.style.display='block';
    
}
function as11f() {
    randomEvent();
    as11.style.display='none';
    as14.style.display='block';
    
}
function as12f() {
    prize();
    as12.style.display='none';
    as13.style.display='none';
    as14.style.display='block';
    as15.style.display='block';

    
}
function as13f() {
    startFight();
    as13.style.display='none';
    as16.style.display='block';
}
function as14f() {
    prize();
    as14.style.display='none';
    as17.style.display='block';

    
}
function as15f() {
    randomEvent();
    as14.style.display='none';
    as15.style.display='none';
    as18.style.display='block';
    
}
function as16f() {
    shop();
    as16.style.display='none';
    as19.style.display='block';
    
}
function as17f() {
    startFight();
    as17.style.display='none';
    as20.style.display='block';

    
}
function as18f() {
    startFight();
    as18.style.display='none';
    as20.style.display='block';
    
}
function as19f() {
    startFight();
    as19.style.display='none';
    as20.style.display='block';
    
}
function as20f() {
    
}





//Animal Side Menu Display

function updateAnimals () {

    displayAnimal1.style.backgroundImage = `url('${ownedAnimals[0].img}')`;
    displayAnimal1.style.width = '100%';
    displayAnimal1.style.height = '100%'; 
    displayAnimal1.style.backgroundSize = 'contain';
    displayAnimal1.style.backgroundRepeat = 'no-repeat';
    displayAnimal1.style.backgroundPosition = 'center';
    animalConditions1.innerText = `${ownedAnimals[0].name}\nHP: ${ownedAnimals[0].currentHP}\nLvl: ${ownedAnimals[0].level}\nXp: ${ownedAnimals[0].xp}`
    animalStats1.innerText = `Strength: ${ownedAnimals[0].strength}\nDefence: ${ownedAnimals[0].defence}\nEndurance: ${ownedAnimals[0].endurance}\nAgility: ${ownedAnimals[0].agility}\nSkill Points: ${ownedAnimals[0].skillPoints}`

    displayAnimal2.style.backgroundImage = `url('${ownedAnimals[1].img}')`;
    displayAnimal2.style.width = '100%';
    displayAnimal2.style.height = '100%'; 
    displayAnimal2.style.backgroundSize = 'contain';
    displayAnimal2.style.backgroundRepeat = 'no-repeat';
    displayAnimal2.style.backgroundPosition = 'center';
    animalConditions2.innerText = `${ownedAnimals[1].name}\nHP: ${ownedAnimals[1].currentHP}\nLvl: ${ownedAnimals[1].level}\nXp: ${ownedAnimals[1].xp}`
    animalStats2.innerText = `Strength: ${ownedAnimals[1].strength}\nDefence: ${ownedAnimals[1].defence}\nEndurance: ${ownedAnimals[1].endurance}\nAgility: ${ownedAnimals[1].agility}\nSkill Points: ${ownedAnimals[1].skillPoints}`

    displayAnimal3.style.backgroundImage = `url('${ownedAnimals[2].img}')`;
    displayAnimal3.style.width = '100%';
    displayAnimal3.style.height = '100%'; 
    displayAnimal3.style.backgroundSize = 'contain';
    displayAnimal3.style.backgroundRepeat = 'no-repeat';
    displayAnimal3.style.backgroundPosition = 'center';
    animalConditions3.innerText = `${ownedAnimals[2].name}\nHP: ${ownedAnimals[2].currentHP}\nLvl: ${ownedAnimals[2].level}\nXp: ${ownedAnimals[2].xp}`
    animalStats3.innerText = `Strength: ${ownedAnimals[2].strength}\nDefence: ${ownedAnimals[2].defence}\nEndurance: ${ownedAnimals[2].endurance}\nAgility: ${ownedAnimals[2].agility}\nSkill Points: ${ownedAnimals[2].skillPoints}`

    displayAnimal4.style.backgroundImage = `url('${ownedAnimals[3].img}')`;
    displayAnimal4.style.width = '100%';
    displayAnimal4.style.height = '100%'; 
    displayAnimal4.style.backgroundSize = 'contain';
    displayAnimal4.style.backgroundRepeat = 'no-repeat';
    displayAnimal4.style.backgroundPosition = 'center';
    animalConditions4.innerText = `${ownedAnimals[3].name}\nHP: ${ownedAnimals[3].currentHP}\nLvl: ${ownedAnimals[3].level}\nXp: ${ownedAnimals[3].xp}`
    animalStats4.innerText = `Strength: ${ownedAnimals[3].strength}\nDefence: ${ownedAnimals[3].defence}\nEndurance: ${ownedAnimals[3].endurance}\nAgility: ${ownedAnimals[3].agility}\nSkill Points: ${ownedAnimals[3].skillPoints}`

    displayAnimal5.style.backgroundImage = `url('${ownedAnimals[4].img}')`;
    displayAnimal5.style.width = '100%';
    displayAnimal5.style.height = '100%'; 
    displayAnimal5.style.backgroundSize = 'contain';
    displayAnimal5.style.backgroundRepeat = 'no-repeat';
    displayAnimal5.style.backgroundPosition = 'center';
    animalConditions5.innerText = `${ownedAnimals[4].name}\nHP: ${ownedAnimals[4].currentHP}\nLvl: ${ownedAnimals[4].level}\nXp: ${ownedAnimals[4].xp}`
    animalStats5.innerText = `Strength: ${ownedAnimals[4].strength}\nDefence: ${ownedAnimals[4].defence}\nEndurance: ${ownedAnimals[4].endurance}\nAgility: ${ownedAnimals[4].agility}\nSkill Points: ${ownedAnimals[4].skillPoints}`
   
    displayAnimal6.style.backgroundImage = `url('${ownedAnimals[5].img}')`;
    displayAnimal6.style.width = '100%';
    displayAnimal6.style.height = '100%'; 
    displayAnimal6.style.backgroundSize = 'contain';
    displayAnimal6.style.backgroundRepeat = 'no-repeat';
    displayAnimal6.style.backgroundPosition = 'center';
    animalConditions6.innerText = `${ownedAnimals[5].name}\nHP: ${ownedAnimals[5].currentHP}\nLvl: ${ownedAnimals[5].level}\nXp: ${ownedAnimals[5].xp}`
    animalStats6.innerText = `Strength: ${ownedAnimals[5].strength}\nDefence: ${ownedAnimals[5].defence}\nEndurance: ${ownedAnimals[5].endurance}\nAgility: ${ownedAnimals[5].agility}\nSkill Points: ${ownedAnimals[5].skillPoints}`

}
















//LEVEL CHANGE FUNCTION
function asia() {
    currentLevel = 'asia';

    starterScreen.style.display = 'none';
    
    background.style.transform = 'translateX(30px)';
    sideBar.style.display = 'grid';
    
    background.src = 'mapAsia.svg';
    background.style.backgroundSize = 'cover'; 
    background.style.backgroundPosition = 'center';

    asiaButtons.style.display='block';
}





























//PLAYER INFO
let ownedAnimals = [];

let ownedMoney = 1000;
let ownedItems = [];
ownedItems.push(items.trap);
ownedItems[0].amount = ownedItems[0].amount + 5;
ownedItems.push(items.firstAid);
ownedItems[0].amount = ownedItems[0].amount + 5;


let currentLevel = '';

//OWNED ANIMAL ATTACKS

let ownedAnimalsAttacks = [];





//NAVBAR!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!
function displayMenuMenu() {
    playerMenu.style.display='none';
    animalsMenu.style.display = 'none';
    bagMenu.style.display = 'none';

    if (!menuMenu.style.display) {
        menuMenu.style.display = 'none';
    }
    menuMenu.style.display = (menuMenu.style.display === 'none') ? 'flex' : 'none';
}

function displayPlayerMenu() {
    menuMenu.style.display='none';
    animalsMenu.style.display = 'none';
    bagMenu.style.display = 'none';
    if (!playerMenu.style.display) {
        playerMenu.style.display = 'none';
    }
    playerMenu.style.display = (playerMenu.style.display === 'none') ? 'flex' : 'none';
}

function displayAnimalsMenu() {
    menuMenu.style.display = 'none';
    playerMenu.style.display='none';
    bagMenu.style.display = 'none';
    if (!animalsMenu.style.display) {
        animalsMenu.style.display = 'none';
    }
    animalsMenu.style.display = (animalsMenu.style.display === 'none') ? 'grid' : 'none';

    updateAnimals()
}

function displayBagMenu() {
    menuMenu.style.display = 'none';
    playerMenu.style.display='none';
    animalsMenu.style.display = 'none';
    if (!bagMenu.style.display) {
        bagMenu.style.display = 'none';
    }
    bagMenu.style.display = (bagMenu.style.display === 'none') ? 'flex' : 'none';
}


//SCREENS!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!

//StarterScreen
function pickStarter () {
    start.style.display ='none';
    starterScreen.style.display = 'grid';

    background.src = 'starterBG.svg';

    pickParrot.style.backgroundImage = `url('${animals.parrot.img}')`;
    pickParrot.style.width = '100%';
    pickParrot.style.height = '100%'; 
    pickParrot.style.backgroundSize = 'contain';
    pickParrot.style.backgroundRepeat = 'no-repeat';
    pickParrot.style.backgroundPosition = 'center';

    pickDog.style.backgroundImage = `url('${animals.dog.img}')`;
    pickDog.style.width = '100%';
    pickDog.style.height = '100%'; 
    pickDog.style.backgroundSize = 'contain';
    pickDog.style.backgroundRepeat = 'no-repeat';
    pickDog.style.backgroundPosition = 'center';

    pickTurtle.style.backgroundImage = `url('${animals.turtle.img}')`;
    pickTurtle.style.width = '100%';
    pickTurtle.style.height = '100%'; 
    pickTurtle.style.backgroundSize = 'contain';
    pickTurtle.style.backgroundRepeat = 'no-repeat';
    pickTurtle.style.backgroundPosition = 'center';
}

function addParrot (){
    ownedAnimals.push(animals.parrot);

}

function addDog (){
    ownedAnimals.push(animals.dog);

}

function addTurtle (){
    ownedAnimals.push(animals.turtle);

}


//PrizeScreen
function prize(){
    prizeScreen.style.display='flex';
}

function prizeClaim() {
    prizeScreen.style.display='none';
}

function randomEvent() {
    let num= Math.floor(Math.random()*3);
    if(num===0) {
        startFight();
    } else if(num===1){
        shop();
    } else {
        prize();
    }
}





//BATTLES!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!



//BattleControls
function toggleButtons(enabled) {
    myAttack1.disabled = !enabled;
    myAttack2.disabled = !enabled;
    myAttack3.disabled = !enabled;
}

//111111111111111111111

function battlePanel() {
    const isHidden = getComputedStyle(battleButtonF).display === 'none';
    if (isHidden) {
        battleButtonF.style.display = 'grid';
        bagButtonF.style.display = 'none';
        animalsButtonF.style.display = 'none';
        myAttack1.innerText = ownedAnimals[0].attacks[0].name;
        myAttack2.innerText = ownedAnimals[0].attacks[1].name;
        myAttack3.innerText = ownedAnimals[0].attacks[2].name;
    } else {
        battleButtonF.style.display = 'none';
    }
}

//2222222222222222222222222222222222
function bagPanel() {
    const isHidden = getComputedStyle(bagButtonF).display === 'none';
    if (isHidden) {
        bagButtonF.style.display = 'grid';
        battleButtonF.style.display = 'none';
        animalsButtonF.style.display = 'none';
        if (ownedItems.length > 0) {
            bB1.innerText = ownedItems[0].name;
            bBG1.style.backgroundImage = `url('${ownedItems[0].img}')`;
            bT1.innerText = `X${ownedItems[0].amount}`;
            bB2.innerText = ownedItems[1].name;
            bBG2.style.backgroundImage = `url('${ownedItems[1].img}')`;
            bT2.innerText = `X${ownedItems[1].amount}`;
            bB3.innerText = ownedItems[2].name;
            bBG3.style.backgroundImage = `url('${ownedItems[2].img}')`;
            bT3.innerText = `X${ownedItems[2].amount}`;
            bB4.innerText = ownedItems[3].name;
            bBG4.style.backgroundImage = `url('${ownedItems[3].img}')`;
            bT4.innerText = `X${ownedItems[3].amount}`;
            bB5.innerText = ownedItems[4].name;
            bBG5.style.backgroundImage = `url('${ownedItems[4].img}')`;
            bT5.innerText = `X${ownedItems[4].amount}`;
            bB6.innerText = ownedItems[5].name;
            bBG6.style.backgroundImage = `url('${ownedItems[5].img}')`;
            bT6.innerText = `X${ownedItems[5].amount}`;

            console.log(ownedItems)                                                        
        }
    } else {
        bagButtonF.style.display = 'none';
    }
}

//3333333333333333333333333333333333
function animalsPanel() {
    const isHidden = getComputedStyle(animalsButtonF).display === 'none';
    if (isHidden) {
        animalsButtonF.style.display = 'grid';
        battleButtonF.style.display = 'none';
        bagButtonF.style.display = 'none';


        bA1.style.backgroundImage = `url('${ownedAnimals[0].img}')`;
        bA1.style.width = '100%';
        bA1.style.height = '100%'; 
        bA1.style.backgroundSize = 'contain';
        bA1.style.backgroundRepeat = 'no-repeat';
        bA1.style.backgroundPosition = 'center';

        bA2.style.backgroundImage = `url('${ownedAnimals[1].img}')`;
        bA2.style.width = '100%';
        bA2.style.height = '100%'; 
        bA2.style.backgroundSize = 'contain';
        bA2.style.backgroundRepeat = 'no-repeat';
        bA2.style.backgroundPosition = 'center';

        bA3.style.backgroundImage = `url('${ownedAnimals[2].img}')`;
        bA3.style.width = '100%';
        bA3.style.height = '100%'; 
        bA3.style.backgroundSize = 'contain';
        bA3.style.backgroundRepeat = 'no-repeat';
        bA3.style.backgroundPosition = 'center';

        bA4.style.backgroundImage = `url('${ownedAnimals[3].img}')`;
        bA4.style.width = '100%';
        bA4.style.height = '100%'; 
        bA4.style.backgroundSize = 'contain';
        bA4.style.backgroundRepeat = 'no-repeat';
        bA4.style.backgroundPosition = 'center';

        bA5.style.backgroundImage = `url('${ownedAnimals[4].img}')`;
        bA5.style.width = '100%';
        bA5.style.height = '100%'; 
        bA5.style.backgroundSize = 'contain';
        bA5.style.backgroundRepeat = 'no-repeat';
        bA5.style.backgroundPosition = 'center';

        bA6.style.backgroundImage = `url('${ownedAnimals[5].img}')`;
        bA6.style.width = '100%';
        bA6.style.height = '100%'; 
        bA6.style.backgroundSize = 'contain';
        bA6.style.backgroundRepeat = 'no-repeat'
        bA6.style.backgroundPosition = 'center';

    } else {
        animalsButtonF.style.display = 'none';
    }
}


//ShopScreen!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!


function shop(){
    shopScreen.style.display='block';
    fillShop();
}



let shopItems = [];
function fillShop(count = 6) {
  const itemArray = Object.values(items);
  shopItems = []; // clear shop FIRST

  for (let i = 0; i < count; i++) {
    const randomIndex = Math.floor(Math.random() * itemArray.length);
    shopItems.push(itemArray[randomIndex]);
  }

  // apply item image
  for (let i = 0; i < shopItems.length; i++) {
    const shopItem = document.getElementById(`shopItem${i + 1}`);

    if (!shopItem || !shopItems[i]) continue;

    shopItem.style.backgroundImage = `url(${shopItems[i].img})`;
    shopItem.style.backgroundSize = 'contain';
    shopItem.style.backgroundRepeat = 'no-repeat';
    shopItem.style.backgroundPosition = 'center';
    shopItem.innerText = "Buy "+shopItems[i].name;
  }
}

//BattleScreen
let choosenEnemy= '';
let myAttack = '';
let myDamage = 0;
let oppDamage = 0;
let typeAdvantage = 1;
let oppTotalStats = 0;
function startFight() {
    sideBar.style.display = 'none';
    asiaButtons.style.display='none';
    battleScreen.style.display='block';

    myAnimal.style.backgroundImage = `url('${ownedAnimals[0].img}')`;
    myAnimal.style.backgroundSize = 'contain';
    myAnimal.style.backgroundRepeat = 'no-repeat';
    myAnimal.style.backgroundPosition = 'center';
    

    choosenEnemy = chooseRandomAsianAnimal();
    oppAnimal.style.backgroundImage = `url('${choosenEnemy.img}')`;
    oppAnimal.style.backgroundSize = 'contain';
    oppAnimal.style.backgroundRepeat = 'no-repeat';
    oppAnimal.style.backgroundPosition = 'center';
    oppAnimal.style.transform = 'scaleX(-1)';
    oppStats1.innerText = `Name: ${choosenEnemy.name}\nHealth: ${choosenEnemy.currentHP}\nLevel: ${choosenEnemy.level}\nRarity: ${choosenEnemy.rarity}`;
    oppStats2.innerText = `Strength: ${choosenEnemy.strength}\nDefence: ${choosenEnemy.defence}\nEndurance: ${choosenEnemy.endurance}\nAgility: ${choosenEnemy.agility}`

    
    //check type
    checkType();
    //Test console.log
    battleText.innerText = `Leave notes here!!`
    toggleButtons(false);

    if (ownedAnimals[0].agility > choosenEnemy.agility) {
        myTurn();
    } else {
        oppTurn();
    }
}

function chooseRandomAsianAnimal() {
  const num = Math.floor(Math.random() * 10) + 1;
  const asianAnimals = Object.values(animals).filter(
    animal => animal.region === 'asia'
  );

  let eligibleAnimals;
  if (num <= 2) {
    eligibleAnimals = asianAnimals.filter(a => a.rarity === 1);
  } else if (num <= 6) {
    eligibleAnimals = asianAnimals.filter(a => a.rarity === 1 || a.rarity === 2);
  } else {
    eligibleAnimals = asianAnimals;
  }

  const chosen = eligibleAnimals[Math.floor(Math.random() * eligibleAnimals.length)];

  oppTotalStats =
    Number(chosen.strength ?? 0) +
    Number(chosen.defence ?? 0) +
    Number(chosen.endurance ?? 0) +
    Number(chosen.agility ?? 0);

  return {
    ...chosen,
    currentHP: chosen.maxHP
  };
}


function myTurn() {
    toggleButtons(true); 
}

function endMyTurn() {
    toggleButtons(false);
    oppStats1.innerText = `Name: ${choosenEnemy.name}\nHealth: ${choosenEnemy.currentHP}\nLevel: ${choosenEnemy.level}\nRarity: ${choosenEnemy.rarity}`;
    battleText.innerText = `${ownedAnimals[0].name} used ${myAttack} dealing ${myDamage}`;
    setTimeout(() => {
        oppTurn();
    }, 1500);
}

function oppTurn() {
    if(choosenEnemy.currentHP <= 0) {   //win condition
        ownedAnimals[0].xp = ownedAnimals[0].xp + (oppTotalStats * choosenEnemy.level);
        lvlUp();
        battleScreen.style.display= 'none';
        sideBar.style.display = 'grid';
        if(currentLevel === 'asia') {
            asia();
        }       
    } else {         //opponent pick attack                                       
        const randomAttack = choosenEnemy.attacks[Math.floor(Math.random() * choosenEnemy.attacks.length)];
        const enemyAttackName = randomAttack.name;
        if (enemyAttackName === 'Block') {   //check if block
            ownedAnimals[0].currentHP -= 0;//change this fro block effect
            battleText.innerText= `${choosenEnemy.name} used ${enemyAttackName} dealing ${0} `;
        } else {         //opponent attack    
        const enemyAttackDamage = randomAttack.damage + (choosenEnemy.strength * 10) - (ownedAnimals[0].defence * 10);
        ownedAnimals[0].currentHP -= enemyAttackDamage;
        battleText.innerText= `${choosenEnemy.name} used ${enemyAttackName} dealing ${enemyAttackDamage} `
        }
        
        myStats1.innerText = `Name: ${ownedAnimals[0].name}\nHealth: ${ownedAnimals[0].currentHP}\nLevel: ${ownedAnimals[0].level}\nXP: ${ownedAnimals[0].xp}\nAdvantage: ${typeAdvantage}`;
        myStats2.innerText = `Strength: ${ownedAnimals[0].strength}\nDefence: ${ownedAnimals[0].defence}\nEndurance: ${ownedAnimals[0].endurance}\nAgility: ${ownedAnimals[0].agility}`;
        if(ownedAnimals[0].currentHP <= 0) {  //Aniaml Dies
            if (ownedAnimals.length >= 2) {
                ownedAnimals.shift();
                myAnimal.style.backgroundImage = `url('${ownedAnimals[0].img}')`;

                if(ownedAnimals[0].type === 'mammal' && choosenEnemy.type === 'bird' || ownedAnimals[0].type === 'bird' && choosenEnemy.type === 'reptile' || ownedAnimals[0].type === 'reptile' && choosenEnemy.type === 'mammal') {
                    typeAdvantage =1.25;
                } else if (ownedAnimals[0].type === 'mammal' && choosenEnemy.type === 'reptile' || ownedAnimals[0].type === 'bird' && choosenEnemy.type === 'mammal' || ownedAnimals[0].type ==='reptile' && choosenEnemy.type === 'bird') {
                    typeAdvantage = 0.75; 
                } else {
                    typeAdvantage = 1;
                }

            myStats1.innerText = `Name: ${ownedAnimals[0].name}\nHealth: ${ownedAnimals[0].currentHP}\nLevel: ${ownedAnimals[0].level}\nXP: ${ownedAnimals[0].xp}\nAdvantage: ${typeAdvantage}`;

                toggleButtons(true); 

            } else {
            gameOver();
            }
        } else {
            myTurn();
        }
    }
}


    function checkType () {
    if(ownedAnimals[0].type === 'mammal' && choosenEnemy.type === 'bird' || ownedAnimals[0].type === 'bird' && choosenEnemy.type === 'reptile' || ownedAnimals[0].type === 'reptile' && choosenEnemy.type === 'mammal') {
        typeAdvantage =1.25;
    } else if (ownedAnimals[0].type === 'mammal' && choosenEnemy.type === 'reptile' || ownedAnimals[0].type === 'bird' && choosenEnemy.type === 'mammal' || ownedAnimals[0].type ==='reptile' && choosenEnemy.type === 'bird') {
        typeAdvantage = 0.75; 
    } else {
        typeAdvantage = 1;
    }
    myStats1.innerText = `Name: ${ownedAnimals[0].name}\nHealth: ${ownedAnimals[0].currentHP}\nLevel: ${ownedAnimals[0].level}\nXP: ${ownedAnimals[0].xp}\nAdvantage: ${typeAdvantage}`;
    }


function gameOver() {   
    gameOverScreen.style.display='block';
    battleButtonF.style.display='none';
}



//FIX THIS$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$
function bI1F () {
    if(bII1.style.display.background === 'iTrap.svg') {
        catchAttempt();
    }
}

function catchAttempt () {


    const index = ownedItems.indexOf(items.trap);
       

    if (ownedItems[index].amount > 0) {
       ownedItems[index].amount -= 1;
       bT1.textContent = ownedItems[index].amount;
       
       let catchChance = 100 - oppTotalStats;
       let num = Math.random()* 100;

        if ((catchChance) > num) {
            ownedAnimals.push(choosenEnemy);

            battleText.innerText = `You caught ${choosenEnemy.name}`;
            
            setTimeout(() => {
                battleScreen.style.display= 'none';       
                if(currentLevel === 'asia') {        
                    asia();
                }    
               }, 1500);
        } else {
           battleText.innerText = `You missed ${choosenEnemy.name}`;

           
               setTimeout(() => {
                    oppTurn();
               }, 1500);
    }
    } else {
        battleText.innerText=`You have no traps`
    }
}


function lvlUp () {
    if (ownedAnimals[0].xp > ownedAnimals[0].nextlvlAt) {
        ownedAnimals[0].level++;
        ownedAnimals[0].xp = ownedAnimals[0].xp - ownedAnimals[0].nextlvlAt;
        ownedAnimals[0].nextlvlAt = ownedAnimals[0].nextlvlAt + (ownedAnimals[0].nextlvlAt * 0.3)
        
        ownedAnimals[0].skillPoints++;
    }

}

function addSkillPoint (button) {
    


    let idStart = button.id.charAt(0);
    let idEnd = button.id.charAt(button.id.length - 1);
    let value = Number(idEnd) - 1;

    

    if (ownedAnimals[value].skillPoints >= 1) {

    if (idStart === 's') {
        ownedAnimals[value].strength++;
    } else if (idStart === 'd') {
        ownedAnimals[value].defence++;
    } else if (idStart === 'e') {
        ownedAnimals[value].endurance++;
        ownedAnimals[value].currentHP = ownedAnimals[value].currentHP + 50;
    } else if (idStart === 'a') {
        ownedAnimals[value].agility++;
    }
    ownedAnimals[value].skillPoints--;
    updateAnimals();
    
    }
}
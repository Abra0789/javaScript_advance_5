//amar get element by id ba query selector use korbo ta nirvor kore amra kono element ke select korte chai, jodi element er id thake tahole get element by id use korbo, ar jodi class name thake tahole query selector use korbo, ar jodi tag name thake tahole query selector all use korbo.


const textElm = document.getElementById("text");

const words = [
  "Hey there!",
  "I'm Abrar Galib",
  "A Mern Stack Developer",
  "Feel free to explore my projects and skills.",
  "Let's connect and create something amazing together!"
]

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typingSpeed = 150;
const deletingSpeed = 80;
const delayBetweenWords = 2000;

//ei code ta ekta typewriter effect create korbe, jekhane words array te thaka word gulo sequentially type hobe, ar porer word type howar age current word ta delete hobe. Ei effect ta create korar jonno setTimeout function use kora hocche, jeta prottek typing ba deleting action er por e next action ke schedule korbe. Ar isDeleting variable use kora hocche check korar jonno je currently typing hochhe kina ba deleting hochhe kina. Ar charIndex variable use kora hocche current word er kon character type hochhe ba delete hochhe ta track korar jonno. Ar wordIndex variable use kora hocche current word er index track korar jonno words array te. 

function typeEffect(){
  const currentWord = words[wordIndex];
  if(isDeleting){
    charIndex--;
}else{
  charIndex++;
}
textElm.textContent =currentWord.substring(0,charIndex);//substring method use kora hocche current word er substring create korar jonno, jekhane 0 theke charIndex porjonto character gulo include kora hobe. Jodi isDeleting true hoy tahole charIndex decrement hobe, ar jodi false hoy tahole charIndex increment hobe, mane typing ba deleting action hobe. Ar textElm er text content update kora hocche current word er substring diye, jate typewriter effect create hoy.
//substring method kono ekta stringt ke kete ane  
console.log(currentWord.substring(0,charIndex));

let speed = isDeleting ? deletingSpeed : typingSpeed;

if(!isDeleting && charIndex === currentWord.length){
  
  isDeleting = true;
}
else if(isDeleting && charIndex === 0){
  isDeleting = false;
  wordIndex = (wordIndex + 1) % words.length;
  speed = delayBetweenWords;


}
setTimeout(typeEffect, speed);


}
typeEffect();

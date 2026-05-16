const projectElm = document.querySelector('.projects .count');//eikhane projects er count element ke select kora hocche
const { target: projectTarget } = projectElm.dataset;//eikhane dataset theke target value ke destructure kore projectTarget variable e assign kora hocche
//distructure holo ekta syntax jeta array ba object theke data ke extract kore alada variable e assign kore dey

projectElm.textContent = 0;//eikhane projectElm er text content ke 0 set kora hocche, mane initially count 0 dekhabe
let projectCount = 0;//eikhane projectCount variable ke 0 diye initialize kora hocche, jeta count up er jonno use hobe

//project elm abong projectCount er moddhe parthokko holo projectElm holo DOM element jeta HTML er projects card er count ke represent kore, ar projectCount holo ekta variable jeta count up er jonno use hobe, mane projectCount er value increment hobe jokhon count up hobe, ar projectElm er text content update hobe projectCount er value diye.

//projectinterval holo ekta variable jeta setInterval function er reference store korbe, jeta prottek 300 milliseconds por e callback function ke execute korbe, jeta count up er jonno use hocche. Jokhon projectTarget er value projectCount er soman hobe, tokhon clearInterval function call kore projectInterval ke clear kora hobe, mane count up stop hoye jabe. Ar jokhon projectTarget er value projectCount er cheye boro thakbe, tokhon projectElm er text content ke projectCount er value diye update kora hobe, ar projectCount ke 1 kore increment kora hobe.

const projectInterval = setInterval(() => {
  if (projectTarget == projectCount) {
    clearInterval(projectInterval);
    return;
  } else {
    projectElm.textContent = projectCount;
  }

  projectCount += 1;
  projectElm.textContent = projectCount;

}, 300);




const userElm = document.querySelector('.users .count');
const { target: userTarget } = userElm.dataset;

userElm.textContent = 0;
let userCount = 0;

const userInterval = setInterval(() => {
  if (userTarget == userCount) {
    clearInterval(userInterval);
    return;
  } else {
    userElm.textContent = userCount;
  }

  userCount += 1;
  userElm.textContent = userCount;

}, 1000);




const revenueElm = document.querySelector('.revenue .count');
const { target: revenueTarget } = revenueElm.dataset;

revenueElm.textContent = "$0";
let revenueCount = 0;

const revenueInterval = setInterval(() => {
  if (revenueTarget == revenueCount) {
    clearInterval(revenueInterval);
    return;
  } else {
    revenueElm.textContent = "$" + revenueCount;
  }

  revenueCount += 1;
  revenueElm.textContent = "$" + revenueCount;

}, 2);




const satisfactionElm = document.querySelector('.satisfaction .count');
const { target: satisfactionTarget } = satisfactionElm.dataset;

satisfactionElm.textContent = "0%";
let satisfactionCount = 0;

const satisfactionInterval = setInterval(() => {
  if (satisfactionTarget == satisfactionCount) {
    clearInterval(satisfactionInterval);
    return;
  } else {
    satisfactionElm.textContent = satisfactionCount + "%";
  }

  satisfactionCount += 1;
  satisfactionElm.textContent = satisfactionCount + "%";

}, 20);
//const countElm = document.querySelector('.count');
//console.log(countElm.dataset);
//console.log(countElm.dataset.target);

//const {target} = countElm.dataset;
//countElm.textContent = target;

//countElm.textContent = 0;
//let countUp = 0;
//const intervalRef = setInterval(() => {
  //if(target==countUp) {
   // clearInterval(intervalRef);
   // return;
  //}else{
  //  countElm.textContent = countUp;
  //}
 // countUp += 1;
 // countElm.textContent = countUp;
//}, 100);



const countElm2 = document.querySelectorAll(".count");

countElm2.forEach(item => {
  const {target,speed} = item.dataset;

item.textContent = 0;
let countUp2 = 0;
const intervalRef2 = setInterval(() => {
  if(target==countUp2) {  
    clearInterval(intervalRef2);
    return;
  }else{
   countUp2 += 1;
   item.textContent = countUp2;
  }
}, speed??300);//nullish coalescing operator diye default value set kora hoyeche, jodi speed na thake tahole 300 ms default hobe.... mane kono variable null or undefined hole default value use kora hobe, ar jodi variable er value thake tahole oi value use kora hobe. Ei khetre jodi data attribute e speed na thake tahole default 300 ms use kora hobe, ar jodi speed thake tahole oi speed use kora hobe.
}); 


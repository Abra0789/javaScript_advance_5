const searchInput = document.getElementById('search');
const listItemsElm = document.querySelectorAll('.list-item');
const noResultEle = document.getElementById('noResults');


//ei project e amra ekta search input field create korbo jar maddhome user list item gulo ke search korte parbe. jokhon user input field e kichu type korbe tokhon amra list item gulo ke check korbo je kono item er text input value er sathe match kore kina. jodi match kore tahole oi item ta display hobe, ar jodi match na kore tahole oi item ta hide hoye jabe. ar jodi kono item match na kore tahole amra ekta "No results found" message display korbo.
searchInput.addEventListener('input', function()//input event listener add korlam search input field e, jokhon user input field e kichu type korbe tokhon ei function ta call hobe
 {
  const searchValue = this.value.toLowerCase();//user input value ke lower case e convert korlam, jate case insensitive search korte pari...intensive mane holo user input value er case jekono hote pare, ar list item er text o jekono case e thakte pare, tai amra duita ke lower case e convert kore compare korbo erpor...jodi user input value er case match kore list item er text er case, tahole oita ke display korbo, ar jodi match na kore tahole oita ke hide korbo...ar jodi kono item match na kore tahole amra "No results found" message display korbo
  let hasResults = false;//ei variable ta use korbo check korar jonno je kono item match kore kina, jodi match kore tahole hasResults ke true kore dibo, ar jodi match na kore tahole hasResults ke false rakhbo...ar sesh e check korbo je hasResults true kina, jodi true hoy tahole "No results found" message hide kore dibo, ar jodi false hoy tahole "No results found" message display kore dibo
  listItemsElm.forEach((item) => //list item gulo ke loop kore check korbo je kono item er text user input value er sathe match kore kina
    {
    const text = item.textContent.toLowerCase()//list item er text ke lower case e convert korlam, jate case insensitive search korte pari...intensive mane holo user input value er case jekono hote pare, ar list item er text o jekono case e thakte pare, tai amra duita ke lower case e convert kore compare korbo erpor...jodi user input value er case match kore list item er text er case, tahole oita ke display korbo, ar jodi match na kore tahole oita ke hide korbo...ar jodi kono item match na kore tahole amra "No results found" message display korbo
    if(text.includes(searchValue))//includes method use kore check korbo je user input value list item er text er modhye ache kina,
      {
      item.style.display = "block"//jodi match kore tahole oi item ta display korbo
      hasResults = true;
    } else {
      item.style.display = "none";//jodi match na kore tahole oi item ta hide korbo
    }
  });
    noResultEle.style.display = hasResults ? "none" : "block";//seshe check korbo je hasResults true kina, jodi true hoy tahole "No results found" message hide kore dibo, ar jodi false hoy tahole "No results found" message display kore dibo
  })
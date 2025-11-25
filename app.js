const base_URL = `https://open.er-api.com/v6/latest/`;
const dropDowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector(" form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");
const modeCon = document.querySelector(".mode-con");
const modeBtn = document.querySelector("#mode-btn");
const body = document.querySelector("body");
let currMode = "light"
modeBtn.addEventListener("click",(modeEvt)=>{
    if(currMode === "light"){
        currMode = "dark";
        body.classList.add("dark");
        body.classList.remove("light");
    } else {
         currMode = "light";
        body.classList.add("light");
        body.classList.remove("dark");
    }
})
for(let select of dropDowns){
for (let currCode in countryList){
    let newOption = document.createElement("option");
    newOption.innerText = currCode;
    newOption.value = currCode;
    if(select.name === "from" && currCode === "USD"){
        newOption.selected = "selected";
    } else if (select.name === "to" && currCode === "INR"){
    newOption.selected = "selected";
}
 select.append(newOption);
}
select.addEventListener("change",(evt)=>{
    updateFlag(evt.target);
})
}

const updateFlag = (element) =>{
    let currCode = element.value
//  console.log(currCode);
let countryCode = countryList[currCode];
let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
let img = element.parentElement.querySelector("img");
img.src = newSrc;
}
btn.addEventListener("click",(evt)=>{
    evt.preventDefault();
   updateExchangeRate();
});
    const updateExchangeRate = async () =>{
      let amount = document.querySelector(" .amount input")
    let amtVal = amount.value;
    if (amtVal === "" || amtVal < 1){
        amtVal = 1;
        amount.value = "1";
        console.log(amtVal);
    }
    // console.log(fromCurr.value,toCurr.value);

      //correct API url correction

    const URL = `${base_URL}${fromCurr.value}`;

           // fetch Data

    try{
let response = await fetch(URL);
    let data = await response.json();

    // Check if the API call was Successful

    if(data.result === "success"){
        let rate = data.rates[toCurr.value];//data.rates{'INR'}
        let finalAmount = amtVal * rate;
        console.log(finalAmount);
        msg.innerText = `${amtVal}${fromCurr.value} = ${finalAmount.toFixed(2)} ${toCurr.value}`
    }else {
            msg.innerText = "Error fetching exchange rates. Please try again.";
        }
    } catch (error) {
        console.error("Fetch failed:", error);
        msg.innerText = "Network error or failed to connect to API.";
    
};
    }
window.addEventListener("load",()=>{
    updateExchangeRate();
})
    
    
    
// })


// const getData = async () => {
//  console.log("getting data...");
//  let response = await fetch(base_URL);
//  console.log(response);
//  let data = await response.json()
//  console.log(data);
// }

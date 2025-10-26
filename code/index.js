const getInput = document.getElementById("inputCity");
const inputBtn=document.getElementById("inputButton");
const temp =document.getElementById("temp");
const todayDay=document.getElementById("todayDay");

(()=>{
    const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const today = new Date().getDay();
    todayDay.innerHTML=dayNames[today];
})();
function getWheaterData(){
    const oras=getInput.value;
    fetch(`https://api.weatherapi.com/v1/current.json?key=b88989ffac9d4c178e7174017252510&q=${oras}&aqi=no
`)
        .then(response =>{
            if(!response.ok){
                throw new Error("We don't find this city");
            }
            return response.json();

        })
        .then(data=>{
            console.log(data)
            temp.innerHTML=data.current.temp_c+" grade";
            if(data.current.is_day){
                document.getElementById("back").style.backgroundImage="url(../img/day.jpg)";
            }else{
                document.getElementById("back").style.backgroundImage="url(../img/night.jpg)";
            }
        })
        .catch(error=>console.error(error));

}
inputBtn.addEventListener("click",getWheaterData);

const getInput = document.getElementById("inputCity");
const inputBtn=document.getElementById("inputButton");
const temp =document.getElementById("temp");
const todayDay=document.getElementById("todayDay");
const searchUser =document.getElementById("findMe");
let url;
let status;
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
            temp.innerHTML=data.current.temp_c+" grade";
            if(data.current.is_day){
                document.getElementById("back").style.backgroundImage="url(../img/day.jpg)";
            }else{
                document.getElementById("back").style.backgroundImage="url(../img/night.jpg)";
            }
            // 1️⃣ Ninsoare (dacă plouă și temperatura ≤ 0°C)
            if (data.current.precip_mm > 0 && data.current.temp_c <= 0) {
                status = "snow";
            }
            // 2️⃣ Plouă (temperatură > 0°C)
            else if (data.current.precip_mm > 0) {
                status = "rain";
            }
            // 3️⃣ Vânt puternic (orice altă vreme dar vânt > 40 km/h)
            else if (data.current.wind_kph > 40) {
                status = "windy";
            }
            // 4️⃣ Înnorat (cloud > 70%)
            else if (data.current.cloud > 70) {
                status = "cloudy";
            }
            // 5️⃣ Soare / cer parțial noros
            else if (data.current.uv > 2 || data.current.short_rad > 100) {
                status = "sun";
            }
            else {
                status = "partlyCloudy";
            }
            statusIcon(status);

        })
        .catch(error=>console.error(error));

}
inputBtn.addEventListener("click",  getWheaterData);
function statusIcon(howAreUp){
    fetch('../icon.json')
        .then(response=>response.json())
        .then(jsonData=>{
        switch (howAreUp){
                case "partlyCloudy":
                    document.getElementById("changeIcon").src=jsonData.partlyCloudy;
                    console.log("normal")
                break;

                case "sun":
                    document.getElementById("changeIcon").src=jsonData.sun;
                    console.log("Este soare")
                break;

                case "cloudy":
                    document.getElementById("changeIcon").src=jsonData.cloudy;
                    console.log("inorat")
                break;

                case "windy":
                    document.getElementById("changeIcon").src=jsonData.windy;
                    console.log("putin vand")
                break;

                case "rain":
                    document.getElementById("changeIcon").src=jsonData.rain;
                    console.log("ploua")
                break;

                case "snow":
                    document.getElementById("changeIcon").src=jsonData.snow;
                    console.log("ninge")
                break;

                default:
                console.log("nu am putut lua datele");

        }
        });
}
async function getOras(){
    try{
        const response =await fetch("https://ipapi.co/json");
        if(!response.ok){
            throw new Error(`Response status: ${response.status}`);
        }
        const result = await response.json();
        getInput.value=result.city;
    } catch (error){
        console.error(error.message);
    }
}
searchUser.addEventListener("click",getOras);


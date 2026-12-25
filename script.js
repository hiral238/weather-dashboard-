const DEFAULT={name:"Godhra",admin1:"Gujarat",country:"India",latitude:22.7788,longitude:73.6143};
let place={...DEFAULT},weatherData=null,unit="c";const $=id=>document.getElementById(id);
const weatherMap={0:["Clear sky","☀"],1:["Mainly clear","🌤"],2:["Partly cloudy","⛅"],3:["Overcast","☁"],45:["Fog","🌫"],48:["Rime fog","🌫"],51:["Light drizzle","🌦"],53:["Drizzle","🌦"],55:["Dense drizzle","🌧"],56:["Freezing drizzle","🌧"],57:["Dense freezing drizzle","🌧"],61:["Slight rain","🌦"],63:["Moderate rain","🌧"],65:["Heavy rain","🌧"],66:["Freezing rain","🌧"],67:["Heavy freezing rain","🌧"],71:["Slight snow","🌨"],73:["Moderate snow","🌨"],75:["Heavy snow","❄"],77:["Snow grains","🌨"],80:["Rain showers","🌦"],81:["Moderate showers","🌧"],82:["Violent showers","⛈"],85:["Snow showers","🌨"],86:["Heavy snow showers","❄"],95:["Thunderstorm","⛈"],96:["Thunderstorm & hail","⛈"],99:["Thunderstorm & hail","⛈"]};
const weather=code=>weatherMap[code]||["Weather conditions","☁"],temp=c=>unit==="c"?Math.round(c):Math.round(c*9/5+32),deg=c=>`${temp(c)}°`;
function windDir(d){return ["N","NE","E","SE","S","SW","W","NW"][Math.round(d/45)%8]}
function uvText(v){return v<3?"Low":v<6?"Moderate":v<8?"High":v<11?"Very high":"Extreme"}
function showError(m){$("errorBox").textContent=m;$("errorBox").hidden=false}
async function loadWeather(){
 $("errorBox").hidden=true;$("updatedAt").textContent="Updating live data…";
 const url=`https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m,wind_direction_10m,wind_gusts_10m&hourly=temperature_2m,precipitation_probability,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,uv_index_max,precipitation_probability_max&timezone=auto&forecast_days=7`;
 try{const res=await fetch(url);if(!res.ok)throw Error("Weather service error. Please try again.");weatherData=await res.json();render();$("updatedAt").textContent=`Updated ${new Date().toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})}`}
 catch(e){showError(e.message||"Could not load weather. Check your internet connection.");$("updatedAt").textContent="Weather unavailable"}
}
function render(){
 const c=weatherData.current,d=weatherData.daily,h=weatherData.hourly,w=weather(c.weather_code);
 $("placeName").textContent=[place.name,place.admin1].filter(Boolean).join(", ");$("countryName").textContent=(place.country||"").toUpperCase();
 $("dateLine").textContent=new Date(c.time).toLocaleString(undefined,{weekday:"long",month:"long",day:"numeric",hour:"numeric",minute:"2-digit"});
 $("temperature").textContent=deg(c.temperature_2m);$("condition").textContent=w[0];$("heroIcon").textContent=w[1];$("feelsLike").textContent=deg(c.apparent_temperature);
 $("highLow").textContent=`H: ${deg(d.temperature_2m_max[0])} / L: ${deg(d.temperature_2m_min[0])}`;
 $("coordinates").textContent=`${Number(place.latitude).toFixed(2)}° N  ${Number(place.longitude).toFixed(2)}° E`;
 $("humidity").innerHTML=`${Math.round(c.relative_humidity_2m)}<small>%</small>`;$("humidityBar").style.width=`${c.relative_humidity_2m}%`;
 $("wind").innerHTML=`${Math.round(c.wind_speed_10m)}<small> km/h</small>`;$("windDirection").textContent=`Direction: ${windDir(c.wind_direction_10m)}`;$("windGust").textContent=`Gusts: ${Math.round(c.wind_gusts_10m)} km/h`;
 $("uv").textContent=d.uv_index_max[0].toFixed(1);$("uvLabel").textContent=uvText(d.uv_index_max[0]);$("rain").innerHTML=`${Number(c.precipitation).toFixed(1)}<small> mm</small>`;
 const start=Math.max(0,h.time.findIndex(t=>t>=c.time));$("rainChance").textContent=`Rain chance: ${h.precipitation_probability[start]??0}%`;
 $("forecastGrid").innerHTML=d.time.map((day,i)=>{let wi=weather(d.weather_code[i]),label=i===0?"Today":new Date(day+"T12:00:00").toLocaleDateString(undefined,{weekday:"short"});return `<article class="day-card"><div class="day-name">${label}</div><div class="day-icon">${wi[1]}</div><div class="day-temps">${deg(d.temperature_2m_max[i])}<span>${deg(d.temperature_2m_min[i])}</span></div><div class="day-rain">☂ ${d.precipitation_probability_max[i]??0}%</div></article>`}).join("");
 $("hourlyStrip").innerHTML=h.time.slice(start,start+12).map((t,j)=>{let i=start+j,wi=weather(h.weather_code[i]),label=j===0?"Now":new Date(t).toLocaleTimeString([],{hour:"numeric"});return `<article class="hour-card"><div class="hour-time">${label}</div><div class="hour-icon">${wi[1]}</div><div class="hour-temp">${deg(h.temperature_2m[i])}</div><div class="hour-rain">☂ ${h.precipitation_probability[i]??0}%</div></article>`}).join("");
}
async function searchCity(q){if(!q.trim())return;$("errorBox").hidden=true;$("updatedAt").textContent="Finding location…";try{let res=await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=1&language=en&format=json`),data=await res.json();if(!data.results?.length)throw Error("City not found. Try another spelling or a nearby major city.");let r=data.results[0];place={name:r.name,admin1:r.admin1||"",country:r.country||"",latitude:r.latitude,longitude:r.longitude};await loadWeather()}catch(e){showError(e.message);$("updatedAt").textContent="Location search failed"}}
$("searchForm").addEventListener("submit",e=>{e.preventDefault();searchCity($("cityInput").value)});
$("locateBtn").addEventListener("click",()=>{if(!navigator.geolocation){showError("Your browser does not support location access.");return}$("updatedAt").textContent="Requesting your location…";navigator.geolocation.getCurrentPosition(async p=>{place={name:"My location",admin1:"",country:"",latitude:p.coords.latitude,longitude:p.coords.longitude};await loadWeather()},()=>{showError("Location permission denied or unavailable. Search for a city instead.");$("updatedAt").textContent="Location unavailable"},{timeout:10000})});
document.querySelectorAll(".unit").forEach(b=>b.addEventListener("click",()=>{if(unit===b.dataset.unit)return;unit=b.dataset.unit;document.querySelector(".unit.active").classList.remove("active");b.classList.add("active");if(weatherData)render()}));
loadWeather();

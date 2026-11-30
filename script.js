const form=document.querySelector("#weather-form"), cityInput=document.querySelector("#city");
const statusEl=document.querySelector("#status"), result=document.querySelector("#result");
const API_KEY="YOUR_API_KEY"; // For learning only. Keep real secrets on a server.
form.addEventListener("submit", async event=>{
  event.preventDefault(); result.replaceChildren(); const city=cityInput.value.trim();
  if(!city)return;
  if(API_KEY==="YOUR_API_KEY"){statusEl.textContent="Add your weather API key in script.js to enable live results.";return;}
  statusEl.textContent="Loading…";
  try{
    const response=await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`);
    if(!response.ok) throw new Error(response.status===404?"City not found.":"Weather service request failed.");
    const data=await response.json();
    result.innerHTML=`<h2>${data.name}</h2><p>${data.weather[0].description}</p><p>${Math.round(data.main.temp)} °C</p>`;
    statusEl.textContent="";
  }catch(error){statusEl.textContent=error.message;}
});
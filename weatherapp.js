
// fetch weather

async function fetchweather(CityName) {

	 const apikey = "b01c5689cd377bd637f7331711ccffe2";
  const apiurl = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${CityName}&appid=${apikey}&units=metric`
  );
  return await apiurl.json();
	
}

// display weather 

function displayweather(result){

	if(result.cod==200){
		document.querySelector("#city").innerText = result.name;
		document.querySelector("#temperature").innerText = result.main.temp + "°C";
		document.querySelector("#description").innerText = result.weather[0].description;
		document.querySelector("#humidity").innerText = result.main.humidity + "% humidity";
		const windSpeedKmh = (result.wind.speed * 3.6).toFixed(1);
        document.querySelector("#windspeed").innerText =
        windSpeedKmh + " km/h wind speed";


		
	}

	else{
		alert("Wrong City");
	}
}


// fetch forecast

async function fetchforecast(cityN) {
  const apiF = "b01c5689cd377bd637f7331711ccffe2";
  const urlforecast = await fetch(
    `https://api.openweathermap.org/data/2.5/forecast?q=${cityN}&appid=${apiF}&units=metric`
  );
  return await urlforecast.json();
}

//get forecast

function displayForecast(forecast) {
  const boxes = document.querySelectorAll(".box1"); 

  const forecastconatiner=document.querySelector(".forecast");

  forecast.list.filter((item, index) => index % 8 === 0).slice(0, 5).forEach((day, index) => {
    const date = new Date(day.dt * 1000);
    const options = { weekday: "short" };
    const dayName = date.toLocaleDateString("en-US", options);

    boxes[index].innerHTML = `
      <p>${dayName}</p>
      <img src="https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png" />
      <p>${day.main.temp_min.toFixed(1)}°C / ${day.main.temp_max.toFixed(1)}°C</p>
    `;
  });

  forecastconatiner.classList.add("show1");
}

//forecast button


document.querySelector("#btn2").addEventListener("click", async () => {
  const city = document.querySelector("input").value.trim();

  if (city) {
    const forecast = await fetchforecast(city); 
    displayForecast(forecast); 
  } else {
    alert("Enter a city first!");
  }
});
//get weather

async function getweather(cityName) {
  try {
    const data = await fetchweather(cityName);
    if (data.cod == 200) {
      displayweather(data);
    } else {
      alert("Wrong City");
    }
  } catch (error) {
    console.log("error fetching data " + error);
  }
}


document.querySelector(".btn").addEventListener("click", () => {
      const city1 = document.querySelector("input").value.trim();
      if (city1) {
        getweather(city1);
      } else {
        alert("Enter city name");
      }
});



    
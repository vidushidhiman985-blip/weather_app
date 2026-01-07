let input = document.getElementById("cityName");
let searchbtn = document.getElementById("searchbtn");
let cityNameElement = document.getElementById("city");
let temp = document.getElementById("temp");
let description = document.getElementById("description");
let humidity = document.getElementById("humidity");
let wind = document.getElementById("wind");
let weatherIcon = document.getElementById("weatherIcon"); // Adjusted the ID to match a more standard naming
let apiinfo = [];

const apicall = async (cityName) => {
  let api = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=3ba0e5eedae49070b51c85ad8c30def0&units=metric`;

  try {
    const response = await fetch(api); // Corrected variable name from 'respone' to 'response'
    const json = await response.json();

    if (json.cod == 404) {
      cityNameElement.textContent = "City Not Found";
      return;
    }

    apiinfo.push(json); // Save API response to array

    cityNameElement.textContent = `Weather in ${json.name}`;
    temp.textContent = `${json.main.temp}°C`;
    description.textContent = json.weather[0].description;
    humidity.textContent = `Humidity: ${json.main.humidity}%`;
    wind.textContent = `Wind Speed: ${json.wind.speed} m/s`;

    // Update weather icon
    weatherIcon.src = `https://openweathermap.org/img/wn/${json.weather[0].icon}@2x.png`;
    weatherIcon.alt = json.weather[0].description;
  } catch (error) {
    console.error("Error fetching data:", error);
  }
};

// Add event listener to button
searchbtn.addEventListener("click", () => {
  let cityName = input.value.trim(); // Removed 'toLowerCase' as cities are case-insensitive
  if (cityName) {
    apicall(cityName);
  } else {
    cityNameElement.textContent = "Please enter a city name.";
  }
});

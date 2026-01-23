// 2f45791688044e90ae6195011260301

// https://api.weatherapi.com/v1/forecast.json?q=cairo&days=3&key=2f45791688044e90ae6195011260301

const searchInput = document.getElementById("findLocation");

searchInput.addEventListener("input", function (e) {
  console.log(e.target.value);
  getWeather(e.target.value);
});

async function getWeather(cityName) {
  if (cityName.length > 1) {
    let response = await fetch(
      `https://api.weatherapi.com/v1/forecast.json?q=${cityName}&days=3&key=2f45791688044e90ae6195011260301`
    );
    // console.log(response)
    let data = await response.json();
    console.log(data);
    displayData(data);
  }
}

function displayData(weatherData) {
  console.log(weatherData.forecast.forecastday);
  let forecastArr = weatherData.forecast.forecastday;
  let weatherCards = "";
  for (let i = 0; i < forecastArr.length; i++) {
    let dayDate = new Date(forecastArr[i].date);
    //  console.log(dayDate);
    let dayDateName = dayDate.toLocaleDateString("en-US", { weekday: "long" });
    let dayDateNum = dayDate.getDate();
    let monthDateName = dayDate.toLocaleDateString("en-US", { month: "long" });
    //  console.log(dayDateName, dayDateNum, monthDateName);

    weatherCards += `<div class=" col-lg-4 col-md-6 mb-4">
              <div
                class="forecast-card ${
                  i == 1 ? "bg-custom-two border-none" : "bg-custom" 
                } ${i== 0 ? "rounded-left rounded-start-3" : "rounded-right rounded-end-3"} text-white h-100"
              >
               <div class=" d-flex ${
                  i == 0 ? "justify-content-between " : "justify-content-center"
                } ">
                  <div class=" forcast-header w-100 d-flex ${i == 0 ? "justify-content-between "  : " justify-content-center "} ${ i == 1 ? "border-none" : "" } ${i== 0 ? "rounded-left" : "rounded-right"}
                ">
                  <div class="color-F-gray" >${dayDateName}</div>
                  <div class="color-F-gray" >${i == 0 ? dayDateNum + " " + monthDateName : ""}</div>
                  </div>
                </div>
                <div class= "color-F-gray ps-3 pt-4 fs-4">${i == 0 ? weatherData.location.name : ""}</div>
                <div class="d-flex flex-column ${
                  i == 0 ? "align-items-start pt-0" : "align-items-center"
                }">
                  <div class=" ${i == 0 ? " bigFont ps-4 " : "order-2 fs-4 fw-semibold"}">
                    <span' id="todayTemp">${
                      forecastArr[i].day.maxtemp_c
                    } </span><sup>o</sup>C
                  </div>
                  <div class="mb-4 fs-5 ${i == 0 ? "d-none" : "d-block order-2 smallFont color-F-gray"}">
                    <span id="todayTemp">${
                      forecastArr[i].day.mintemp_c
                    } </span><sup>o</sup>C
                  </div>

                  <div class="${i == 0 ? "" : "order-1"}">
                    <img
                      src="https:${forecastArr[i].day.condition.icon}"
                      alt=""
                      class="w-100 ${ i == 0 ? 'ps-4' : 'mb-3  mt-3'}"
                    />
                  </div>

                  <div class=" ps-4 fs-4 pb-4 text-primary order-3" id="todayCondition">
                    ${forecastArr[i].day.condition.text}
                  </div>
                </div class= "">${
                  i == 0
                    ? `
                <img
                  src="./images/icon-umberella@2x.png"
                  class=" w-20 ms-4  me-1"
                  alt=""
                /><span class="color-F-gray" id="humidity"> ${weatherData.current.humidity}%</span>
                <img
                  src="./images/icon-wind@2x.png"
                  class="w-20 ms-2 me-1"
                  alt=""
                /><span class="color-F-gray" id="wind-speed"> ${weatherData.current.wind_kph}km/h</span>
                <img
                  src="./images/icon-compass@2x.png"
                  class="w-20 ms-2 me-1"
                  alt=""
                /><span class="color-F-gray" id="wind-dir"> ${weatherData.current.wind_dir}</span>`
                    : ""
                }
              </div>
            </div>
                `;
  }

  document.getElementById("row-data").innerHTML = weatherCards;
}
if (navigator.geolocation) {
  navigator.geolocation.getCurrentPosition(function (position) {
    console.log(position);
    let lat = position.coords.latitude;
    let lon = position.coords.longitude;
    getWeather(`${lat}, ${lon}`);
  });
}

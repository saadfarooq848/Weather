let apikey = "33bf200cd53680bf3d66e822b78e9d89";
let input = document.querySelector(".search__input");
let btn = document.querySelector(".search__btn");
let temp = document.querySelector(".temp");
let Cityname = document.querySelector(".city-name");
let currnetstatus = document.querySelector(".description");

async function weather() {
  let city = input.value;
  if (city === "") return;
  let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apikey}`;
  let current = await fetch(url);
  let data = await current.json();
  if (Number(data.cod) === 404) {
    Cityname.innerHTML = "Please enter valid city name";
    temp.innerHTML = "";
    currnetstatus.innerHTML = "";
  } else {
    Cityname.innerHTML = `City Name: ${city.toUpperCase()}`;
    temp.innerHTML = `Current Temprature: ${await data.main.temp} ` + "°C";
    currnetstatus.innerHTML = `Status: ${data.weather[0].main}`;
  }
  console.log(data);
}

btn.addEventListener("click", async function () {
  await weather();
  input.value = "";
});

input.addEventListener("keydown", async function (event) {
  if (event.key === "Enter") {
    await weather();
    input.value = "";
  }
});

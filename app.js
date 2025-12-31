const express = require("express");
const https = require("https");

const app = express();

app.get("/", function (req, res) {

  const url = "API_KEY_HERE";
https.get(url, function (response) {
  console.log(response.statusCode);

  response.on("data", function (data) {

  const weatherData =  JSON.parse(data)
  const temp = weatherData.main.temp
  const weatherDescription = weatherData.weather[0].description
  const icon = weatherData.weather[0].icon
  const imageURL = "https://openweathermap.org/img/wn/" + icon + "@2x.png"
  res.write("<p>The weather currently is " + weatherDescription + "</p>");
  res.write("<h1>The temperature in London is " + temp + " degrees Celcius.</h1>");
  res.write("<img src=" + imageURL + ">");
  res.send()
})
})

})




app.listen(3000, function () {
  console.log("Server now running on port 3000.");
});

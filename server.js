const express = require('express');
const app = express();
const bodyParser = require('body-parser');
const path = require('path');
const fetch = require('node-fetch');

app.get('/maps-config.js', (req, res) => {
  const key = process.env.GOOGLE_MAPS_BROWSER_API_KEY || '';
  res.type('application/javascript').send('window.BAKERO_GOOGLE_MAPS_API_KEY = ' + JSON.stringify(key) + ';');
});

app.use(express.static('dist/app'));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));


app.use(function(req, res, next) {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Headers", "*");
  next();
});


const appId = process.env.OPENWEATHER_API_KEY;
const googleKey = process.env.GOOGLE_ELEVATION_API_KEY;

app.get("/api/data", (req, res) => {
  if (!appId || !googleKey) {
    return res.status(503).json({ error: 'Weather and elevation credentials are not configured' });
  }
  const {lng, lat} = req.query;

  const weatherDataPromise = fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat || 0}&lon=${lng || 0}&appid=${appId}`).then(res => res.json());
  const elevationDataPromise = fetch(`https://maps.googleapis.com/maps/api/elevation/json?locations=${lat || 0},${lng || 0}&key=${googleKey}`).then(res => res.json());

  Promise.all([weatherDataPromise, elevationDataPromise]).then( data => {
    res.json({
      temp: data[0].main.temp,
      pressure: data[0].main.pressure,
      humidity: data[0].main.humidity,
      elevation: data[1].results[0].elevation,
    })

  })
}) 

app.get('*', (req, res) => {
  res.sendFile(path.resolve('dist/app/index.html'));
});

const PORT = process.env.PORT || 8080;

app.listen(PORT, function () {
  // console.log('Example app listening on port 3000!');
});
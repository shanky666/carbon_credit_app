import axios from 'axios';

const API_KEY =
  'd9342513565c9925c51925df1440f515';

export async function
getWeather() {

  const response =
    await axios.get(

      `https://api.openweathermap.org/data/2.5/weather?q=Bangalore&units=metric&appid=${API_KEY}`
    );

  return response.data;
}
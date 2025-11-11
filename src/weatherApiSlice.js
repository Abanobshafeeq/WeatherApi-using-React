import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from 'axios';

export const featchWeather = createAsyncThunk(
  'weatherApi/fetchWeather',
  async () => {
    console.log('kkkkkkk');
    const source = axios.CancelToken.source();

    const response = await axios.get(
      'https://api.openweathermap.org/data/2.5/weather?lat=30.0444&lon=31.2357&appid=9437c8ed5609a9ba28ce0b8ff9dcd6c1',
      { cancelToken: source.token }
    );
    const responseTemp = Math.round(response.data.main.temp - 273.15);
    const min = Math.round(response.data.main.temp_min - 273.15);
    const max = Math.round(response.data.main.temp_max - 273.15);
    const description = response.data.weather[0].description;
    const responseIconic = response.data.weather[0].icon;

    return {
      number: responseTemp,
      min,
      max,
      description,
      icon: `https://openweathermap.org/img/wn/${responseIconic}@2x.png`,
    };
    console.log(response);
    //   setTemp({
    //     number: responseTemp,
    //     min,
    //     max,
    //     description,
    //     icon: `https://openweathermap.org/img/wn/${responseIconic}@2x.png`,
    //   });
  }
);
const WeatherApiSlice = createSlice({
  name: 'weatherApi',

  initialState: {
    result: 'empty',
    weather: {},
    isLoading: false,
  },

  reducers: {
    chandeResult: (state, action) => {
      state.result = 'changed';
    },
  },

  extraReducers(builder) {
    builder
      .addCase(featchWeather.pending, (state, action) => {
        state.isLoading = true;
      })
      .addCase(featchWeather.fulfilled, (state, action) => {
        state.isLoading = false;
        state.weather = action.payload;
      })
      .addCase(featchWeather.rejected, (state, action) => {
        state.isLoading = false;
        state.weather = action.payload;
      });
  },
});

export const { chandeResult } = WeatherApiSlice.actions;
export default WeatherApiSlice.reducer;

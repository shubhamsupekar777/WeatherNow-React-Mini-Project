import { useState } from 'react'
// import './App.css'
import SearchBox from './SearchBox';
import InfoBox from './infoBox';
import "./SearchBox.css";

import WeatherApp from './WeatherApp';
function App() {
  return (
    <div className="AppContainer">
      {/* <SearchBox />
      <InfoBox /> */}
      <WeatherApp/>
    </div>
   
  );
}


export default App

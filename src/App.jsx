import { useState } from "react";

const App = () => {
  const degreeSymbol = `\u00b0`
  const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const today = new Date();
  const daysOfWeekName = daysOfWeek[today.getDay()];
  
  // eslint-disable-next-line no-unused-vars
  const [icon, setIcon] = useState("☀️");
  const [city, setCity] = useState("")
  const [day, setDay] = useState("")
  const [temperature, setTemperature] = useState("--:--");
  const [currentCity, setCurrentCity] = useState("")
  const [loading, isLoading] = useState(true);
  const [description, setDescription] = useState("");

  const API_KEY = "83d13b31596ee577bc89dcc43f6259fa";

  const handleSubmit = async (e) => {
    e.preventDefault();
    isLoading(true)

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      const data = await response.json();
      console.log(data);
      console.log(data.main.temp)
      setTemperature(data.main.temp);
      setIcon(data.weather[0].icon);
      setDescription(data.weather[0].main)
      setCurrentCity(data.name);
      setCity("");
      setDay(daysOfWeekName.slice(0,3).toUpperCase());
    } catch (error) {
      console.log(error.message);
    }finally{
      isLoading(false);
    }
    
  }


  return (
    <div className="container">
      <header>
        <h1>Weather App</h1>
        <form id="input">
          <input 
          value={city}
          onChange={(e) => setCity(e.target.value)}
          type="text" placeholder="Enter city..." />
          <button
          onClick={handleSubmit}
          type="submit" id="submit_btn">Submit</button>
        </form>
      </header>
      {
        loading ? (
          <div className=""></div>
        ) : 
        (
          <>
           <h1 className="currentCity">{currentCity}</h1>
            <main>
              <div className="currentDay">
                <h1>{day}</h1>
                <p className="temperature">{Math.round(temperature)} C{degreeSymbol}</p>
                <div id="icon">
                  <img 
                  src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
                  alt="weather icon" />
                </div>
                <p className="desc">{description}</p>
              </div>
            </main>
          </>
        )
      }
    </div>
  )
}

export default App
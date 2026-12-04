
function About() {
  return (
    <div className="about-container">
      <h1>About Weather App</h1>

      <p>
        This Weather App is made using React. It helps users
        check the current weather of different cities.
      </p>

      <h2>Technologies Used</h2>

      <ul>
        <li>React – To build the application.</li>
        <li>React Router – To move between pages.</li>
        <li>Axios – To get weather data from the API.</li>
        <li>OpenWeatherMap API – To get live weather information.</li>
        <li>Local Storage – To save the temperature unit.</li>
        <li>CSS – To design the application.</li>
      </ul>

      <h2>Features</h2>

      <ul>
        <li>Check live weather information.</li>
        <li>Select different cities.</li>
        <li>View temperature in Celsius and Fahrenheit.</li>
        <li>Check humidity and weather conditions.</li>
        <li>Save temperature preferences.</li>
      </ul>
    </div>
  );
}

export default About;

import { useState } from 'react';
import axios from 'axios';
import './App.css';
import worldMap from './assets/world_map.png';
import getRegionColor from './helpers/getRegionColor';


function App() {
    const [countries, setCountries] = useState([]);
    async function fetchCountries() {
        const response = await axios.get('https://countries.dev/countries');
        console.log(response.data);
        console.log(response.data[0].name);
        const sorted = [...response.data].sort((a, b) => a.population - b.population);
        setCountries(sorted);

    }
    return (
        <>
            <img className="world-map" src={worldMap} alt="Wereldkaart" />
            {countries.length === 0 && (
                <button type="button" onClick={fetchCountries}>Haal landen op</button>
            )}
            <ul>
    {countries.map((country) => (
        <li key={country.alpha3Code}>
            <img
                className="flag"
                src={country.flags.svg}
                alt={`Vlag van ${country.name}`}
            />
            <span className={getRegionColor(country.region)}>
                {country.name}
            </span>
            <p>Has a population of {country.population} people</p>
        </li>
    ))}
</ul>
        </>
    )
}

export default App

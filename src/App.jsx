import { useState } from 'react';
import axios from 'axios';
import './App.css';
import worldMap from './assets/world_map.png';
import getRegionColor from './helpers/getRegionColor';
import getPopulationInMillions from './helpers/getPopulationInMillions';


function App() {
    const [countries, setCountries] = useState([]);
    const [country, setCountry] = useState(null);
    const [query, setQuery] = useState("");
    const [error, setError] = useState("");
    async function fetchCountry(event) {
        event.preventDefault();
        const name = query;
        try {
            const response = await axios.get(`https://countries.dev/name/${name}`);
            setCountry(response.data[0]);
            setError("");
            setQuery("");
        } catch {
            setError(`${name} bestaat niet. Probeer het opnieuw`);
            setQuery("");
        }
    
    }

    return (
        <>
            <img className="world-map" src={worldMap} alt="Wereldkaart" />
            <form onSubmit={fetchCountry}>
                <label htmlFor="country-search">Land</label>
                <input
                    id="country-search"
                    type="text"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                />
                <button type="submit">Zoek</button>
            </form>
            {error && <p>{error}</p>}
            {country && (
                <>
                    <div className="country-heading">
                        <img
                            className="flag"
                            src={country.flags.svg}
                            alt={`Vlag van ${country.name}`}
                        />
                        <h2>{country.name}</h2>
                    </div>
                    <p>
                        {country.name} is situated in {country.subregion} and the capital is {country.capital}
                    </p>
                    <p>
                        It has a population of {getPopulationInMillions(country.population)} million people and it borders with {country.borders.length} neighboring countries
                    </p>
                    <p>
                        Websites can be found on {country.topLevelDomain[0]} domain's
                    </p>
                </>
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
    );
}

export default App;

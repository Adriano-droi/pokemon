import { useState } from "react";
import "./App.css";

function App() {
  const [pokemon, setPokemon] = useState("");
  const [data, setData] = useState(null);

  const searchPokemon = async () => {
    if (!pokemon) return;

    try {
      const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${pokemon.toLowerCase()}`
      );

      const result = await response.json();

      setData(result);
    } catch (error) {
      alert("Pokemon not found");
    }
  };

  return (
    <div className="app">
      <h1 className="title">
        Poké Searcher
      </h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search Pokemon..."
          value={pokemon}
          onChange={(e) => setPokemon(e.target.value)}
        />

        <button onClick={searchPokemon}>
          Search
        </button>
      </div>

      {data && (
        <div className="pokemon-card">
          <img
            src={data.sprites.other["official-artwork"].front_default}
            alt={data.name}
          />

          <h2>{data.name}</h2>

          <p>
            Type: {data.types[0].type.name}
          </p>

          <p>
            Height: {data.height}
          </p>

          <p>
            Weight: {data.weight}
          </p>
        </div>
      )}
    </div>
  );
}

export default App;
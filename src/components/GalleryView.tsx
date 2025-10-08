import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { pokemonApi } from "../services/pokemonApi";
import { Pokemon } from "../types/pokemon";
import styles from "./GalleryView.module.css";

const POKEMON_TYPES = [
  "normal",
  "fire",
  "water",
  "electric",
  "grass",
  "ice",
  "fighting",
  "poison",
  "ground",
  "flying",
  "psychic",
  "bug",
  "rock",
  "ghost",
  "dragon",
  "dark",
  "steel",
  "fairy",
];

const GalleryView: React.FC = () => {
  const [allPokemon, setAllPokemon] = useState<Pokemon[]>([]);
  const [filteredPokemon, setFilteredPokemon] = useState<Pokemon[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPokemon = async () => {
      try {
        setLoading(true);
        // Fetch first 151 pokemon (Generation 1)
        const listResponse = await pokemonApi.getPokemonList(151, 0);

        // Fetch detailed info for each pokemon
        const pokemonPromises = listResponse.results.map((item) => pokemonApi.getPokemonByName(item.name));

        const pokemonData = await Promise.all(pokemonPromises);
        setAllPokemon(pokemonData);
        setFilteredPokemon(pokemonData);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching pokemon:", error);
        setLoading(false);
      }
    };

    fetchPokemon();
  }, []);

  // Filter pokemon based on selected types
  useEffect(() => {
    if (selectedTypes.length === 0) {
      setFilteredPokemon(allPokemon);
    } else {
      const filtered = allPokemon.filter((pokemon) =>
        pokemon.types.some((type) => selectedTypes.includes(type.type.name))
      );
      setFilteredPokemon(filtered);
    }
  }, [selectedTypes, allPokemon]);

  const toggleType = (type: string) => {
    setSelectedTypes((prev) => {
      if (prev.includes(type)) {
        return prev.filter((t) => t !== type);
      } else {
        return [...prev, type];
      }
    });
  };

  if (loading) {
    return <div className={styles.loading}>Loading Gallery...</div>;
  }

  return (
    <div className={styles["gallery-view"]}>
      <h1>Pokémon Gallery</h1>

      <div className={styles["filter-section"]}>
        <h3>Filter by Type:</h3>
        <div className={styles["type-filters"]}>
          {POKEMON_TYPES.map((type) => (
            <button
              key={type}
              className={`${styles["type-filter"]} ${styles[`type-${type}`]} ${
                selectedTypes.includes(type) ? styles.active : ""
              }`}
              onClick={() => toggleType(type)}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {filteredPokemon.length === 0 ? (
        <div className={styles["no-results"]}>No Pokemon found with selected types</div>
      ) : (
        <div className={styles["gallery-grid"]}>
          {filteredPokemon.map((pokemon) => (
            <Link key={pokemon.id} to={`/pokemon/${pokemon.id}`} className={styles["gallery-item"]}>
              <img
                src={pokemon.sprites.other["official-artwork"].front_default || pokemon.sprites.front_default}
                alt={pokemon.name}
              />
              <div className={styles["gallery-item-info"]}>
                <div className={styles["gallery-item-id"]}>#{pokemon.id.toString().padStart(3, "0")}</div>
                <div className={styles["gallery-item-name"]}>{pokemon.name}</div>
                <div className={styles["gallery-types"]}>
                  {pokemon.types.map((type) => (
                    <span
                      key={type.type.name}
                      className={`${styles["gallery-type-badge"]} ${styles[`type-${type.type.name}`]}`}
                    >
                      {type.type.name}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default GalleryView;

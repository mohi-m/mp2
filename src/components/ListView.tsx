import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { pokemonApi } from "../services/pokemonApi";
import { Pokemon } from "../types/pokemon";
import styles from "./ListView.module.css";

const ListView: React.FC = () => {
  const [allPokemon, setAllPokemon] = useState<Pokemon[]>([]);
  const [filteredPokemon, setFilteredPokemon] = useState<Pokemon[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"id" | "name">("id");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [loading, setLoading] = useState(true);

  // Load pokemon data when component mounts
  useEffect(() => {
    const fetchPokemon = async () => {
      try {
        setLoading(true);
        // Get first 151 pokemon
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

  // Filter and sort pokemon whenever search or sort changes
  useEffect(() => {
    let filtered = allPokemon.filter((pokemon) => pokemon.name.toLowerCase().includes(searchQuery.toLowerCase()));

    // Sort the filtered results
    filtered = [...filtered].sort((a, b) => {
      let compareValue = 0;

      if (sortBy === "id") {
        compareValue = a.id - b.id;
      } else if (sortBy === "name") {
        compareValue = a.name.localeCompare(b.name);
      }

      return sortOrder === "asc" ? compareValue : -compareValue;
    });

    setFilteredPokemon(filtered);
  }, [searchQuery, sortBy, sortOrder, allPokemon]);

  const toggleSortOrder = () => {
    setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"));
  };

  if (loading) {
    return <div className={styles.loading}>Loading Pokemon...</div>;
  }

  return (
    <div className={styles["list-view"]}>
      <h1>Pokémon List</h1>

      <div className={styles["search-controls"]}>
        <input
          type="text"
          className={styles["search-bar"]}
          placeholder="Search Pokemon by name..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />

        <div className={styles["sort-controls"]}>
          <label>Sort by:</label>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value as "id" | "name")}>
            <option value="id">ID</option>
            <option value="name">Name</option>
          </select>

          <button onClick={toggleSortOrder}>Order: {sortOrder === "asc" ? "Ascending" : "Descending"}</button>
        </div>
      </div>

      {searchQuery.length === 0 ? (
        <div className={styles["no-results"]}>Start typing to search Pokemon...</div>
      ) : filteredPokemon.length === 0 ? (
        <div className={styles["no-results"]}>No Pokemon found</div>
      ) : (
        <div className={styles["pokemon-list"]}>
          {filteredPokemon.map((pokemon) => (
            <Link key={pokemon.id} to={`/pokemon/${pokemon.id}`} className={styles["pokemon-card"]}>
              <img
                src={pokemon.sprites.other["official-artwork"].front_default || pokemon.sprites.front_default}
                alt={pokemon.name}
              />
              <div className={styles["pokemon-info"]}>
                <div className={styles["pokemon-id"]}>#{pokemon.id.toString().padStart(3, "0")}</div>
                <h3>{pokemon.name}</h3>
                <div className={styles["pokemon-types"]}>
                  {pokemon.types.map((type) => (
                    <span
                      key={type.type.name}
                      className={`${styles["type-badge"]} ${styles[`type-${type.type.name}`]}`}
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

export default ListView;

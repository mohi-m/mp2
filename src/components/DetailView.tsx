import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { pokemonApi } from "../services/pokemonApi";
import { Pokemon } from "../types/pokemon";
import styles from "./DetailView.module.css";

const DetailView: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const currentId = parseInt(id || "1");

  useEffect(() => {
    const fetchPokemon = async () => {
      try {
        setLoading(true);
        setError(false);
        const data = await pokemonApi.getPokemonById(currentId);
        setPokemon(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching pokemon:", error);
        setError(true);
        setLoading(false);
      }
    };

    fetchPokemon();
  }, [currentId]);

  const handlePrevious = () => {
    if (currentId > 1) {
      navigate(`/pokemon/${currentId - 1}`);
    }
  };

  const handleNext = () => {
    if (currentId < 151) {
      navigate(`/pokemon/${currentId + 1}`);
    }
  };

  if (loading) {
    return <div className={styles.loading}>Loading Pokemon Details...</div>;
  }

  if (error || !pokemon) {
    return <div className={styles.error}>Error loading Pokemon details</div>;
  }

  return (
    <div className={styles["detail-view"]}>
      <div className={styles.navigation}>
        <button className={styles["nav-button"]} onClick={handlePrevious} disabled={currentId <= 1}>
          ← Previous
        </button>
        <button className={styles["nav-button"]} onClick={handleNext} disabled={currentId >= 151}>
          Next →
        </button>
      </div>

      <div className={styles["pokemon-detail-card"]}>
        <div className={styles["detail-header"]}>
          <div className={styles["pokemon-id"]}>#{pokemon.id.toString().padStart(3, "0")}</div>
          <h1 className={styles["pokemon-name"]}>{pokemon.name}</h1>
          <div className={styles["pokemon-types"]}>
            {pokemon.types.map((type) => (
              <span key={type.type.name} className={`${styles["type-badge"]} ${styles[`type-${type.type.name}`]}`}>
                {type.type.name}
              </span>
            ))}
          </div>
        </div>

        <div className={styles["detail-content"]}>
          <div className={styles["image-section"]}>
            <img
              src={pokemon.sprites.other["official-artwork"].front_default || pokemon.sprites.front_default}
              alt={pokemon.name}
              className={styles["pokemon-image"]}
            />
          </div>

          <div className={styles["info-section"]}>
            <h3>Basic Information</h3>
            <div className={styles["info-grid"]}>
              <div className={styles["info-item"]}>
                <div className={styles["info-label"]}>Height</div>
                <div className={styles["info-value"]}>{(pokemon.height / 10).toFixed(1)} m</div>
              </div>
              <div className={styles["info-item"]}>
                <div className={styles["info-label"]}>Weight</div>
                <div className={styles["info-value"]}>{(pokemon.weight / 10).toFixed(1)} kg</div>
              </div>
            </div>

            <h3>Abilities</h3>
            <div className={styles["abilities-list"]}>
              {pokemon.abilities.map((ability) => (
                <span key={ability.ability.name} className={styles["ability-badge"]}>
                  {ability.ability.name.replace("-", " ")}
                </span>
              ))}
            </div>

            <div className={styles["stats-section"]}>
              <h3>Base Stats</h3>
              {pokemon.stats.map((stat) => (
                <div key={stat.stat.name} className={styles["stat-item"]}>
                  <div className={styles["stat-header"]}>
                    <span className={styles["stat-name"]}>{stat.stat.name.replace("-", " ")}</span>
                    <span className={styles["stat-value"]}>{stat.base_stat}</span>
                  </div>
                  <div className={styles["stat-bar"]}>
                    <div className={styles["stat-fill"]} style={{ width: `${(stat.base_stat / 255) * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailView;

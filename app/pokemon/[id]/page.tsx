import Link from "next/link";
import { notFound } from "next/navigation";
import styles from "./page.module.css";

type PokemonDetail = {
  id: number;
  name: string;
  height: number;
  weight: number;
  types: { type: { name: string } }[];
  abilities: { ability: { name: string } }[];
  stats: { base_stat: number; stat: { name: string } }[];
};

export default async function PokemonPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  // L'id vient de l'URL : /pokemon/25 -> id = "25"
  const { id } = await params;

  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
  if (!response.ok) {
    notFound(); // affiche la page 404 si le Pokémon n'existe pas
  }
  const pokemon: PokemonDetail = await response.json();

  const image = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`;

  return (
    <main>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link href="/" className={styles.title}>
            Pokédex
          </Link>
          <Link href="/" className={styles.back}>
            ← Back to list
          </Link>
        </div>
      </header>

      <section className={styles.content}>
        <div className={styles.card}>
          <img src={image} alt={pokemon.name} width={250} height={250} />
          <p className={styles.number}>#{pokemon.id}</p>
          <h1 className={styles.name}>{pokemon.name}</h1>

          <div className={styles.types}>
            {pokemon.types.map((t) => (
              <span key={t.type.name} className={styles.type}>
                {t.type.name}
              </span>
            ))}
          </div>

          <p>Height: {pokemon.height / 10} m</p>
          <p>Weight: {pokemon.weight / 10} kg</p>
          <p>
            Abilities: {pokemon.abilities.map((a) => a.ability.name).join(", ")}
          </p>

          <h2 className={styles.subtitle}>Stats</h2>
          {pokemon.stats.map((s) => (
            <div key={s.stat.name} className={styles.stat}>
              <span className={styles.statName}>{s.stat.name}</span>
              <div className={styles.bar}>
                <div
                  className={styles.barFill}
                  style={{ width: `${Math.min(s.base_stat, 150) / 150 * 100}%` }}
                />
              </div>
              <span>{s.base_stat}</span>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
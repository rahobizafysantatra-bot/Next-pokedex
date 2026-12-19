import Link from "next/link";
import styles from "./page.module.css";

type PokemonListItem = {
  name: string;
  url: string;
};

type PokemonListResponse = {
  results: PokemonListItem[];
};

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  // Ce que l'utilisateur a tapé dans la barre de recherche (?q=pika)
  const { q } = await searchParams;
  const search = (q ?? "").toLowerCase().trim();

  const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=151");
  const data: PokemonListResponse = await response.json();

  const pokemons = data.results.map((pokemon) => {
    const id = Number(pokemon.url.split("/").filter(Boolean).pop());
    return {
      id,
      name: pokemon.name,
      image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`,
    };
  });

  // On garde les Pokémon dont le nom contient la recherche, ou dont le numéro correspond
  const filtered = pokemons.filter(
    (pokemon) => pokemon.name.includes(search) || String(pokemon.id) === search
  );

  return (
    <main>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link href="/" className={styles.title}>
            Pokédex
          </Link>

          <form action="/" className={styles.search}>
            <input
              type="text"
              name="q"
              placeholder="Search a Pokémon..."
              defaultValue={q ?? ""}
            />
            <button type="submit">Search</button>
          </form>
        </div>
      </header>

      <section className={styles.content}>
        {filtered.length === 0 ? (
          <p className={styles.empty}>No Pokémon found.</p>
        ) : (
          <div className={styles.grid}>
            {filtered.map((pokemon) => (
              <div key={pokemon.id} className={styles.card}>
                <img src={pokemon.image} alt={pokemon.name} width={120} height={120} />
                <p className={styles.number}>#{pokemon.id}</p>
                <h2 className={styles.name}>{pokemon.name}</h2>
                <Link href={`/pokemon/${pokemon.id}`} className={styles.details}>
                  View details
                </Link>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
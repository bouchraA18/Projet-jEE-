import { useState } from "react";
import { searchMeteo } from "../services/api";

interface Meteo {
  id: number;
  ville: string;
  temperature: number;
}

export default function SearchMeteo() {
  const [search, setSearch] = useState("");
  const [results, setResults] = useState<Meteo[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = () => {
    if (!search.trim()) return;

    setLoading(true);
    searchMeteo(search)
      .then(res => setResults(res.data))
      .finally(() => setLoading(false));
  };

  return (
    <div style={{ padding: "2rem", color: "white" }}>
      <h1>🔍 Recherche par ville</h1>

      <input
        placeholder="Entrer une ville..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <button onClick={handleSearch}>Rechercher</button>

      {loading && <p>Chargement...</p>}

      <ul>
        {results.map(m => (
          <li key={m.id}>
            {m.ville} — {m.temperature}°C
          </li>
        ))}
      </ul>

      <a href="/">⬅ Retour au dashboard</a>
    </div>
  );
}

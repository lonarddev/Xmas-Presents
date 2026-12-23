import { useEffect, useState } from "react";

export default function RickAndMorty() {
  const [characters, setCharacters] = useState([]);

  useEffect(() => {
    fetch("https://rickandmortyapi.com/api/character")
      .then((res) => res.json())
      .then((data) => setCharacters(data.results));
  }, []);

  return (
    <div>
      <h1>Personagens Rick Morty</h1>
      {characters.map((personagem) => (
        <p key={personagem.id}>{personagem.name}</p>
      ))}
    </div>
  );
}

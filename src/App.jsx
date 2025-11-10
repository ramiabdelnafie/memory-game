import { useEffect, useState } from "react";
import Scoreboard from "./components/Scoreboard";
import Card from "./components/Cards";
import "./styles/app.css";

export default function App() {
  const [gifs, setGifs] = useState([]);
  const [clickedIds, setClickedIds] = useState([]);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);


  useEffect(() => {
    async function fetchGifs() {
      const apiKey = "qpb8JD4ScaG4FqlD5quPUgOh1sFxfo8Z";
      const res = await fetch(
        `https://api.giphy.com/v1/gifs/trending?api_key=${apiKey}&limit=12`
      );
      const data = await res.json();
      setGifs(data.data);
    }
    fetchGifs();
  }, []);

 
  function shuffleArray(array) {
    return [...array].sort(() => Math.random() - 0.5);
  }

  function handleCardClick(id) {
    if (clickedIds.includes(id)) {
     
      setScore(0);
      setClickedIds([]);
    } else {
     
      setScore(score + 1);
      setClickedIds([...clickedIds, id]);
      if (score + 1 > bestScore) setBestScore(score + 1);
    }

    
    setGifs(shuffleArray(gifs));
  }

  return (
    <div className="App">
      <h1>🎮 Giphy Memory Game</h1>
      <Scoreboard score={score} bestScore={bestScore} />
      <div className="card-grid">
        {gifs.map((gif) => (
          <Card
            key={gif.id}
            id={gif.id}
            url={gif.images.fixed_height.url}
            title={gif.title}
            onClick={handleCardClick}
          />
        ))}
      </div>
    </div>
  );
}

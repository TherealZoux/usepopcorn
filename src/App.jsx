import { useState, useEffect } from "react";
import MovieCard from "./components/MovieCard.jsx";
import NavComponent from "./components/NavComponent.jsx";
import MoviesBox from "./components/MoviesBox.jsx";
import WatchedBox from "./components/WatchedBox.jsx";

const tempMovieData = [
  {
    imdbID: "tt1375666",
    Title: "Inception",
    Year: "2010",
    Poster: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
  },
  {
    imdbID: "tt0133093",
    Title: "The Matrix",
    Year: "1999",
    Poster: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
  },
  {
    imdbID: "tt6751668",
    Title: "Parasite",
    Year: "2019",
    Poster: "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
  },
  {
    imdbID: "tt0816692",
    Title: "Interstellar",
    Year: "2014",
    Poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
  },
  {
    imdbID: "tt4154796",
    Title: "Avengers: Endgame",
    Year: "2019",
    Poster: "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
  },
  {
    imdbID: "tt0468569",
    Title: "The Dark Knight",
    Year: "2008",
    Poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
  },
];
const tempWatchedData = [
  {
    imdbID: "tt1375666",
    Title: "Inception",
    Year: "2010",
    Poster: "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
    runtime: 148,
    imdbRating: 8.8,
    userRating: 10,
  },
  {
    imdbID: "tt0088763",
    Title: "Back to the Future",
    Year: "1985",
    Poster: "https://image.tmdb.org/t/p/w500/fNOH9f1aA7XRTzl1sAOx9iF553Q.jpg",
    runtime: 116,
    imdbRating: 8.5,
    userRating: 9,
  },
  {
    imdbID: "tt0816692",
    Title: "Interstellar",
    Year: "2014",
    Poster: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    runtime: 169,
    imdbRating: 8.7,
    userRating: 10,
  },
];

function App() {
  const [query, setQuery] = useState("");
  const [listTogg, setListTogg] = useState(true);
  const [watchedTogg, setWatchedTogg] = useState(true);
  const [searchResult, setSearchResult] = useState([]);

  useEffect(() => {
    setSearchResult(
      tempMovieData.filter((movie) =>
        movie.Title.toLowerCase().includes(query.toLowerCase()),
      ),
    );
  }, [query]);

  return (
    <>
      <NavComponent
        query={query}
        setQuery={setQuery}
        count={searchResult.length}
      />
      <main>
        <MoviesBox
          movies={searchResult}
          setToggle={() => setListTogg(!listTogg)}
          isOpen={listTogg}
        />
        <WatchedBox
          movies={tempWatchedData}
          setToggle={() => setWatchedTogg(!watchedTogg)}
          isOpen={watchedTogg}
        />
      </main>
    </>
  );
}

export default App;

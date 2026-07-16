import MovieCard from "./MovieCard.jsx";

export default function WatchedBox({ movies, setToggle, isOpen }) {
  const averageImdbRating =
    movies.reduce((sum, movie) => sum + movie.imdbRating, 0) / movies.length;

  const averageUserRating =
    movies.reduce((sum, movie) => sum + movie.userRating, 0) / movies.length;

  const averageRunTime =
    movies.reduce((sum, movie) => sum + movie.runtime, 0) / movies.length;

  return (
    <div className="box">
      <div className="header">
        <h3>MOVIES YOU WATCHED</h3>
        <div className="average">
          <span>🎬 {movies.length} movie</span>
          <span>⭐ {averageImdbRating.toFixed(2)} </span>
          <span>⭐ {averageUserRating.toFixed(2)}</span>
          <span>⏳ {averageRunTime.toFixed(2)}</span>
        </div>
      </div>
      <span className="toggle" onClick={() => setToggle()}>
        {isOpen ? "-" : "+"}
      </span>
      {isOpen &&
        movies.map((m) => (
          <MovieCard poster={m.Poster} title={m.Title} key={m.Title}>
            {" "}
            <span>
              {" "}
              ⭐ {m.imdbRating} ⭐ {m.userRating} ⏳ {m.runtime}{" "}
            </span>{" "}
          </MovieCard>
        ))}
    </div>
  );
}

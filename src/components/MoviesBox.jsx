import MovieCard from "./MovieCard.jsx";

export default function MoviesBox({ movies, setToggle, isOpen }) {
  return (
    <div className="box">
      <span className="toggle" onClick={() => setToggle()}>
        {isOpen ? "-" : "+"}
      </span>
      {isOpen &&
        movies.map((m) => (
          <MovieCard poster={m.Poster} title={m.Title} key={m.Title}>
            {" "}
            <span>🗓️ {m.Year}</span>{" "}
          </MovieCard>
        ))}
    </div>
  );
}

import MovieCard from "./MovieCard.jsx";
import MovieMeta from "./MovieMeta.jsx";
import ListToggle from "./ListToggle.jsx";

export default function WatchedBox({
  movies,
  setToggle,
  isOpen,
  isWatched,
  onSelectMovie,
  children,
  isLoading = false,
  onRemove
}) {
  return (
    <div className="box">
      <ListToggle isOpen={isOpen} setToggle={setToggle} />

      {children}
      {isLoading ? <p className="loading">  Loading...  </p> :
        <div>

          {isOpen &&
            movies?.map((m) => (
              <MovieCard poster={m.Poster} title={m.Title} id={m.imdbID} key={m.index || m.Title} onSelectMovie={onSelectMovie} onRemove={onRemove} >
                {isWatched ? (
                  <MovieMeta
                    imdbRating={m.imdbRating}
                    userRating={m.userRating}
                    runtime={m.runtime}
                  />
                ) : (
                  <span>🗓️ {m.Year} </span>
                )}
              </MovieCard>
            ))}
        </div>
      }
      {!movies?.length && <p className="not-found">Movie Not Found!!</p>}
    </div>
  );
}

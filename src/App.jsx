import { useState, useEffect } from "react";
import NavComponent from "./components/NavComponent.jsx";
import BoxList from "./components/BoxList.jsx";
import MovieMeta from "./components/MovieMeta.jsx";
import MovieDetails from "./components/MovieDetails.jsx";

const key = 'e02199d4'

function App() {
  const [query, setQuery] = useState("batman");
  const [listTogg, setListTogg] = useState(true);
  const [watchedTogg, setWatchedTogg] = useState(true);
  const [searchResult, setSearchResult] = useState([]);
  const [isLoading, setIsLoading] = useState(false)
  const [selectedId, setSelectedId] = useState(null)
  const [watched, setWatched] = useState([])

  const averageImdbRating = watched?.reduce((sum, movie) => sum + +movie.imdbRating, 0) / watched?.length;

  const averageUserRating = watched?.reduce((sum, movie) => sum + movie.userRating, 0) / watched?.length;

  const averageRunTime = watched?.reduce((sum, movie) => sum + parseInt(movie.runtime), 0) / watched?.length;

  const handleSelect = (id) => {
    setSelectedId(id)
  }
  function handleBack() {
    setSelectedId(null)
  }
  function handleAddToList(data) {
    setWatched((watched) =>
      watched.some((m) => m.imdbID === data.imdbID)
        ? watched
        : [...watched, data]
    );
  }
  function handleRemove(id) {
    setWatched(watched.filter((m) => m.imdbID !== id))
  }

  useEffect(() => {
    const controller = new AbortController();

    async function getMovies() {
      try {
        setIsLoading(true);

        const res = await fetch(
          `http://www.omdbapi.com/?apikey=${key}&s=${query || "Interstellar"}`,
          { signal: controller.signal }
        );

        const data = await res.json();

        setSearchResult(
          data?.Search?.map((item, index) => ({
            ...item,
            index,
          })) || []
        );
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error(err);
        }
      } finally {
        setIsLoading(false);
      }
    }

    if (query.length < 3) {
      setSearchResult([]);
      setIsLoading(false);
      return;
    }

    getMovies();

    return () => controller.abort();
  }, [query]);



  return (
    <>
      <NavComponent
        query={query}
        setQuery={setQuery}
        count={searchResult?.length}
      />
      <main>
        <BoxList
          movies={searchResult}
          setToggle={() => setListTogg(!listTogg)}
          isOpen={listTogg}
          isWatched={false}
          onSelectMovie={handleSelect}
          isLoading={isLoading}
        />
        {selectedId ? <MovieDetails id={selectedId} onBack={handleBack} addToList={handleAddToList} /> :
          <BoxList
            movies={watched}
            setToggle={() => setWatchedTogg(!watchedTogg)}
            isOpen={watchedTogg}
            isWatched={true}
            onRemove={handleRemove}
          >
            <div className="header">
              <h3>MOVIES YOU WATCHED</h3>
              <div className="average">
                <MovieMeta
                  imdbRating={averageImdbRating.toFixed(2)}
                  userRating={averageUserRating.toFixed(2)}
                  runtime={averageRunTime.toFixed(2)}
                >
                  <span>🎬 {watched.length} movie</span>
                </MovieMeta>
              </div>
            </div>
          </BoxList>
        }
      </main>
    </>
  );
}

export default App;

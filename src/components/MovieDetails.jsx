import { useEffect, useState } from "react"
import StarRating from "./StarRating";
const key = 'e02199d4'


export default function SelectedMovie({ id, onBack, addToList }) {
  const [movie, setMovie] = useState([])
  const [rating, setRating] = useState(0);


  const {
    Title: title,
    Year: year,
    Poster: poster,
    Runtime: runtime,
    imdbRating,
    Plot: plot,
    Released: released,
    Actors: actors,
    Director: director,
    Genre: genre,
  } = movie;


  useEffect(() => {
    async function fetchMovieDetails() {
      const res = await fetch(`http://www.omdbapi.com/?apikey=${key}&i=${id}`)
      const data = await res.json()
      setMovie(data)
    }
    fetchMovieDetails()

  }, [id])

  useEffect(() => {
    document.title = `Movie | ${title}`
    return () => document.title = 'usepopcorn'
  }, [title])

  useEffect(() => {

    function callback(e) {
      if (e.code == 'Escape') {
        onBack()
      }
    }


    document.addEventListener('keydown', callback)
    return () => document.removeEventListener('keydown', callback)

  }, [onBack])

  return (
    <div className="box" >

      <div className="details__hero">
        <div className="icon" style={{ position: "absolute", top: '20px', left: '20px' }} onClick={() => onBack()}>
          <BackIcon />
        </div>
        <img src={poster} alt={title} />

        <div className="details__info">
          <h2>{title}</h2>

          <div className="details__meta">
            <span>📅 {year}</span>
            <span>⏱ {runtime}</span>
            <span>🎭 {genre}</span>
          </div>

          <p className="details__rating">
            ⭐ <strong>{imdbRating}</strong> / 10 IMDb
          </p>

          <p className="details__released">
            Released: {released}
          </p>
        </div>
      </div>
      <div className="custom-rate">

        <StarRating
          maxRating={10}
          color="#ffd43b"
          size={24}
          rating={rating}
          onSetRating={setRating}
        />
        <button type="button" className="add-btn" onClick={() => addToList({
          imdbID: id,
          Title: title,
          Year: year,
          Poster: poster,
          runtime: runtime,
          imdbRating: imdbRating,
          userRating: rating
        })}> + Add to the list</button>
      </div>

      <div className="details__content">
        <h3>Overview</h3>
        <p>{plot}</p>

        <div className="details__credits">
          <p>
            <strong>Director</strong>
            <br />
            {director}
          </p>

          <p>
            <strong>Cast</strong>
            <br />
            {actors}
          </p>
        </div>
      </div>
    </div>
  );
}



export function BackIcon() {
  return <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"

  >
    <path d="M15 18l-6-6 6-6" />
  </svg>
}

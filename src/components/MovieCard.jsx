export default function MovieCard({ poster, title, id, onSelectMovie, onRemove, children }) {
  return (
    <section onClick={() => onSelectMovie(id)} style={{ position: "relative", }}>
      <img src={poster} alt="movie poster" />
      <div className="movie-title">
        <p>{title}</p>
        <p>{children}</p>
      </div>
      <span onClick={() => onRemove(id)} style={{ position: 'absolute', left: '80%' }}>
        {onRemove &&
          <DeleteIcon />
        }
      </span>
    </section>
  );
}


export function DeleteIcon() {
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
    color="red"
  >
    <circle cx="12" cy="12" r="10" />
    <path d="M15 9l-6 6" />
    <path d="M9 9l6 6" />
  </svg>
}

export default function MovieCard({ poster, title, children }) {
  return (
    <section>
      <img src={poster} alt="movie poster" />
      <div className="movie-title">
        <p>{title}</p>
        <p>{children}</p>
      </div>
    </section>
  );
}

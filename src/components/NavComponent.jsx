export default function NavComponent({ query, setQuery, count }) {
  return (
    <nav>
      <div className="title">
        <span>🍿</span>
        <h1>usePopCorn</h1>
      </div>
      <div className="search">
        <input
          type="text"
          value={query}
          name="search"
          placeholder="Search Movies"
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <h2>found {count} results</h2>
    </nav>
  );
}

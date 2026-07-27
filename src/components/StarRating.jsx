import { useState } from "react";

export default function StarRating({
  rating = 0,
  maxRating = 5,
  color = "#fcc419",
  size = 24,
  onSetRating
}) {
  const [hoverRating, setHoverRating] = useState(0);

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "12px",

      }}
    >
      <div style={{ display: "flex" }}>
        {Array.from({ length: maxRating }, (_, i) => (
          <Star
            key={i}
            full={hoverRating ? hoverRating >= i + 1 : rating >= i + 1}
            onRate={() => onSetRating(i + 1)}
            onHoverIn={() => setHoverRating(i + 1)}
            onHoverOut={() => setHoverRating(0)}
            color={color}
            size={size}
          />
        ))}
      </div>

      <span
        style={{
          fontSize: size * 0.8,
          color,
          fontWeight: 600,
        }}
      >
        {hoverRating || rating}
      </span>
    </div>
  );
}

function Star({
  full,
  onRate,
  onHoverIn,
  onHoverOut,
  color,
  size,
}) {
  return (
    <span
      role="button"
      onClick={onRate}
      onMouseEnter={onHoverIn}
      onMouseLeave={onHoverOut}
      style={{
        width: size,
        height: size,
        display: "block",
        cursor: "pointer",
      }}
    >
      {full ? (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill={color}
        >
          <path d="M12 .587l3.668 7.431 8.2 1.193-5.934 5.784 1.401 8.169L12 19.296l-7.335 3.868 1.401-8.169L.132 9.211l8.2-1.193z" />
        </svg>
      ) : (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke={color}
          strokeWidth="2"
        >
          <path d="M12 .587l3.668 7.431 8.2 1.193-5.934 5.784 1.401 8.169L12 19.296l-7.335 3.868 1.401-8.169L.132 9.211l8.2-1.193z" />
        </svg>
      )}
    </span>
  );
}

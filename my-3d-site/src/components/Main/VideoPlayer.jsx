import React from "react";

export default function VideoPlayer({ work, onOpen }) {
  return (
    <button
      aria-label={`Enlarge ${work.title}`}
      className="featured-photo"
      onClick={() => onOpen(work)}
      type="button"
    >
      <video autoPlay height={9} loop muted playsInline src={work.url} width={16} />
    </button>
  );
}

"use client";

import { useState } from "react";

export default function MusicCarousel({ slides, listenLabel }) {
  const [index, setIndex] = useState(0);
  const count = slides.length || 1;

  const go = (next) => setIndex((next + count) % count);

  return (
    <div className="music-carousel">
      <button
        className="music-carousel__btn music-carousel__btn--prev"
        type="button"
        aria-label="Previous"
        onClick={() => go(index - 1)}
      >
        ‹
      </button>

      <div className="music-carousel__viewport">
        <div
          className="music-carousel__slides"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {slides.map((slide) => (
            <article className="music-carousel__slide" key={`${slide.title}-${slide.image}`}>
              <img src={slide.image} alt="" />
              <h2 className="music-carousel__title">{slide.title}</h2>
              <a
                className="music-carousel__listen"
                href={slide.listenUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {listenLabel}
              </a>
            </article>
          ))}
        </div>
      </div>

      <button
        className="music-carousel__btn music-carousel__btn--next"
        type="button"
        aria-label="Next"
        onClick={() => go(index + 1)}
      >
        ›
      </button>
    </div>
  );
}

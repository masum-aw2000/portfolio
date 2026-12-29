/* eslint-disable react/prop-types */
// components/card/Card.jsx
// Last updated: 12/29/2026
/* eslint-disable react/prop-types */
import { useState } from "react";
import Button from "./Button";

const Card = ({
  cardTitle,
  cardDescription,
  goal,
  deliverables = [],
  imgURL,
  link,
  tags = [],
}) => {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const previewSrc =
    imgURL ||
    (link
      ? `https://api.microlink.io/?url=${encodeURIComponent(
          link
        )}&screenshot=true&meta=false&embed=screenshot.url`
      : null);

  return (
    <article className="group flex flex-col-reverse items-start gap-8 rounded-2xl border border-ink/10 bg-surface p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-md md:flex-row md:items-center md:p-8">
      <div className="flex flex-1 flex-col">
        <h3 className="font-heading text-2xl font-semibold tracking-tight text-ink md:text-3xl">
          {cardTitle}
        </h3>

        {tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {tags.map((tag, index) => (
              <span
                key={`${tag}-${index}`}
                className="rounded-full border border-primary/15 bg-primary/10 px-3 py-1 text-xs font-semibold tracking-wide text-primary"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {(goal || cardDescription) && (
          <p className="mt-4 text-base leading-relaxed text-ink-muted">
            {goal && <span className="font-semibold text-ink">The Goal: </span>}
            {goal || cardDescription}
          </p>
        )}

        {deliverables.length > 0 && (
          <ul className="mt-4 space-y-2">
            {deliverables.map((item, index) => (
              <li
                key={index}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-muted"
              >
                <i
                  className="fa-solid fa-check mt-1 shrink-0 text-xs text-primary"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-6">
          <Button link={link} text="View Live Site" />
        </div>
      </div>

      {/* Auto-generated preview or manual imgURL */}
      {previewSrc && (
        <div className="relative h-48 w-full shrink-0 overflow-hidden rounded-xl border border-ink/10 bg-bg/50 md:h-56 md:w-72">
          {/* Skeleton / Loading State */}
          {!imgLoaded && !imgError && (
            <div
              className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-ink/5 animate-pulse"
              aria-hidden="true"
            >
              <i className="fa-regular fa-image text-2xl text-ink/25" />
              <span className="text-xs font-medium text-ink-muted/70">
                Loading preview...
              </span>
            </div>
          )}

          {/* Error Fallback (if Microlink times out or rate-limits) */}
          {imgError && (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-ink/5 px-4 text-center">
              <i className="fa-solid fa-globe text-2xl text-primary/40" />
              <span className="text-xs font-medium text-ink-muted">
                Preview unavailable
              </span>
            </div>
          )}

          {!imgError && (
            <img
              src={previewSrc}
              alt={cardTitle}
              loading="lazy"
              onLoad={() => setImgLoaded(true)}
              onError={() => setImgError(true)}
              className={`h-full w-full object-cover object-top transition-all duration-500 group-hover:scale-105 ${
                imgLoaded ? "opacity-100" : "opacity-0"
              }`}
            />
          )}
        </div>
      )}
    </article>
  );
};

export default Card;
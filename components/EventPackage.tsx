"use client";

import { useState } from "react";
import Image from "next/image";

type Lang = "en" | "jp";

export type EventPackageProps = {
  lang?: Lang;
  /** Portal embed for the vertical highlight video (9:16). */
  embedUrl: string;
  videoTitle: string;
  videoCaption: string;
  /** While the client is still approving the cut, show a placeholder instead of the player. */
  videoPending?: boolean;
  pendingLabel: string;
  /** Event name, used in the lightbox caption and image alt text. */
  label: string;
  location: string;
  deliverables: { title: string; desc: string }[];
  photos: string[];
};

export default function EventPackage({
  lang = "en",
  embedUrl,
  videoTitle,
  videoCaption,
  videoPending = false,
  pendingLabel,
  label,
  location,
  deliverables,
  photos,
}: EventPackageProps) {
  const [lightbox, setLightbox] = useState<number | null>(null);

  const altFor = (n: number) =>
    lang === "jp"
      ? `${label}（${location}）企業イベント写真撮影 ${n}`
      : `${label} at ${location}: corporate event photography in Japan (${n})`;

  const close = () => setLightbox(null);
  const prev = () => setLightbox((i) => (i === null ? i : (i - 1 + photos.length) % photos.length));
  const next = () => setLightbox((i) => (i === null ? i : (i + 1) % photos.length));

  return (
    <>
      <div className="flex flex-wrap gap-x-14 gap-y-12">
        {/* Vertical highlight video */}
        <figure className="flex-[0.8_1_260px] max-w-[320px] m-0">
          <div className="relative aspect-[9/16] border" style={{ backgroundColor: "#0d0a07", borderColor: "#1c1208" }}>
            {videoPending ? (
              <p
                className="absolute inset-0 flex items-center justify-center text-center px-6 text-[15px] font-medium leading-snug"
                style={{ color: "rgba(253,248,243,0.72)" }}
              >
                {pendingLabel}
              </p>
            ) : (
              <iframe
                src={embedUrl}
                className="absolute inset-0 w-full h-full"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                title={videoTitle}
                loading="lazy"
              />
            )}
          </div>
          <figcaption className="mt-3 text-[15px] font-semibold">{videoCaption}</figcaption>
        </figure>

        {/* Deliverables + photo grid */}
        <div className="flex-[2_1_520px] min-w-0">
          <ol className="border-t-2 mb-10" style={{ borderColor: "#1c1208" }}>
            {deliverables.map((d, i) => (
              <li key={d.title} className="flex gap-5 py-4 border-b" style={{ borderColor: "#1c1208" }}>
                <span className="w-7 shrink-0 pt-1 text-[13px] font-semibold tabular-nums" style={{ color: "var(--fij-num)" }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-[19px] font-semibold tracking-[-0.015em] leading-snug">{d.title}</h3>
                  <p className="text-[15px] leading-relaxed mt-0.5" style={{ color: "#4a3a2a" }}>{d.desc}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 sm:gap-3">
            {photos.map((src, i) => (
              <button
                key={src}
                type="button"
                onClick={() => setLightbox(i)}
                className="fij-zoom relative block aspect-[3/2] overflow-hidden"
                style={{ backgroundColor: "#e8d9c8" }}
                aria-label={lang === "jp" ? `写真 ${i + 1} を拡大` : `Open photo ${i + 1}`}
              >
                <Image
                  src={src}
                  alt={altFor(i + 1)}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 33vw, 180px"
                />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ backgroundColor: "rgba(0,0,0,0.92)" }}
          onClick={close}
        >
          <button
            className="absolute top-4 right-4 text-white opacity-70 hover:opacity-100 z-10 p-2"
            onClick={close}
            aria-label={lang === "jp" ? "閉じる" : "Close"}
          >
            <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div className="absolute top-5 left-1/2 -translate-x-1/2 text-[13px] tabular-nums" style={{ color: "rgba(255,255,255,0.7)" }}>
            {lightbox + 1} / {photos.length}
          </div>

          <button
            className="absolute left-3 sm:left-6 text-white opacity-60 hover:opacity-100 z-10 p-2"
            onClick={(e) => { e.stopPropagation(); prev(); }}
            aria-label={lang === "jp" ? "前の写真" : "Previous photo"}
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <div
            className="relative mx-16 sm:mx-20"
            style={{ maxWidth: "min(90vw, 1100px)", maxHeight: "85vh", width: "100%" }}
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              key={photos[lightbox]}
              src={photos[lightbox]}
              alt={altFor(lightbox + 1)}
              width={1400}
              height={940}
              className="object-contain w-full h-full"
              style={{ maxHeight: "85vh" }}
            />
          </div>

          <button
            className="absolute right-3 sm:right-6 text-white opacity-60 hover:opacity-100 z-10 p-2"
            onClick={(e) => { e.stopPropagation(); next(); }}
            aria-label={lang === "jp" ? "次の写真" : "Next photo"}
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-center px-4">
            <p className="text-[13px]" style={{ color: "rgba(255,255,255,0.7)" }}>{label}</p>
          </div>
        </div>
      )}
    </>
  );
}

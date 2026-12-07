"use client";

import { useLanguage } from "@/context/language-context";

interface EclipseHeroArtProps {
  photoUrl?: string;
  photoAlt?: string;
}

export function EclipseHeroArt({ photoUrl, photoAlt }: EclipseHeroArtProps) {
  const { locale, t } = useLanguage();
  const isRTL = locale === "ar";

  if (photoUrl) {
    return (
      <div className="hero-illustration" role="img" aria-label={photoAlt || t.hero.eyebrow}>
        <div className="zoom-layer" aria-hidden="true">
          <img
            src={photoUrl}
            alt={photoAlt || ""}
            className="h-full w-full object-cover"
            aria-hidden="true"
          />
        </div>
        <div className="hero-overlay" aria-hidden="true" />
      </div>
    );
  }

  return (
    <div
      className="hero-illustration"
      role="img"
      aria-label={t.hero.eyebrow}
      style={{ "--rtl": isRTL ? 1 : 0 } as React.CSSProperties}
    >
      <div className="zoom-layer" aria-hidden="true">
        {/* Eclipsed sun */}
        <div className="eclipsed-sun" aria-hidden="true" />

        {/* Sea */}
        <div className="sea" aria-hidden="true" />

        {/* Sun glitter on the water */}
        <div className="sun-glitter" aria-hidden="true" />
      </div>

      {/* Illustration caption */}
      <span className="illustration-caption" aria-hidden="true">
        {t.hero.illustrationCaption}
      </span>

      {/* Navy overlay layer */}
      <div className="hero-overlay" aria-hidden="true" />
    </div>
  );
}
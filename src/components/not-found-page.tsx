"use client";

import Link from "next/link";
import { useLanguage } from "@/hooks/use-language";

/**
 * 404 page content: bilingual copy, CTAs and the Raiden Shogun full portrait.
 * The portrait is a transparent PNG, so an electro-purple aura behind it gives
 * it a soft glow in both themes (no game image is modified).
 */
export function NotFoundPage() {
  const { t } = useLanguage();

  return (
    <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8">
      <section
        aria-labelledby="not-found-title"
        className="overflow-hidden rounded-lg border border-borders bg-bg-cards/50"
      >
        <div className="grid sm:grid-cols-2">
          {/* Copy + CTAs */}
          <div className="flex flex-col items-start justify-center p-6 sm:p-10">
            <p
              aria-hidden="true"
              className="not-found-code text-7xl font-black leading-none sm:text-8xl"
            >
              404
            </p>
            <h1
              id="not-found-title"
              className="mt-3 text-2xl font-semibold text-text-black"
            >
              {t("notFound.title")}
            </h1>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-text-black">
              {t("notFound.body")}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link href="/" className="hero-cta px-3 py-1.5 text-sm font-medium">
                {t("notFound.home")}
              </Link>
              <Link
                href="/builds"
                className="text-sm font-medium text-links underline-offset-2 transition-colors hover:text-link-hover hover:underline"
              >
                {t("notFound.builds")}
              </Link>
            </div>
          </div>

          {/* Raiden Shogun portrait */}
          <div className="relative flex min-h-72 items-center justify-center overflow-hidden bg-tab-inactive-bg/50 sm:min-h-96">
            <div
              aria-hidden="true"
              className="not-found-aura absolute h-52 w-52 rounded-full bg-rarity-4-star/30 blur-3xl sm:h-64 sm:w-64"
            />
            <div
              aria-hidden="true"
              className="absolute -bottom-8 -right-8 h-36 w-36 rounded-full bg-links/20 blur-3xl"
            />
            {/* eslint-disable-next-line @next/next/no-img-element -- local static asset */}
            <img
              src="/full/characters/raiden_shogun.png"
              alt="Raiden Shogun"
              className="not-found-float relative z-10 h-72 w-auto object-contain drop-shadow-[0_0_28px_rgba(164,142,240,0.35)] sm:h-[340px]"
            />
          </div>
        </div>
      </section>
    </main>
  );
}

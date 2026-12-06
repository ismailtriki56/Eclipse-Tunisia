"use client";

import { ButtonLink } from "@/components/ui/button";
import { Container, SectionHeading } from "@/components/ui/card";
import { useLanguage } from "@/context/language-context";

export function PrivateBespoke() {
  const { t } = useLanguage();

  return (
    <section className="section-spacing bg-sand/50">
      <Container>
        <SectionHeading
          eyebrow={t.home.privateBespokeEyebrow}
          title={t.home.privateBespokeTitle}
          description={t.home.privateBespokeDesc}
          align="center"
        />

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          <div className="rounded-2xl border border-line bg-white p-8 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold/10">
              <svg className="h-7 w-7 text-gold-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h3 className="mt-5 font-display text-xl font-semibold text-ink">
              {t.home.privateObservation}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {t.home.privateObservationDesc}
            </p>
          </div>

          <div className="rounded-2xl border border-line bg-white p-8 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold/10">
              <svg className="h-7 w-7 text-gold-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
              </svg>
            </div>
            <h3 className="mt-5 font-display text-xl font-semibold text-ink">
              {t.home.privateTransfers}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {t.home.privateTransfersDesc}
            </p>
          </div>

          <div className="rounded-2xl border border-line bg-white p-8 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold/10">
              <svg className="h-7 w-7 text-gold-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
            <h3 className="mt-5 font-display text-xl font-semibold text-ink">
              {t.home.conciergePlanning}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {t.home.conciergePlanningDesc}
            </p>
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm leading-relaxed text-muted">
            {t.home.privatePricesNote}
          </p>
          <ButtonLink
            href="/plan"
            variant="primary"
            size="lg"
            className="mt-6 inline-flex"
          >
            {t.home.requestPrivateQuote}
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
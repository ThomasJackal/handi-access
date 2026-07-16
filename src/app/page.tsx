import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: {
    absolute: "HandiAccès — Inclusion numérique pour tous",
  },
};

const missions = [
  {
    id: "mediation",
    title: "Médiation numérique",
    text: "Ateliers collectifs pour apprendre à utiliser smartphone, ordinateur et internet en toute autonomie.",
    image: "https://picsum.photos/seed/mission-mediation/400/250",
    alt: "Groupe de participants en atelier de médiation numérique autour d'ordinateurs",
  },
  {
    id: "accompagnement",
    title: "Accompagnement individuel",
    text: "Séances personnalisées à domicile ou en centre, adaptées à chaque situation de handicap.",
    image: "https://picsum.photos/seed/mission-accompagnement/400/250",
    alt: "Un accompagnateur et une personne en situation de handicap travaillant ensemble sur un ordinateur",
  },
  {
    id: "audit",
    title: "Accessibilité des services",
    text: "Conseil aux associations et collectivités pour rendre leurs outils numériques conformes au RGAA.",
    image: "https://picsum.photos/seed/mission-audit/400/250",
    alt: "Consultant analysant l'accessibilité d'un site web sur un écran",
  },
  {
    id: "sensibilisation",
    title: "Sensibilisation",
    text: "Interventions en entreprise et en milieu scolaire pour mieux comprendre le handicap et le numérique.",
    image: "https://picsum.photos/seed/mission-sensibilisation/400/250",
    alt: "Intervenant présentant un module de sensibilisation au handicap à un groupe",
  },
];

export default function HomePage() {
  return (
    <>
      <section
        aria-labelledby="hero-heading"
        className="bg-[var(--color-bg-subtle)] border-b border-[var(--color-border)]"
      >
        <div className="mx-auto grid max-w-5xl gap-10 px-4 py-16 md:grid-cols-2 md:items-center">
          <div>
            <h1
              id="hero-heading"
              className="text-3xl font-bold leading-tight text-[var(--color-text)] md:text-4xl"
            >
              Inclusion numérique{" "}
              <span className="hover:text-[var(--color-primary)]">pour tous</span>
            </h1>
            <p className="mt-4 text-lg text-[var(--color-text-muted)]">
              HandiAccès accompagne les personnes en situation de handicap dans
              leur usage du numérique, à Villepinte et en Île-de-France.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/services" className="btn-primary">
                Découvrir nos services
              </Link>

            </div>
          </div>

          <Image
            src="https://picsum.photos/seed/handiacces-hero/800/500"
            alt="Participants d'un atelier numérique dans une salle équipée de tables et d'ordinateurs adaptés"
            width={800}
            height={500}
            className="h-auto w-full rounded-[12px] shadow-md"
            priority
          />
        </div>
      </section>

      <section
        aria-labelledby="missions-heading"
        className="mx-auto max-w-5xl px-4 py-16"
      >
        <h2
          id="missions-heading"
          className="mb-2 text-2xl font-bold text-[var(--color-text)]"
        >
          Nos missions
        </h2>
        <p className="mb-10 text-[var(--color-text-muted)]">
          Quatre axes d'action pour lever les barrières numériques.
        </p>

        <div className="grid gap-6 sm:grid-cols-2">
          {missions.map((mission) => (
            <article
              key={mission.id}
              aria-labelledby={`mission-title-${mission.id}`}
              className="overflow-hidden rounded-[12px] border border-[var(--color-border)] bg-white shadow-sm transition-shadow hover:shadow-md"
            >
              <Image
                src={mission.image}
                alt={mission.alt}
                width={400}
                height={250}
                className="h-48 w-full object-cover"
              />
              <div className="p-6">
                <h3
                  id={`mission-title-${mission.id}`}
                  className="text-lg font-semibold text-[var(--color-text)]"
                >
                  {mission.title}
                </h3>
                <p className="mt-2 text-[var(--color-text-muted)]">
                  {mission.text}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

    </>
  );
}

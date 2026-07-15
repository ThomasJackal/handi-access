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
    alt: "Groupe en atelier de médiation numérique",
  },
  {
    id: "accompagnement",
    title: "Accompagnement individuel",
    text: "Séances personnalisées à domicile ou en centre, adaptées à chaque situation de handicap.",
    image: "https://picsum.photos/seed/mission-accompagnement/400/250",
    alt: "Accompagnateur aidant une personne sur ordinateur",
  },
  {
    id: "audit",
    title: "Accessibilité des services",
    text: "Conseil aux associations et collectivités pour rendre leurs outils numériques conformes au RGAA.",
    image: "https://picsum.photos/seed/mission-audit/400/250",
    alt: "Consultant analysant l'accessibilité d'un site web",
  },
  {
    id: "sensibilisation",
    title: "Sensibilisation",
    text: "Interventions en entreprise et en milieu scolaire pour mieux comprendre le handicap et le numérique.",
    image: "https://picsum.photos/seed/mission-sensibilisation/400/250",
    alt: "Intervenant en séance de sensibilisation au handicap",
  },
];

export default function HomePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <section aria-labelledby="hero-heading" className="mb-16">
        <div className="grid gap-8 md:grid-cols-2 md:items-center">
          <div>
            <h1
              id="hero-heading"
              className="text-3xl font-bold text-[var(--color-text)] md:text-4xl"
            >
              Inclusion numérique pour tous
            </h1>
            <p className="mt-4 text-lg">
              HandiAccès accompagne les personnes en situation de handicap dans
              leur usage du numérique, à Villepinte et en Île-de-France.
            </p>
            <p className="mt-6">
              <Link
                href="/services"
                className="btn-primary rounded px-6 py-3 font-semibold"
              >
                Découvrir nos services
              </Link>
            </p>
          </div>
          <Image
            src="https://picsum.photos/seed/handiacces-hero/800/400"
            alt="Personnes en atelier numérique dans un espace accessible"
            width={800}
            height={400}
            className="h-auto w-full rounded-lg"
            priority
          />
        </div>
      </section>

      <section aria-labelledby="missions-heading">
        <h2
          id="missions-heading"
          className="mb-8 text-2xl font-bold text-[var(--color-text)]"
        >
          Nos missions
        </h2>
        <div className="grid gap-8 sm:grid-cols-2">
          {missions.map((mission) => (
            <article
              key={mission.id}
              className="overflow-hidden rounded-lg border border-[#e5e7eb] bg-white shadow-sm"
            >
              <Image
                src={mission.image}
                alt={mission.alt}
                width={400}
                height={250}
                className="h-48 w-full object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-[var(--color-text)]">
                  {mission.title}
                </h3>
                <p className="mt-2">{mission.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

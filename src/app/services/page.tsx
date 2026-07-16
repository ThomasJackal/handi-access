import type { Metadata } from "next";
import Accordion, { type AccordionItem } from "@/components/Accordion";

export const metadata: Metadata = {
  title: "Nos services",
};

const services: AccordionItem[] = [
  {
    id: "ateliers",
    title: "Ateliers découverte",
    content:
      "Sessions de 2h en petit groupe (6 personnes max) : navigation web, messagerie électronique, démarches administratives en ligne. Matériel fourni, aucun prérequis.",
  },
  {
    id: "domicile",
    title: "Accompagnement à domicile",
    content:
      "Un intervenant formé se déplace chez vous, sur rendez-vous. Durée : 1h à 2h par séance, à votre rythme. Disponible en Seine-Saint-Denis.",
  },
  {
    id: "audit",
    title: "Audit d'accessibilité numérique",
    content:
      "Analyse de votre site ou application selon le RGAA 4.1, avec rapport détaillé et plan d'action priorisé. Remis sous 15 jours ouvrés.",
  },
  {
    id: "formation",
    title: "Formation des aidants et professionnels",
    content:
      "Module de 3h pour les proches et professionnels du médico-social : bonnes pratiques, outils d'assistance, configuration des appareils.",
  },
];

const faq: AccordionItem[] = [
  {
    id: "gratuit",
    title: "Les services sont-ils gratuits ?",
    content:
      "Les ateliers collectifs sont gratuits grâce au financement des collectivités locales. L'accompagnement individuel peut faire l'objet d'une participation modulée selon vos ressources.",
  },
  {
    id: "eligibilite",
    title: "Qui peut bénéficier de l'accompagnement ?",
    content:
      "Toute personne en situation de handicap — moteur, visuel, auditif, cognitif ou psychique — ainsi que ses aidants familiaux ou professionnels.",
  },
  {
    id: "materiel",
    title: "Faut-il apporter son propre matériel ?",
    content:
      "Non, nous mettons à disposition ordinateurs et tablettes adaptés. Vous pouvez aussi venir avec votre appareil personnel si vous préférez.",
  },
  {
    id: "rdv",
    title: "Comment prendre rendez-vous ?",
    content:
      "Via le formulaire de contact de ce site, par téléphone au 01 23 45 67 89, ou en vous présentant à notre permanence du mardi de 14h à 17h.",
  },
  {
    id: "zone",
    title: "Intervenez-vous hors de Villepinte ?",
    content:
      "Oui, nous couvrons tout le département de la Seine-Saint-Denis (93). Des frais de déplacement peuvent s'appliquer au-delà de 20 km de Villepinte.",
  },
];

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="mb-3 text-3xl font-bold text-[var(--color-text)]">
        Nos services
      </h1>
      <p className="mb-12 text-[var(--color-text-muted)]">
        Tous nos services sont conçus pour s'adapter à votre situation et à votre rythme.
      </p>

      <section aria-labelledby="services-heading" className="mb-14">
        <h2
          id="services-heading"
          className="mb-5 text-xl font-bold text-[var(--color-text)]"
        >
          Prestations
        </h2>
        <Accordion items={services} />
      </section>

      <section aria-labelledby="faq-heading">
        <h2
          id="faq-heading"
          className="mb-5 text-xl font-bold text-[var(--color-text)]"
        >
          Questions fréquentes
        </h2>
        <Accordion items={faq} allowMultiple />
      </section>
    </div>
  );
}

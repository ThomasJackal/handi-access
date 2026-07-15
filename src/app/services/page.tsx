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
      "Sessions de 2h en petit groupe : navigation web, messagerie, démarches en ligne. Matériel fourni.",
  },
  {
    id: "domicile",
    title: "Accompagnement à domicile",
    content:
      "Intervenant formé se déplace chez vous, sur rendez-vous. Durée : 1h à 2h par séance.",
  },
  {
    id: "audit",
    title: "Audit d'accessibilité",
    content:
      "Analyse de votre site ou application selon le RGAA 4.1, avec rapport et plan d'action priorisé.",
  },
  {
    id: "formation",
    title: "Formation des aidants",
    content:
      "Module de 3h pour les proches et professionnels : bonnes pratiques, outils d'assistance, configuration.",
  },
];

const faq: AccordionItem[] = [
  {
    id: "gratuit",
    title: "Les services sont-ils gratuits ?",
    content:
      "Les ateliers collectifs sont gratuits grâce au financement des collectivités. L'accompagnement individuel peut faire l'objet d'une participation selon vos ressources.",
  },
  {
    id: "eligibilite",
    title: "Qui peut bénéficier de l'accompagnement ?",
    content:
      "Toute personne en situation de handicap — moteur, visuel, auditif, cognitif ou psychique — ainsi que ses aidants.",
  },
  {
    id: "materiel",
    title: "Faut-il apporter son propre matériel ?",
    content:
      "Non, nous mettons à disposition ordinateurs et tablettes. Vous pouvez aussi venir avec votre appareil personnel.",
  },
  {
    id: "rdv",
    title: "Comment prendre rendez-vous ?",
    content:
      "Via le formulaire de contact, par téléphone au 01 23 45 67 89, ou en vous présentant à notre permanence du mardi 14h–17h.",
  },
  {
    id: "zone",
    title: "Intervenez-vous hors de Villepinte ?",
    content:
      "Oui, nous couvrons tout le département de la Seine-Saint-Denis. Des frais de déplacement peuvent s'appliquer au-delà de 20 km.",
  },
];

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="mb-8 text-3xl font-bold text-[var(--color-text)]">
        Nos services
      </h1>

      <section aria-labelledby="services-heading" className="mb-12">
        <h2
          id="services-heading"
          className="mb-4 text-2xl font-bold text-[var(--color-text)]"
        >
          Prestations
        </h2>
        <Accordion items={services} />
      </section>

      <section aria-labelledby="faq-heading">
        <h2
          id="faq-heading"
          className="mb-4 text-2xl font-bold text-[var(--color-text)]"
        >
          Questions fréquentes
        </h2>
        <Accordion items={faq} />
      </section>
    </div>
  );
}

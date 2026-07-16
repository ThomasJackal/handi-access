import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="mb-3 text-3xl font-bold text-[var(--color-text)]">
        Nous contacter
      </h1>
      <p className="mb-10 text-[var(--color-text-muted)]">
        Remplissez le formulaire ci-dessous. Nous vous répondrons sous 48 heures ouvrées.{" "}
        <strong>
          Les champs marqués d&apos;un astérisque (
          <span aria-hidden="true">*</span>
          <span className="sr-only">astérisque</span>) sont obligatoires.
        </strong>
      </p>

      <section
        aria-labelledby="coordonnees-heading"
        className="mb-10 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-bg-subtle)] p-6"
      >
        <h2 id="coordonnees-heading" className="text-lg font-semibold text-[var(--color-text)]">
          Nos coordonnées
        </h2>
        <address className="mt-4 space-y-2 not-italic text-[var(--color-text-muted)]">
          <p>
            <a
              href="tel:+33123456789"
              aria-label="Appeler HandiAccès au 01 23 45 67 89"
              className="text-[var(--color-primary)]"
            >
              01 23 45 67 89
            </a>
          </p>
          <p>
            <a
              href="mailto:contact@handi-access.fr"
              aria-label="Envoyer un e-mail à contact@handi-access.fr"
              className="text-[var(--color-primary)]"
            >
              ✉ contact@handi-access.fr
            </a>
          </p>
          <p>12 rue de l&apos;Inclusion, 93420 Villepinte</p>
          <p>
            Permanence sur place :{" "}
            <time dateTime="Tu14:00/17:00">mardi de 14h à 17h</time>
          </p>
        </address>
      </section>

      <section aria-labelledby="form-heading">
        <h2 id="form-heading" className="mb-6 text-xl font-semibold text-[var(--color-text)]">
          Envoyer un message
        </h2>
        <ContactForm />
      </section>
    </div>
  );
}

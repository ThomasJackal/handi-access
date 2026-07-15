import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="mb-4 text-3xl font-bold text-[var(--color-text)]">
        Nous contacter
      </h1>
      <p className="mb-6">
        Remplissez le formulaire ci-dessous. Nous vous répondrons sous 48 heures
        ouvrées. Les champs marqués d&apos;un astérisque sont obligatoires.
      </p>

      <section aria-label="Coordonnées" className="mb-8 rounded-lg bg-[#f9fafb] p-4">
        <h2 className="text-lg font-semibold">Nos coordonnées</h2>
        <ul className="mt-2 space-y-1">
          <li>
            Téléphone : <a href="tel:0123456789">01 23 45 67 89</a>
          </li>
          <li>
            E-mail :{" "}
            <a href="mailto:contact@handi-access.fr">contact@handi-access.fr</a>
          </li>
          <li>Adresse : 12 rue de l&apos;Inclusion, 93420 Villepinte</li>
        </ul>
      </section>

      <ContactForm />
    </div>
  );
}

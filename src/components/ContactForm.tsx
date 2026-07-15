"use client";

import { useRef, useState, type FormEvent } from "react";

type FormData = {
  prenom: string;
  nom: string;
  email: string;
  sujet: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormData, string>>;

const initialData: FormData = {
  prenom: "",
  nom: "",
  email: "",
  sujet: "",
  message: "",
};

const sujetOptions = [
  { value: "", label: "Sélectionnez un sujet" },
  { value: "information", label: "Demande d'information" },
  { value: "rdv", label: "Prise de rendez-vous" },
  { value: "partenariat", label: "Partenariat" },
  { value: "autre", label: "Autre" },
];

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {};
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!data.prenom.trim()) errors.prenom = "Le prénom est obligatoire.";
  if (!data.nom.trim()) errors.nom = "Le nom est obligatoire.";
  if (!data.email.trim()) {
    errors.email = "L'adresse e-mail est obligatoire.";
  } else if (!emailPattern.test(data.email)) {
    errors.email = "L'adresse e-mail n'est pas valide.";
  }
  if (!data.sujet) errors.sujet = "Veuillez sélectionner un sujet.";
  if (!data.message.trim()) {
    errors.message = "Le message est obligatoire.";
  } else if (data.message.trim().length < 10) {
    errors.message = "Le message doit contenir au moins 10 caractères.";
  }

  return errors;
}

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>(initialData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [success, setSuccess] = useState(false);
  const summaryRef = useRef<HTMLDivElement>(null);

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    setSuccess(false);

    const validationErrors = validate(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      summaryRef.current?.focus();
      return;
    }

    setSuccess(true);
    setErrors({});
    setSubmitted(false);

    setTimeout(() => {
      setFormData(initialData);
      setSuccess(false);
    }, 4000);
  };

  const errorEntries = Object.entries(errors) as [keyof FormData, string][];

  const fieldIds: Record<keyof FormData, string> = {
    prenom: "prenom",
    nom: "nom",
    email: "email",
    sujet: "sujet",
    message: "message",
  };

  return (
    <form noValidate onSubmit={handleSubmit} className="space-y-6">
      {submitted && errorEntries.length > 0 && (
        <div
          ref={summaryRef}
          role="alert"
          tabIndex={-1}
          aria-labelledby="error-summary-title"
          className="rounded border-2 border-[var(--color-error)] bg-[#fef2f2] p-4"
        >
          <h2
            id="error-summary-title"
            className="font-bold text-[var(--color-error)]"
          >
            Le formulaire contient {errorEntries.length} erreur
            {errorEntries.length > 1 ? "s" : ""}
          </h2>
          <ul className="mt-2 list-disc pl-5">
            {errorEntries.map(([field, message]) => (
              <li key={field}>
                <a
                  href={`#${fieldIds[field]}`}
                  className="text-[var(--color-error)]"
                >
                  {message}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {success && (
        <div
          role="status"
          aria-live="polite"
          className="rounded border-2 border-[var(--color-primary)] bg-[#f0f7fa] p-4 font-semibold text-[var(--color-primary)]"
        >
          Votre message a bien été envoyé. Nous vous répondrons sous 48 heures
          ouvrées.
        </div>
      )}

      <div>
        <label htmlFor="prenom" className="block font-medium">
          Prénom <span aria-hidden="true">*</span>
          <span className="sr-only">(obligatoire)</span>
        </label>
        <input
          type="text"
          id="prenom"
          name="prenom"
          value={formData.prenom}
          onChange={(e) => handleChange("prenom", e.target.value)}
          aria-required="true"
          aria-invalid={errors.prenom ? "true" : "false"}
          aria-describedby={errors.prenom ? "prenom-error" : undefined}
          className={`mt-1 w-full rounded border px-3 py-2 ${
            errors.prenom
              ? "border-[var(--color-error)] border-2"
              : "border-[#d1d5db]"
          }`}
        />
        {errors.prenom && (
          <p
            id="prenom-error"
            role="alert"
            className="mt-1 text-sm text-[var(--color-error)]"
          >
            <span aria-hidden="true">⚠ </span>
            {errors.prenom}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="nom" className="block font-medium">
          Nom <span aria-hidden="true">*</span>
          <span className="sr-only">(obligatoire)</span>
        </label>
        <input
          type="text"
          id="nom"
          name="nom"
          value={formData.nom}
          onChange={(e) => handleChange("nom", e.target.value)}
          aria-required="true"
          aria-invalid={errors.nom ? "true" : "false"}
          aria-describedby={errors.nom ? "nom-error" : undefined}
          className={`mt-1 w-full rounded border px-3 py-2 ${
            errors.nom
              ? "border-[var(--color-error)] border-2"
              : "border-[#d1d5db]"
          }`}
        />
        {errors.nom && (
          <p
            id="nom-error"
            role="alert"
            className="mt-1 text-sm text-[var(--color-error)]"
          >
            <span aria-hidden="true">⚠ </span>
            {errors.nom}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="email" className="block font-medium">
          E-mail <span aria-hidden="true">*</span>
          <span className="sr-only">(obligatoire)</span>
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={(e) => handleChange("email", e.target.value)}
          aria-required="true"
          aria-invalid={errors.email ? "true" : "false"}
          aria-describedby={errors.email ? "email-error" : undefined}
          className={`mt-1 w-full rounded border px-3 py-2 ${
            errors.email
              ? "border-[var(--color-error)] border-2"
              : "border-[#d1d5db]"
          }`}
        />
        {errors.email && (
          <p
            id="email-error"
            role="alert"
            className="mt-1 text-sm text-[var(--color-error)]"
          >
            <span aria-hidden="true">⚠ </span>
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="sujet" className="block font-medium">
          Sujet <span aria-hidden="true">*</span>
          <span className="sr-only">(obligatoire)</span>
        </label>
        <select
          id="sujet"
          name="sujet"
          value={formData.sujet}
          onChange={(e) => handleChange("sujet", e.target.value)}
          aria-required="true"
          aria-invalid={errors.sujet ? "true" : "false"}
          aria-describedby={errors.sujet ? "sujet-error" : undefined}
          className={`mt-1 w-full rounded border px-3 py-2 ${
            errors.sujet
              ? "border-[var(--color-error)] border-2"
              : "border-[#d1d5db]"
          }`}
        >
          {sujetOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        {errors.sujet && (
          <p
            id="sujet-error"
            role="alert"
            className="mt-1 text-sm text-[var(--color-error)]"
          >
            <span aria-hidden="true">⚠ </span>
            {errors.sujet}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="message" className="block font-medium">
          Message <span aria-hidden="true">*</span>
          <span className="sr-only">(obligatoire)</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={formData.message}
          onChange={(e) => handleChange("message", e.target.value)}
          aria-required="true"
          aria-invalid={errors.message ? "true" : "false"}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={`mt-1 w-full rounded border px-3 py-2 ${
            errors.message
              ? "border-[var(--color-error)] border-2"
              : "border-[#d1d5db]"
          }`}
        />
        {errors.message && (
          <p
            id="message-error"
            role="alert"
            className="mt-1 text-sm text-[var(--color-error)]"
          >
            <span aria-hidden="true">⚠ </span>
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="btn-primary rounded px-6 py-3 font-semibold"
      >
        Envoyer
      </button>
    </form>
  );
}

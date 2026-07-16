import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import NavLink from "@/components/NavLink";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "HandiAccès — Inclusion numérique pour tous",
    template: "%s — HandiAccès",
  },
  description:
    "HandiAccès accompagne les personnes en situation de handicap dans leur usage du numérique, à Villepinte et en Île-de-France.",
};

const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/services", label: "Nos services" },
  { href: "/contact", label: "Contact" },
];

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <a href="#main-content" className="skip-link">
          Aller au contenu principal
        </a>
        <a href="#main-nav" className="skip-link">
          Aller à la navigation
        </a>

        <header className="border-b border-[var(--color-border)] bg-white shadow-sm" role="banner">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-4 py-4">
            <Link
              href="/"
              aria-label="HandiAccès — retour à l'accueil"
              className="flex items-center gap-2 text-xl font-bold text-[var(--color-primary)] no-underline hover:underline"
            >
              HandiAccès
            </Link>

            <nav id="main-nav" aria-label="Navigation principale">
              <ul className="flex flex-wrap gap-1 sm:gap-4" role="list">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <NavLink href={link.href} label={link.label} />
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </header>

        <main id="main-content" role="main" className="flex-1">
          {children}
        </main>

        <footer className="border-t border-[var(--color-border)] bg-[var(--color-bg-subtle)]" role="contentinfo">
          <div className="mx-auto max-w-5xl px-4 py-8">
            <nav aria-label="Liens légaux et accessibilité">
              <ul className="flex flex-wrap gap-4 text-sm" role="list">
                <li><a href="#">Mentions légales</a></li>
                <li><a href="#">Politique de confidentialité</a></li>
                <li><a href="#">Accessibilité : partiellement conforme</a></li>
              </ul>
            </nav>
            <p className="mt-4 text-sm text-[var(--color-text-muted)]">
              © 2026 HandiAccès — Association loi 1901
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}

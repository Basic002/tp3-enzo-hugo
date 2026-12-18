import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "La boîte à excuses du dev",
  description: "Déposez vos meilleures excuses, votez, et dégainez-en une quand la prod tombe.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>
        <header className="site-header">
          <Link href="/" className="brand">
            La boîte à excuses du dev
          </Link>
          <nav>
            <Link href="/">Toutes les excuses</Link>
          </nav>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}

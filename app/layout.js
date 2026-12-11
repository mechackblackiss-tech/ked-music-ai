import "./globals.css";

export const metadata = {
  title: "KED MUSIC AI — Studio de Création",
  description: "Créez vos chansons, scénarios vidéo et podcasts avec l'IA",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className="dark">
      <body className="bg-zinc-950 text-white antialiased">{children}</body>
    </html>
  );
}

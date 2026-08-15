import "./globals.css";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Données structurées globales pour Reda Alilouch

  return (
    <html lang="fr">
      <head>
        {/* Données structurées Schema.org */}
       
      </head>

      <body className="bg-white dark:bg-gray-950 overflow-hidden">
        {children} 
      </body>
    </html>
  );
}

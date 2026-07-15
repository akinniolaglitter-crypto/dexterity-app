import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dexterity | The Grand Curator",
  description: "Your dashboard of elegance for luxury event planning",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="light">
      <body className="bg-background text-on-surface font-body antialiased">
        {children}
      </body>
    </html>
  );
}

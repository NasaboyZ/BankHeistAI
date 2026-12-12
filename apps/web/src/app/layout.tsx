import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Bank Heist AI — Every conversation is a clue.',
  description:
    'Eine fiktive defensive Betrugsuntersuchung. Du entscheidest, wann die KI aufhört und der Mensch übernimmt.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de-CH">
      <body>{children}</body>
    </html>
  );
}

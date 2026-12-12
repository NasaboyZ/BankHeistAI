import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Bank Heist AI — Simulation',
  description: 'A fictional defensive fraud investigation simulation.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="de-CH"><body>{children}</body></html>;
}

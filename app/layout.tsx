import type { Metadata } from 'next';
import '../styles/globals.css';

export const metadata: Metadata = {
  title: 'PharmaHub - Premium Medicine Marketplace',
  description: 'Access the worlds finest pharmaceuticals from luxury to budget-friendly options',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang='en'>
      <body>{children}</body>
    </html>
  );
}

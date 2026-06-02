import './globals.css';

export const metadata = {
  title: 'VapingLaws — Vaping Laws, Reviews & Guides Worldwide',
  description: 'Expert verified content covering vaping laws, brand reviews & guides across 50+ countries.',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

import { PageSwitcher, Navbar, Footer } from './components';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <PageSwitcher />
        <Navbar />
        {children}
        <div className="section-spacer" />
        <Footer />
      </body>
    </html>
  );
}

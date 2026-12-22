import './globals.css';
import Providers from '@/components/Providers';
import Nav from '@/components/Nav';
import { site } from '@/lib/content';
export const metadata = { title: `${site.name} — ${site.role}`, description: site.intro };
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" /><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Jost:wght@300;400;500&family=Pinyon+Script&family=Caveat:wght@500&display=swap" />
      </head>
      <body><Providers><Nav />{children}</Providers></body>
    </html>
  );
}

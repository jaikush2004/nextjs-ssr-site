import './globals.css';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { site } from '../data/site';

// Poori website har request par server par render hogi (SSR)
export const dynamic = 'force-dynamic';

export const metadata = {
  metadataBase: new URL(process.env.SITE_URL || 'http://localhost:3000'),
  title: {
    default: `${site.name} | ${site.title}`,
    template: `%s | ${site.shortName}`,
  },
  description: site.intro,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

import type { Metadata } from 'next';
import { Cormorant_Garamond, DM_Sans } from 'next/font/google';
import './globals.css';
import { CurrencyProvider } from '@/context/CurrencyContext';
import { CartProvider } from '@/context/CartContext';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import CartDrawer from '@/components/layout/CartDrawer';
import CustomCursor from '@/components/animations/CustomCursor';
import ScrollProgressBar from '@/components/animations/ScrollProgressBar';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'VKaapi — Taste the Tradition',
  description: 'Authentic South Indian Filter Coffee. From the Hills of Coorg to Your Cup.',
  keywords: 'South Indian coffee, filter coffee, kaapi, Coorg coffee, UK, USA',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body className="bg-espresso text-off-white font-sans antialiased grain">
        <CurrencyProvider>
          <CartProvider>
            <CustomCursor />
            <ScrollProgressBar />
            <Header />
            <main>{children}</main>
            <CartDrawer />
            <Footer />
          </CartProvider>
        </CurrencyProvider>
      </body>
    </html>
  );
}

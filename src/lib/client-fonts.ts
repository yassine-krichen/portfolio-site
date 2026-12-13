import { Geist, Geist_Mono, Playfair_Display } from 'next/font/google';

// The client sites' own type pairs, used only in the client deliveries
// design sheets. Not preloaded: they sit far down the page.
const geist = Geist({ variable: '--font-geist', subsets: ['latin'], display: 'swap', preload: false });
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'], display: 'swap', preload: false });
const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  weight: ['700'],
  display: 'swap',
  preload: false,
});

export const clientFontVariables = `${geist.variable} ${geistMono.variable} ${playfair.variable}`;

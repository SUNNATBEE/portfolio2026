import { Onest, Playfair_Display } from 'next/font/google';

// Both families cover Cyrillic (for /ru) and latin-ext (Uzbek marks).
const onest = Onest({ subsets: ['latin', 'latin-ext', 'cyrillic'], variable: '--font-sans', display: 'swap' });
// Italic serif, used only for the accent word in headings.
const playfair = Playfair_Display({
  subsets: ['latin', 'latin-ext', 'cyrillic'],
  style: 'italic',
  variable: '--font-serif',
  display: 'swap',
});

export const fontVariables = `${onest.variable} ${playfair.variable}`;

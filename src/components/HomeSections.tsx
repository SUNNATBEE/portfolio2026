import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import Education from '@/components/Education';
import JsonLd from '@/components/JsonLd';
import Faq from '@/components/Faq';
import Experience from '@/components/Experience';
import Aidevix from '@/components/Aidevix';
import CeoAi from '@/components/CeoAi';
import Gallery from '@/components/Gallery';
import Skills from '@/components/Skills';
import Projects from '@/components/Projects';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import type { Locale } from '@/lib/i18n';
import { homeSchemas } from '@/lib/schema';

export default function HomeSections({ locale }: { locale: Locale }) {
  return (
    <>
      <JsonLd schemas={homeSchemas(locale)} />
      <Navbar locale={locale} />
      <main id="main">
        <Hero locale={locale} />
        <About locale={locale} />
        <Services locale={locale} />
        <Education locale={locale} />
        <Experience locale={locale} />
        <Aidevix locale={locale} />
        <CeoAi locale={locale} />
        <Gallery locale={locale} />
        <Skills locale={locale} />
        <Projects locale={locale} />
        <Faq locale={locale} />
        <Contact locale={locale} />
      </main>
      <Footer locale={locale} />
    </>
  );
}

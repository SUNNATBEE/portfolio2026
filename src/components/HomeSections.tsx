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
import Stage from '@/components/Stage';
import Motion from '@/components/Motion';
import { SITE } from '@/lib/data';
import { getDict, type Locale } from '@/lib/i18n';
import { homeSchemas } from '@/lib/schema';

// Runs before the first paint: play the opening once per session.
const INTRO = `try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&!sessionStorage.getItem('intro')&&scrollY<10){sessionStorage.setItem('intro','1');var c=document.documentElement.classList;c.add('intro');setTimeout(function(){c.remove('intro')},1900)}}catch(e){}`;

export default function HomeSections({ locale }: { locale: Locale }) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: INTRO }} />
      <JsonLd schemas={homeSchemas(locale)} />
      <Stage alt={`${SITE.name} — ${getDict(locale).role}`} />
      <Navbar locale={locale} />
      <main id="main">
        <Hero locale={locale} />
        <div className="after-hero">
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
        </div>
      </main>
      <Footer locale={locale} />
      <Motion />
    </>
  );
}

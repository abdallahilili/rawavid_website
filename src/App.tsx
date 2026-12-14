import { I18nProvider, useI18n, type Locale } from './i18n';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Partners from './components/Partners';
import Products from './components/Products';
import Services from './components/Services';
import Process from './components/Process';
import Technologies from './components/Technologies';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import JourneyDock from './components/journey/JourneyDock';
import JourneyEnd from './components/journey/JourneyEnd';
import { useScrollRefresh } from './hooks/useScrollRefresh';

function Page() {
  const { t, locale } = useI18n();
  useScrollRefresh(locale);

  return (
    <>
      <a className="skip-link" href="#main">
        {t.a11y.skip}
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Services />
        <Products />
        <Partners />
        <Process />
        <Technologies />
        <FAQ />
        <JourneyEnd />
        <Contact />
      </main>
      <Footer />
      <JourneyDock />
    </>
  );
}

export default function App({ initialLocale }: { initialLocale: Locale }) {
  return (
    <I18nProvider initialLocale={initialLocale}>
      <Page />
    </I18nProvider>
  );
}

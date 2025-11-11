import AOS from 'aos';

import { useEffect } from 'react';
import AboutSection from './components/AboutSection';
import ContactUs from './components/ContactUs';
import CTASection from './components/CTASection';
import FaqsSection from './components/FaqsSection';
import Footer from './components/Footer';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import LogoSection from './components/LogoSection';
import ProcessToWriteSection from './components/ProcessToWriteSection';
import ScrollToTop from './components/ScrollToTop';
import ServiceSection from './components/ServiceSection';
import TestimonialsSection from './components/TestimonialsSection';

export default function App() {
  // const NODE_ENV = import.meta.env;

  useEffect(() => {
    AOS.init({
      disable: 'phone',
      duration: 700,
      easing: 'ease-out-cubic',
      mirror: true,
    });
    AOS.refresh();
  }, []);

  return (
    <>
      <Header />
      <main className={'relative'}>
        <div
          className={
            'bg-gradient-to-tr from-primary-50 to-primary-50 absolute inset-0 h-full w-full -z-10'
          }
        />
        <HeroSection />
        <LogoSection />
        <AboutSection />
        <ServiceSection />
        <ProcessToWriteSection />
        <TestimonialsSection />
        <FaqsSection />
        <CTASection />
        <ContactUs />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}

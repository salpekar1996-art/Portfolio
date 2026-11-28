import { useEffect } from 'react';
import { useLocation } from 'react-router';
import Header from '../components/Header';
import Hero from '../components/Hero';
import { AboutSnippet } from '../components/AboutSnippet';
import { Projects } from '../components/Projects';
import { CreativeWork } from '../components/CreativeWork';
import { Footer } from '../components/Footer';
import { CustomCursor } from '../components/CustomCursor';

export function Home() {
  const { hash } = useLocation();

  // Scroll to hash section after navigation (e.g. coming from /about → /#work)
  useEffect(() => {
    if (!hash) return;
    const id = hash.replace('#', '');
    // Small delay to let the page paint before scrolling
    const timer = setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 80);
    return () => clearTimeout(timer);
  }, [hash]);

  return (
    <div className="relative min-h-screen bg-background text-foreground antialiased w-full">
      <CustomCursor />
      <Header />
      <main className="relative">
        <Hero />
        <div className="w-full h-px bg-border" />
        <AboutSnippet />
        <div className="w-full h-px bg-border" />
        <Projects />
        <div className="w-full h-px bg-border relative z-20 -mt-[50vh]" />
        <CreativeWork />
        <div className="w-full h-px bg-border" />
      </main>
      <Footer />
    </div>
  );
}

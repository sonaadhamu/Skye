import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Stats } from './components/Stats';
import { TextSection1 } from './components/TextSection1';
import { Services } from './components/Services';
import { Process } from './components/Process';
import { TextSection2, TextSection3 } from './components/TextSections';
import { Pricing } from './components/Pricing';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { Cursor } from './components/Cursor';

export default function App() {
  return (
    <div className="min-h-screen bg-bg-deep selection:bg-accent-primary selection:text-white scroll-smooth flex flex-col">
      <Cursor />
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Stats />
        <TextSection1 />
        <Services />
        <Process />
        <TextSection2 />
        <TextSection3 />
        <Pricing />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

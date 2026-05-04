import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Schemes from './components/Schemes';
import Services from './components/Services';
import Impact from './components/Impact';
import Gallery from './components/Gallery';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white selection:bg-orange-100 selection:text-orange-900 font-sans tracking-tight">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Gallery />
        <Schemes />
        <Impact />
      </main>
      <Footer />
    </div>
  );
}

export default App;

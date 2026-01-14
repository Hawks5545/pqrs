// src/App.js
import React from 'react';

// Estilos modularizados
import './/styles/base/reset.css';
import './styles/base/variables.css';
import './styles/base/animations.css';
import './styles/layout/main.css';
import './styles/layout/header.css';
import './styles/layout/footer.css';
import './styles/components/cards.css';
import './styles/components/buttons.css';
import './styles/sections/informate.css';
import './styles/sections/how-it-works.css';
import './styles/sections/inquiry-section.css';
import './styles/sections/carousel.css';
import './styles/utils/responsive.css';
import './styles/utils/effects.css';


// Componentes
import Header from './components/common/Header';
import CarouselHome from './components/home/CarouselHome';
import InfoCards from './components/home/InfoCards';
import InquirySection from './components/home/InquirySection';
import HowItWorks from './components/home/HowItWorks';
import Footer from './components/common/Footer';

function App() {
  return (
    <div className="App">
      <Header />
      <main className="App-main">
        {/* Sección Inicio */}
        <section id="home">
          <CarouselHome />
        </section>

        {/* Sección Informate */}
        <section id="informate" className="section-informate">
          <InfoCards />
        </section>

        {/* Sección ¿Cómo funciona? */}
        <section id="how-it-works" className="section-how-it-works">
          <HowItWorks />
        </section>

        {/* Sección ¿Tienes una inquietud? */}
        <section className="section-inquiry">
          <InquirySection />
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
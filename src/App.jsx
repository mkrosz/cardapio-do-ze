import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Menu from './components/Menu.jsx';
import Promotions from './components/Promotions.jsx';
import InfoSection from './components/InfoSection.jsx';
import Footer from './components/Footer.jsx';
import WhatsAppButton from './components/WhatsAppButton.jsx';

// Componente raiz: compõe todas as seções da landing page.
export default function App() {
  return (
    <>
      <Header />
      <main id="conteudo">
        <Hero />
        <Menu />
        <Promotions />
        <InfoSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}

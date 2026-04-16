import { useEffect } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { PackageDetail } from './pages/PackageDetail';

function App() {
  useEffect(() => {
    const html = document.documentElement;

    // 1. Declarar idioma español → el navegador NO ofrece traducción automática
    html.setAttribute('lang', 'es');

    // 2. Bloquear Google Translate / navegadores que usen el atributo translate
    html.setAttribute('translate', 'no');

    // 3. Meta notranslate para Google Translate (versión más agresiva)
    const existing = document.querySelector('meta[name="google"]');
    if (!existing) {
      const meta = document.createElement('meta');
      meta.setAttribute('name', 'google');
      meta.setAttribute('content', 'notranslate');
      document.head.appendChild(meta);
    }
  }, []);

  return (
    <Router>
      <div className="min-h-screen bg-teal-50 font-sans text-teal-900 selection:bg-cyan-200 selection:text-teal-900 flex flex-col">
        <Navbar />
        <div className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/package/:id" element={<PackageDetail />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
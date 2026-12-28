import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ContentProvider } from './context/ContentContext';
import { LanguageProvider } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
import { EditMediaPage } from './pages/EditMediaPage';
import { HomePage } from './pages/HomePage';
import { WorkArchivePage } from './pages/WorkArchivePage';

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [pathname, hash]);

  return null;
}

export function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <ContentProvider>
          <BrowserRouter>
            <ScrollManager />
            <div className="portfolio-root flex min-h-screen flex-col">
              <Navbar />
              <div className="flex-1">
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/work" element={<WorkArchivePage />} />
                  <Route path="/edit-media" element={<EditMediaPage />} />
                  <Route path="*" element={<HomePage />} />
                </Routes>
              </div>
              <Footer />
            </div>
          </BrowserRouter>
        </ContentProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;

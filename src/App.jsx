import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import { StockProvider } from './context/StockContext';
import Home from './pages/Home';
import Licence from './pages/Licence';
import Pharmacist from './pages/Pharmacist';
import Stock from './pages/Stock';
import About from './pages/About';
import Contact from './pages/Contact';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <StockProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/licence" element={<Licence />} />
            <Route path="/pharmacist" element={<Pharmacist />} />
            <Route path="/stock" element={<Stock />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </StockProvider>
    </BrowserRouter>
  );
}
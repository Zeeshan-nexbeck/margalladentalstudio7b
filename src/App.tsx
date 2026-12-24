import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Layout from '@/components/Layout';
import ScrollTop from '@/components/ScrollTop';
import Home from '@/pages/Home';
import Services from '@/pages/Services';
import About from '@/pages/About';
import Contact from '@/pages/Contact';
import NotFound from '@/pages/NotFound';

const pageTitles: Record<string, string> = {
  '/': 'Margalla Dental Studio | Gentle, Modern Dentistry in Islamabad',
  '/services': 'Services | Margalla Dental Studio Islamabad',
  '/about': 'About Us | Margalla Dental Studio Islamabad',
  '/contact': 'Contact & Booking | Margalla Dental Studio Islamabad',
};

function TitleManager() {
  const { pathname } = useLocation();
  useEffect(() => {
    document.title = pageTitles[pathname] ?? 'Margalla Dental Studio';
  }, [pathname]);
  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollTop />
      <TitleManager />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

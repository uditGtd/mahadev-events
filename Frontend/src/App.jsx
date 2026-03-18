import './App.css'
import Home from './pages/Home/Home'
import About from './pages/About/About'
import Services from './pages/Services/Services'
import ServiceDetail from './pages/ServiceDetail/ServiceDetail'
import Gallery from './pages/Gallery/Gallery'
import Testimonials from './pages/Testimonials/Testimonials'
import Faqs from './pages/Faqs/Faqs'
import Contact from './pages/Contact/Contact'
import LatestNewsPage from './pages/LatestNews/LatestNews'
import LatestNewsDetail from './pages/LatestNewsDetail/LatestNewsDetail'
import PrivacyPolicy from './pages/PrivacyPolicy/PrivacyPolicy'
import TermsConditions from './pages/TermsConditions/TermsConditions'
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Route, Routes } from 'react-router-dom';
import { Navbar } from './components/Navbar/Navbar';
import { Footer } from './components/Footer/Footer';
import ScrollToTop from './components/ScrollToTop';
import FloatingButtons from './components/FloatingButtons/FloatingButtons';
import CursorHearts from './components/CursorHearts/CursorHearts';

function App() {

  return (
    <>
      <ScrollToTop />
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/:slug" element={<ServiceDetail />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/testimonials" element={<Testimonials />} />
        <Route path="/faqs" element={<Faqs />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/news" element={<LatestNewsPage />} />
        <Route path="/news/:slug" element={<LatestNewsDetail />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-conditions" element={<TermsConditions />} />
      </Routes>
      <Footer/>
      <FloatingButtons />
      <CursorHearts />
    </>
  )
}

export default App

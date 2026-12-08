import React, { useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import './App.css';
import Header from './components/Header/Header';
import Reviews from './components/Reviews/Reviews';
import Price from './components/Price/Price';
import Service from './components/Service/Service';
import Photo from './components/Photo/Photo';
import About from './components/About/About';
import Contacts from './components/Contacts/Contacts';
import Footer from './components/Footer/Footer';
import ScrollButton from './components/ScrollBtn/ScrollBtn';
import Navigation from './components/Navigation/Navigation';
import Popup from './components/Popup/Popup';
import CookieConsent from './components/CookieConsent/CookieConsent';
import PrivacyPolicyPage from './pages/PrivacyPolicy/PrivacyPolicyPage';
import { photos } from './utils/const';
import ScrollToTop from './components/ScrollToTop/ScrollToTop';
import AnalyticsConsentPage from './pages/PrivacyPolicy/AnalyticsConsentPage';

function HomePage({ openPopup }) {
  return (
    <main className="content" id="top">
      <About />
      <Photo photos={photos} />
      <Service />
      <Price openPopup={openPopup} />
      <Reviews />
      <Contacts />
    </main>
  );
}

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [showCookieSettings, setShowCookieSettings] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  function openPopup() {
    setIsOpen(true);
  }
  function closePopup() {
    setIsOpen(false);
  }

  function openCookieSettings(e) {
    e.preventDefault();
    setShowCookieSettings(true);
  }

  return (
    <div className="page">
      <ScrollToTop />
      <Header />
      {isHome && <Navigation />}
      <Popup isOpen={isOpen} onClose={closePopup} />

      <Routes>
        <Route path="/" element={<HomePage openPopup={openPopup} />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
              <Route path="/analytics-consent" element={<AnalyticsConsentPage />} />
      </Routes>

      <ScrollButton />
      <Footer onCookieSettingsClick={openCookieSettings} />

      <CookieConsent />

      {showCookieSettings && (
        <CookieConsent forceShow onClose={() => setShowCookieSettings(false)} />
      )}
    </div>
  );
}

export default App;

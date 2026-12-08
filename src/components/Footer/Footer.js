import { Link } from 'react-router-dom';
import "./Footer.css";
import { AppButton, AppContacts, AppLogo, AppSchedule } from "../Header/Header";

function Footer({ onCookieSettingsClick }) {
  return (
    <footer className="footer" id="footer">
      <AppLogo />
      <AppContacts />
      <AppSchedule />
      <AppButton href="tel:+73812633310">Запись на прием</AppButton>

      <div className="footer__legal">
        <Link to="/privacy-policy" className="footer__legal-link">
          Политика обработки персональных данных
        </Link>
        <Link to="/analytics-consent" className="footer__legal-link">
          Согласие на аналитику
        </Link>
        <a href="#" className="footer__legal-link" onClick={onCookieSettingsClick}>
          Настройки cookie
        </a>
      </div>
    </footer>
  );
}

export default Footer;
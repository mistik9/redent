import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getConsent, applyConsent } from '../../utils/consent';
import './CookieConsent.css';

function CookieConsent({ forceShow, onClose }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = getConsent();

    if (forceShow) {
      setVisible(true);
      return;
    }

    if (consent === 'accepted') {
      applyConsent('accepted');
      setVisible(false);
    } else if (consent === 'declined') {
      setVisible(false);
    } else {
      setVisible(true);
    }
  }, [forceShow]);

  function handleAccept() {
    applyConsent('accepted');
    setVisible(false);
    if (onClose) onClose();
  }

  function handleDecline() {
    applyConsent('declined');
    setVisible(false);
    if (onClose) onClose();
  }

  if (!visible) return null;

  return (
    <div className="cookie-consent" role="dialog" aria-live="polite" aria-label="Согласие на обработку данных">
      <p className="cookie-consent__text">
        Мы используем cookie и Яндекс.Метрику для анализа посещаемости и улучшения сайта.
        Нажимая «Принять», вы даете согласие на обработку данных о посещении сайта. Вы можете
        отказаться от аналитики — это не повлияет на доступность сайта.
      </p>
      <div className="cookie-consent__links">
        <Link to="/privacy-policy" className="cookie-consent__link">
          Политика обработки персональных данных
        </Link>
        <Link to="/analytics-consent" className="cookie-consent__link">
          Согласие на аналитику
        </Link>
      </div>
      <div className="cookie-consent__buttons">
        <button type="button" className="cookie-consent__btn cookie-consent__btn_accept" onClick={handleAccept}>
          Принять
        </button>
        <button type="button" className="cookie-consent__btn cookie-consent__btn_decline" onClick={handleDecline}>
          Отклонить
        </button>
      </div>
    </div>
  );
}

export default CookieConsent;
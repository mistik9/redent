import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { scrollToTop } from '../ScrollBtn/ScrollBtn';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    scrollToTop('smooth');
  }, [pathname]);

  return null;
}

export default ScrollToTop;
import React, { useState, useEffect } from 'react';
import { FaArrowCircleUp } from 'react-icons/fa';
import "./ScrollBtn.css";

export function scrollToTop(behavior = 'smooth') {
  window.scrollTo({ top: 0, behavior });
}


function ScrollButton({ threshold = 300 }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function toggleVisible() {
      setVisible(document.documentElement.scrollTop > threshold);
    }

    window.addEventListener('scroll', toggleVisible);
    return () => window.removeEventListener('scroll', toggleVisible);
  }, [threshold]);

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <button className="button" style={{ display: visible ? 'block' : 'none' }}>
      <FaArrowCircleUp onClick={() => scrollToTop('smooth')} />
    </button>
  );
}

export default ScrollButton;
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./Navigation.css";
import AnchorLink from "react-anchor-link-smooth-scroll";

function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === "/";

  function toggleMenu() {
    setIsMenuOpen((prev) => !prev);
  }

  function closeMenu() {
    setIsMenuOpen(false);
  }

  function handleNavClick(hash) {
    return (e) => {
      closeMenu();
      if (!isHome) {
        e.preventDefault();
        navigate("/");
        setTimeout(() => {
          const el = document.querySelector(hash);
          if (el) el.scrollIntoView({ behavior: "smooth" });
        }, 100);
      }
    };
  }

  const navLinks = [
    { href: "#about", label: "О клинике" },
    { href: "#photo", label: "Фото" },
    { href: "#service", label: "Услуги" },
    { href: "#price", label: "Стоимость услуг" },
    { href: "#reviews", label: "Отзывы" },
    { href: "#contacts", label: "Контакты" },
  ];

  return (
    <nav className="nav">
      <div className={!isMenuOpen ? "nav__list nav__list_hide  " : "nav__list"}>
        {navLinks.map(({ href, label }) =>
          isHome ? (
            <AnchorLink
              key={href}
              href={href}
              className="nav__list-item"
              onClick={closeMenu}
            >
              {label}
            </AnchorLink>
          ) : (
            <a
              key={href}
              href={href}
              className="nav__list-item"
              onClick={handleNavClick(href)}
            >
              {label}
            </a>
          )
        )}
      </div>
      <button
        className={isMenuOpen ? "nav__menu nav__menu_open " : "nav__menu"}
        onClick={toggleMenu}
      >
        <span className="nav__menu-line"></span>
        <span className="nav__menu-line"></span>
        <span className="nav__menu-line"></span>
      </button>
    </nav>
  );
}
export default Navigation;
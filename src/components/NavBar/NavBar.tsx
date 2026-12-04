import { useState } from "react";
import { NavigateFunction, useNavigate } from "react-router-dom";
import "./NavBar.css";

export interface NavItem {
  id: string;
  label: string;
  route: string;
}

export interface NavBarProps {
  brand: string;
  items: NavItem[];
  onBrandSelect: () => void;
}

export default function NavBar({ brand, items, onBrandSelect }: NavBarProps) {
  const navigate: NavigateFunction = useNavigate();

  const [isOpen, setIsOpen] = useState(false);

  const handleItem = (item: NavItem) => {
    setIsOpen(false);
    navigate(item.route);
  };

  return (
    <header className="navbar">
      <nav className="navbar__bar" aria-label="Main">
        <button type="button" className="navbar__brand" onClick={onBrandSelect}>
          {brand}
        </button>

        <button
          type="button"
          className="navbar__toggle"
          aria-expanded={isOpen}
          aria-controls="navbar-menu"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          onClick={() => setIsOpen((open) => !open)}
        >
          <span className="navbar__toggle-line" />
          <span className="navbar__toggle-line" />
          <span className="navbar__toggle-line" />
        </button>

        <ul
          id="navbar-menu"
          className={`navbar__menu${isOpen ? " navbar__menu--open" : ""}`}
        >
          {items.map((item) => (
            <li key={item.id} className="navbar__item">
              <button
                type="button"
                className="navbar__link"
                onClick={() => handleItem(item)}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

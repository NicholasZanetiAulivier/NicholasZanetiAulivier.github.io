import { NavigateFunction, useNavigate } from "react-router-dom";
import { NavItem } from "../../data/site";
import "./Footer.css";

export interface FooterSocialLink {
  id: string;
  label: string;
  href: string;
}

export interface FooterPageLink {
  id: string;
  label: string;
  onSelect: () => void;
}

export interface FooterProps {
  siteName: string;
  about: string;
  socialLinks: FooterSocialLink[];
  pageLinks: NavItem[];
}

export default function Footer({ siteName, about, socialLinks, pageLinks }: FooterProps) {
  const navigate: NavigateFunction = useNavigate();

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__about">
          <p className="footer__brand">{siteName}</p>
          <p className="footer__text">{about}</p>
        </div>

        <nav className="footer__column" aria-labelledby="footer-explore">
          <h2 id="footer-explore" className="footer__heading">Explore</h2>
          <ul className="footer__list">
            {pageLinks.map((link) => (
              <li key={link.id}>
                <button type="button" className="footer__link" onClick={() => navigate(link.route)}>
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="footer__column" aria-labelledby="footer-connect">
          <h2 id="footer-connect" className="footer__heading">Connect</h2>
          <ul className="footer__list">
            {socialLinks.map((link) => (
              <li key={link.id}>
                <a
                  className="footer__link"
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="footer__legal">
        <p className="footer__legal-text">
          © {new Date().getFullYear()} {siteName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

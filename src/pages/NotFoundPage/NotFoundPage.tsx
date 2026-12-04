import { NavigateFunction, useLocation, useNavigate } from "react-router-dom";
import Button from "../../components/Button/Button";
import Footer from "../../components/Footer/Footer";
import NavBar from "../../components/NavBar/NavBar";
import {
  footerAbout,
  footerPages,
  navItems,
  siteName,
  socialLinks,
} from "../../data/site";
import "./NotFoundPage.css";

export default function NotFoundPage() {
  const navigate: NavigateFunction = useNavigate();
  const { pathname } = useLocation();

  return (
    <div className="not-found-page">
      <NavBar
        brand={siteName}
        items={navItems}
        onBrandSelect={() => navigate("/")}
      />

      <main className="not-found-page__main">
        <section className="not-found-page__inner" aria-labelledby="not-found-title">
          <p className="not-found-page__code" aria-hidden="true">404</p>
          <h1 id="not-found-title" className="not-found-page__title">
            This page doesn't exist.
          </h1>
          <p className="not-found-page__text">
            There is nothing at <code className="not-found-page__path">{pathname}</code>.
            The link may be broken, or the page may not be built yet.
          </p>
          <div className="not-found-page__actions">
            <Button onClick={() => navigate("/")}>Back to home</Button>
            <Button variant="secondary" onClick={() => navigate(-1)}>
              Go back
            </Button>
          </div>
        </section>
      </main>

      <Footer
        siteName={siteName}
        about={footerAbout}
        socialLinks={socialLinks}
        pageLinks={footerPages}
      />
    </div>
  );
}

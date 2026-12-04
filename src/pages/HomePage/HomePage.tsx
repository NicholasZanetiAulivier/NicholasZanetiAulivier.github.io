import { NavigateFunction, useNavigate } from "react-router-dom";
import Footer from "../../components/Footer/Footer";
import Hero from "../../components/Hero/Hero";
import NavBar from "../../components/NavBar/NavBar";
import OptionCard from "../../components/OptionCard/OptionCard";
import Section from "../../components/Section/Section";
import { formalOptions, toolOptions } from "../../data/options";
import {
  footerAbout,
  footerPages,
  heroContent,
  navItems,
  siteName,
  socialLinks,
} from "../../data/site";
import "./HomePage.css";

function scrollToSection(id: string): void {
  document.getElementById(id)?.scrollIntoView({ block: "start" });
}

export default function HomePage() {
  let navigate: NavigateFunction = useNavigate();

  return (
    <div className="home-page">
      <NavBar
        brand={siteName}
        items={navItems}
        onBrandSelect={() => navigate("home")}
      />

      <main className="home-page__main">
        <Hero
          title={heroContent.title}
          subtitle={heroContent.subtitle}
          primaryAction={{ label: "Browse profile", onClick: () => scrollToSection("formal") }}
          secondaryAction={{ label: "Open tools", onClick: () => scrollToSection("tools") }}
        />

        <Section
          variant="formal"
          title="Profile"
          description="My CV, writing and other formal pages."
        >
          {formalOptions.map((option) => (
            <OptionCard
              key={option.id}
              title={option.title}
              thumbnail={option.thumbnail}
              route={option.route}
            />
          ))}
        </Section>

        <Section
          variant="tools"
          title="Tools"
          description="Small utilities that are always online."
        >
          {toolOptions.map((option) => (
            <OptionCard
              key={option.id}
              title={option.title}
              thumbnail={option.thumbnail}
              route={option.route}
            />
          ))}
        </Section>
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

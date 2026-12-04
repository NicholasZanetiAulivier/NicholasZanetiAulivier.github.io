
export interface NavItem {
  id: string;
  label: string;
  route: string;
}

export interface SocialLink {
  id: string;
  label: string;
  href: string;
}

export const siteName = "Nicholas Zaneti Aulivier";

export const navItems: NavItem[] = [
  { id: "home", label: "Home", route: "home" },
  { id: "profile", label: "Profile", route: "profile" },
  { id: "tools", label: "Tools", route: "tools" },
  { id: "about", label: "About", route: "about" },
  { id: "contact", label: "Contact", route: "contact" },
];

export const heroContent = {
  title: "Software, writing and small tools that stay online.",
  subtitle:
    "A personal home for my CV, blog posts and a growing set of utilities. Replace this text with a short introduction about who you are and what you build.",
};

export const footerAbout =
  "A site for my tools and professional profile. Follow my Github and LinkedIn to see what I'm currently working on";

export const socialLinks: SocialLink[] = [
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/nicholas-zaneti-aulivier" },
  { id: "github", label: "GitHub", href: "https://github.com/NicholasZanetiAulivier" },
];

export const footerPages: NavItem[] = [
  { id: "footer-home", label: "Home", route: "home" },
  { id: "footer-cv", label: "CV", route: "cv" },
  { id: "footer-blog", label: "Blog", route: "blog" },
  { id: "footer-tools", label: "Tools", route: "tools" },
  { id: "footer-contact", label: "Contact", route: "contact" },
];

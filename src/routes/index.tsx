import { createFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/portfolio/SiteNav";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Projects } from "@/components/portfolio/Projects";
import { Testimonials } from "@/components/portfolio/Testimonials";
import { Skills } from "@/components/portfolio/Skills";
import { Contact } from "@/components/portfolio/Contact";
import { SiteFooter } from "@/components/portfolio/SiteFooter";

const SITE_URL = "https://deepshikhashah.com";
const title = "Deepshikha Shah — Data Scientist, Founder & Digital Strategist";
const description =
  "Incoming data scientist and founder working across public health, digital strategy, and emerging tech — dashboards for health ministries, national research studies, UN communications, and blockchain education in Africa.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: `${SITE_URL}/` },
      { property: "og:site_name", content: "Deepshikha Shah" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Deepshikha Shah",
          jobTitle: "Data Scientist, Founder & Digital Strategist",
          description,
          email: "mailto:deepshikha.kenya@gmail.com",
          address: { "@type": "PostalAddress", addressLocality: "Lalitpur", addressCountry: "NP" },
          sameAs: [
            "https://www.linkedin.com/in/deepshikhashah/",
            "https://x.com/onchainlayla",
          ],
          url: `${SITE_URL}/`,
        }),
      },
    ],
  }),
  component: PortfolioPage,
});


function PortfolioPage() {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <SiteNav />
      <main id="main-content">
        <Hero />
        <About />
        <Projects />
        <Testimonials />
        <Skills />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
}

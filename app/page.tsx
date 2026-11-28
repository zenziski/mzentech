import Hero from "@/components/Hero";
import Manifesto from "@/components/Manifesto";
import Projects from "@/components/Projects";
import Capabilities from "@/components/Capabilities";
import Contact from "@/components/Contact";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "mzen.tech",
  description:
    "Consultoria independente de tecnologia que cria, moderniza e cuida de sistemas para empresas que não podem parar.",
  areaServed: ["BR", "Global"],
  knowsAbout: [
    "Arquitetura de software",
    "Sistemas distribuídos",
    "Engenharia de IA",
    "Modernização de sistemas legados",
  ],
  email: "matheus.zenziski@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "São Paulo",
    addressCountry: "BR",
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Hero />
      <Manifesto />
      <Projects />
      <Capabilities />
      <Contact />
    </>
  );
}

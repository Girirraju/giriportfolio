import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Experience, Lab, Skills, WhatIDo, Wins, Work } from "@/components/site/Sections";
import { Contact, Footer } from "@/components/site/Contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Giridharan R — AI Engineer & Cloud Developer" },
      {
        name: "description",
        content:
          "Portfolio of Giridharan R — B.Tech CSE (Cloud) at SRM IST, AI engineering intern, AWS Solutions Architect, hackathon winner and provisional patent filer.",
      },
      { property: "og:title", content: "Giridharan R — AI Engineer & Cloud Developer" },
      {
        property: "og:description",
        content:
          "Legal AI, maritime RL routing, multi-agent systems and AWS cloud. 2 AI internships · 4 hackathon podiums · 4 certifications.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="flex min-h-screen flex-col bg-ink text-paper">
      <div className="noise-overlay" aria-hidden="true" />
      <Header />
      <main className="flex-1">
        <Hero />
        <WhatIDo />
        <Work />
        <Experience />
        <Lab />
        <Skills />
        <Wins />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

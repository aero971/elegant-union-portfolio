import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/biodata/Navbar";
import { Hero } from "@/components/biodata/Hero";
import { About } from "@/components/biodata/About";
import { Family } from "@/components/biodata/Family";
import { FamilyTree } from "@/components/biodata/FamilyTree";
import { Career } from "@/components/biodata/Career";
import { Lifestyle } from "@/components/biodata/Lifestyle";
import { Contact } from "@/components/biodata/Contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Rushikesh Patil — Marriage Biodata" },
      {
        name: "description",
        content:
          "An elegant marriage biodata for Rushikesh Patil — about, family, career and contact.",
      },
      { property: "og:title", content: "Rushikesh Patil — Marriage Biodata" },
      {
        property: "og:description",
        content: "Modern, elegant matrimonial biodata.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="bg-background text-foreground">
      <Navbar />
      <Hero />
      <About />
      <Career />
      <FamilyTree />
      <Family />
      <Lifestyle />
      <Contact />
    </main>
  );
}

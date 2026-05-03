import { motion } from "framer-motion";
import { SectionHeading } from "./About";

const items = [
  {
    year: "2024 — Present",
    title: "Senior Software Engineer",
    place: "Atlas Cloud, Pune",
    note: "Leading the platform team, building distributed systems for enterprise customers.",
    current: true,
  },
  {
    year: "2020 — 2024",
    title: "Software Engineer",
    place: "Northwind Labs, Bengaluru",
    note: "Shipped a payments product from zero to 1M+ users. Promoted twice.",
  },
  {
    year: "2018 — 2020",
    title: "M.Tech, Computer Science",
    place: "IIT Bombay",
    note: "Specialised in distributed systems. Graduated with distinction.",
  },
  {
    year: "2014 — 2018",
    title: "B.E. Information Technology",
    place: "COEP Pune",
    note: "Class representative, robotics club lead.",
  },
];

export function Career() {
  return (
    <section id="career" className="py-28 px-6 bg-secondary/40">
      <div className="mx-auto max-w-4xl">
        <SectionHeading eyebrow="04 — Journey" title="Education & Career" />
        <div className="mt-20 relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border" />
          <ul className="space-y-12">
            {items.map((it, i) => (
              <motion.li
                key={it.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="relative md:grid md:grid-cols-2 md:gap-12"
              >
                <span
                  className={`absolute left-4 md:left-1/2 -translate-x-1/2 top-2 w-3 h-3 rounded-full ${
                    it.current ? "bg-gold ring-4 ring-gold/20" : "bg-border"
                  }`}
                />
                <div className={`pl-12 md:pl-0 ${i % 2 === 0 ? "md:text-right md:pr-12" : "md:col-start-2 md:pl-12"}`}>
                  <span className="text-xs tracking-[0.2em] uppercase text-gold">
                    {it.year}
                    {it.current && <span className="ml-2 text-foreground">· Current</span>}
                  </span>
                  <h3 className="mt-2 font-display text-2xl">{it.title}</h3>
                  <p className="text-sm text-muted-foreground">{it.place}</p>
                  <p className="mt-3 text-sm leading-relaxed text-foreground/80">{it.note}</p>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

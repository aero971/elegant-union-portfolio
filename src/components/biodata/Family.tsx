import { motion } from "framer-motion";
import { SectionHeading } from "./About";
import { Briefcase, Heart, Users } from "lucide-react";

const cards = [
  {
    icon: Heart,
    title: "Father",
    name: "Ramchandra Patil",
    detail: "Retired School Principal · A man of patience and quiet wisdom.",
  },
  {
    icon: Heart,
    title: "Mother",
    name: "Sangita Patil",
    detail: "Homemaker & classical singer · The soul of our home.",
  },
  {
    icon: Users,
    title: "Sister",
    name: "Priya Patil",
    detail: "Architect, married & based in Bengaluru.",
  },
  {
    icon: Briefcase,
    title: "Family Values",
    name: "Rooted & Modern",
    detail: "Traditional at heart, progressive in outlook.",
  },
];

export function Family() {
  return (
    <section id="family" className="py-28 px-6 bg-secondary/40">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="02 — My People" title="Family Overview" />
        <p className="mt-8 text-center max-w-2xl mx-auto text-muted-foreground leading-relaxed">
          Ours is a small, warm family that has always believed in togetherness, honest
          conversations, and celebrating the little things.
        </p>
        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group rounded-3xl bg-card border border-border p-7 shadow-soft hover:shadow-elegant hover:-translate-y-1 transition-all"
            >
              <div className="w-12 h-12 rounded-2xl bg-gradient-gold/20 grid place-items-center mb-5">
                <c.icon className="w-5 h-5 text-gold" />
              </div>
              <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground">
                {c.title}
              </p>
              <h3 className="mt-2 font-display text-xl">{c.name}</h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                {c.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

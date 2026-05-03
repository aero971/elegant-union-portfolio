import { motion } from "framer-motion";
import { SectionHeading } from "./About";
import { Bike, BookOpen, Waves, Coffee, Mountain, Music, Heart, Sprout } from "lucide-react";

const hobbies = [
  { icon: Bike, label: "Cycling" },
  { icon: Waves, label: "Swimming" },
  { icon: BookOpen, label: "Reading" },
  { icon: Mountain, label: "Trekking" },
  { icon: Coffee, label: "Slow Mornings" },
  { icon: Music, label: "Classical Music" },
];

const values = [
  { icon: Heart, title: "Family-Oriented", note: "Sunday lunches are sacred." },
  { icon: Sprout, title: "Growth Mindset", note: "Always learning, always curious." },
  { icon: BookOpen, title: "Honest & Calm", note: "Quiet over loud, every time." },
];

export function Lifestyle() {
  return (
    <section id="lifestyle" className="py-28 px-6">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow="05 — The Everyday" title="Lifestyle & Interests" />

        <div className="mt-16">
          <h3 className="font-display text-2xl mb-6 text-center">Hobbies</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
            {hobbies.map((h, i) => (
              <motion.div
                key={h.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="aspect-square rounded-2xl bg-card border border-border flex flex-col items-center justify-center gap-3 shadow-soft hover:shadow-elegant hover:-translate-y-1 transition-all"
              >
                <h.icon className="w-6 h-6 text-gold" />
                <span className="text-xs tracking-wide">{h.label}</span>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-20">
          <h3 className="font-display text-2xl mb-6 text-center">Values</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="rounded-3xl bg-gradient-cream border border-border p-7 shadow-soft"
              >
                <v.icon className="w-6 h-6 text-gold mb-4" />
                <h4 className="font-display text-xl">{v.title}</h4>
                <p className="mt-2 text-sm text-muted-foreground">{v.note}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

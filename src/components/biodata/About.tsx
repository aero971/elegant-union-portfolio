import { motion } from "framer-motion";

const details = [
  { label: "Full Name", value: "Rushikesh Ramchandra Patil" },
  { label: "Date of Birth", value: "28 Nov 1998, 4:20 AM" },
  { label: "Birth Place", value: "Peth Vadgaon" },
  { label: "Rashi", value: "Kumbh" },
  { label: "Height", value: "5'11\"" },
  { label: "Blood Group", value: "AB+" },
  { label: "Profession", value: "Software Engineer, Lenze Mechatronics (R&D / SDC), Pune" },
  { label: "Location", value: "Pune, India" },
  { label: "Religion", value: "Hindu · 96 Kuli Maratha (Kul: More)" },
  { label: "Irrigated Land", value: "12 Acres" },
  { label: "Real Estate Assets", value: "Shiv Park Gargoti — Business Complex situated at Gargoti–Kolhapur Road, spread across 3 Acres" },
];

export function About() {
  return (
    <section id="about" className="py-28 px-6">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow="01 — Introduction" title="About Me" />
        <div className="mt-16 mx-auto max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="rounded-3xl bg-card border border-border p-6 sm:p-8 shadow-soft">
              <h3 className="font-display text-2xl mb-6 text-center">Personal Details</h3>
              <ul className="space-y-4">
                {details.map((d) => (
                  <li
                    key={d.label}
                    className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-6 pb-4 border-b border-border last:border-0 last:pb-0"
                  >
                    <span className="text-xs sm:text-sm tracking-[0.15em] uppercase text-gold/90 sm:w-40 shrink-0">
                      {d.label}
                    </span>
                    <span className="text-sm sm:text-base font-medium text-foreground sm:text-right break-words">
                      {d.value}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="text-center"
    >
      <span className="text-xs tracking-[0.3em] uppercase text-gold">{eyebrow}</span>
      <h2 className="mt-4 font-display text-4xl md:text-5xl">{title}</h2>
      <span className="divider-gold mt-4 block" />
    </motion.div>
  );
}

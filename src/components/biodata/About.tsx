import { motion } from "framer-motion";

const details = [
  { label: "Full Name", value: "Rushikesh Ramchandra Patil" },
  { label: "Date of Birth", value: "28 Nov 1998, 4:20 AM" },
  { label: "Birth Place", value: "Peth Vadgaon" },
  { label: "Age", value: "27 yrs" },
  { label: "Height", value: "5'11\"" },
  { label: "Profession", value: "Software Engineer, Lenze Mechatronics (R&D / SDC), Pune" },
  { label: "Location", value: "Pune, India" },
  { label: "Religion", value: "Hindu · 96 Kuli Maratha (Kul: More)" },
  { label: "Languages", value: "Marathi, Hindi, English" },
];

export function About() {
  return (
    <section id="about" className="py-28 px-6">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow="01 — Introduction" title="About Me" />
        <div className="mt-16 grid md:grid-cols-5 gap-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-2"
          >
            <div className="rounded-3xl bg-card border border-border p-8 shadow-soft">
              <h3 className="font-display text-2xl mb-6">Personal Details</h3>
              <dl className="divide-y divide-border">
                {details.map((d) => (
                  <div key={d.label} className="flex justify-between py-3 text-sm">
                    <dt className="text-muted-foreground">{d.label}</dt>
                    <dd className="font-medium">{d.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="md:col-span-3 space-y-6 leading-relaxed text-foreground/85"
          >
            <p className="font-display text-3xl text-foreground">
              "Looking for a partner who values quiet moments as much as grand adventures."
            </p>
            <p>
              I grew up in a close-knit family in Maharashtra, learning early that the
              best memories are made around shared meals and long conversations. I work
              as a software engineer, but my real love is in the hours between — long
              cycle rides, library afternoons, and learning to cook one new dish a month.
            </p>
            <p>
              I believe in a partnership built on respect, honesty, and a shared sense of
              humour. Family means everything to me, and I hope to build a home that's
              warm, calm, and a little bit playful.
            </p>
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

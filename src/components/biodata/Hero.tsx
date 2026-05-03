import { motion } from "framer-motion";
import profile from "@/assets/profile.jpg";
import bg from "@/assets/hero-bg.jpg";

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-gradient-cream"
    >
      <img
        src={bg}
        alt=""
        aria-hidden
        className="absolute inset-0 w-full h-full object-cover opacity-25 pointer-events-none"
      />
      <div className="relative mx-auto max-w-6xl px-6 py-32 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="divider-gold text-xs tracking-[0.3em] uppercase text-gold">
            Marriage Biodata
          </span>
          <h1 className="mt-6 font-display text-5xl md:text-7xl leading-[1.05]">
            Aarav <br /> <span className="italic text-gold">Patil</span>
          </h1>
          <p className="mt-6 max-w-md text-muted-foreground leading-relaxed">
            A grounded soul with a curious mind — seeking a life partner to share
            warmth, laughter, and quiet mornings with.
          </p>
          <div className="mt-10 flex items-center gap-4">
            <button
              onClick={() =>
                document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })
              }
              className="group inline-flex items-center gap-3 rounded-full bg-foreground text-background px-7 py-3 text-sm tracking-wide hover:bg-gold transition-colors"
            >
              Know More
              <span className="transition-transform group-hover:translate-x-1">→</span>
            </button>
            <button
              onClick={() =>
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
              }
              className="text-sm tracking-wide text-foreground border-b border-gold pb-0.5 hover:text-gold transition-colors"
            >
              Get in touch
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative mx-auto"
        >
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-gold opacity-20 blur-2xl" />
          <div className="relative w-72 h-96 md:w-80 md:h-[28rem] rounded-[2rem] overflow-hidden shadow-elegant ring-1 ring-gold/30">
            <img
              src={profile}
              alt="Aarav Patil"
              width={1024}
              height={1280}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-4 -left-4 bg-card px-5 py-3 rounded-full shadow-soft border border-border text-xs tracking-wide">
            <span className="text-gold">●</span> Pune · Est. 1996
          </div>
        </motion.div>
      </div>
    </section>
  );
}

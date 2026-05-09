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

      {/* Minimal dynamic graphics */}
      <motion.div
        aria-hidden
        className="absolute -top-24 -left-24 w-[28rem] h-[28rem] rounded-full bg-gradient-gold opacity-20 blur-3xl pointer-events-none"
        animate={{ x: [0, 40, 0], y: [0, 20, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="absolute -bottom-32 -right-20 w-[32rem] h-[32rem] rounded-full bg-gradient-cream opacity-40 blur-3xl pointer-events-none"
        animate={{ x: [0, -30, 0], y: [0, -25, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <svg
        aria-hidden
        className="absolute inset-0 w-full h-full pointer-events-none opacity-40"
      >
        <defs>
          <pattern id="dots" x="0" y="0" width="28" height="28" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r="1" fill="var(--gold)" opacity="0.25" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dots)" />
      </svg>
      <motion.span
        aria-hidden
        className="absolute top-24 right-[18%] text-gold/40 text-2xl"
        animate={{ y: [0, -10, 0], rotate: [0, 8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        ✦
      </motion.span>
      <motion.span
        aria-hidden
        className="absolute bottom-32 left-[12%] text-gold/40 text-xl"
        animate={{ y: [0, 12, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      >
        ✦
      </motion.span>
      <div className="relative mx-auto max-w-6xl px-6 pt-24 pb-16 md:py-32 grid md:grid-cols-2 gap-10 md:gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="order-2 md:order-1"
        >
          <span className="divider-gold text-xs tracking-[0.3em] uppercase text-gold">
            Marriage Biodata
          </span>
          <h1 className="mt-6 font-display text-5xl md:text-7xl leading-[1.05]">
            Rushikesh <br /> <span className="italic text-gold">Patil</span>
          </h1>
          <p className="mt-6 max-w-md text-muted-foreground leading-relaxed">
            Looking for someone to share life's little moments with — travel,
            movies, cricket, and warm evenings together.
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
          className="relative mx-auto order-1 md:order-2"
        >
          <div className="absolute -inset-4 rounded-[2rem] bg-gradient-gold opacity-20 blur-2xl" />
          <div className="relative w-60 h-80 sm:w-72 sm:h-96 md:w-80 md:h-[28rem] rounded-[2rem] overflow-hidden shadow-elegant ring-1 ring-gold/30">
            <img
              src={profile}
              alt="Rushikesh Patil"
              width={1024}
              height={1280}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-4 -left-4 bg-card px-5 py-3 rounded-full shadow-soft border border-border text-xs tracking-wide">
            <span className="text-gold">●</span> Pune · Est. 1998
          </div>
        </motion.div>
      </div>
    </section>
  );
}

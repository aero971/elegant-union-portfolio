import { useEffect } from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "./About";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
  type CarouselApi,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { useState } from "react";
import { Users } from "lucide-react";
import father from "@/assets/father.jpg";
import mother from "@/assets/mother.jpg";
import sister from "@/assets/rutuja.jpg";
import ranjit from "@/assets/ranjit.png";
import sandip from "@/assets/sandip.jpg";
import sangram from "@/assets/sangram.jpg";
import shweta from "@/assets/shweta.jpg";
import jaydeep from "@/assets/jaydeep.jpg";
import self from "@/assets/profile.jpg";

const members = [
  {
    title: "Father",
    name: "Ramchandra Patil",
    image: father,
    detail:
      "Retired School Principal who dedicated his life to education. A man of patience, discipline, and quiet wisdom who shaped our values.",
    tags: ["Retired Principal", "Educator", "Mentor"],
  },
  {
    title: "Mother",
    name: "Sangita Patil",
    image: mother,
    detail:
      "Homemaker and the backbone of our family. Her warmth, strength, and love hold our home together.",
    tags: ["Homemaker", "Backbone", "Caring"],
  },
  {
    title: "Elder Sister",
    name: "Dr. Rutuja Patil",
    image: sister,
    detail:
      "Doctor by profession. Grounded, warm, and the family's anchor — always the first to listen and the last to judge.",
    tags: ["Doctor", "Anchor", "Mentor"],
  },
  {
    title: "Brother-in-law",
    name: "Ranjit Patil",
    image: ranjit,
    detail:
      "Professor of Accountancy at Anandibai Raorane College, Vaibhavwadi. A thoughtful, kind soul who brought a steady calm into our family circle.",
    tags: ["Professor", "Thoughtful", "Steady"],
  },
  {
    title: "Younger Sister",
    name: "Shweta Mane",
    image: shweta,
    detail:
      "Vice Principal at Yashwant Redekar College of Pharmacy, Nesari. Married to Jaydeep Mane. Creative, lively, and full of laughter.",
    tags: ["Vice Principal", "Pharmacy", "Lively"],
  },
  {
    title: "Brother-in-law",
    name: "Jaydeep Mane",
    image: jaydeep,
    detail:
      "Husband of Shweta. Cloud Engineer at UPS. A dependable, warm-hearted person we are proud to call family.",
    tags: ["Cloud Engineer", "UPS", "Dependable"],
  },
  {
    title: "Maternal Uncle (Mama)",
    name: "Sandip Desai",
    image: sandip,
    detail:
      "HR Manager at Indo Count Textiles. Cheerful, supportive, and always full of practical wisdom.",
    tags: ["HR Manager", "Indo Count", "Mentor"],
  },
  {
    title: "Maternal Uncle (Mama)",
    name: "Sangram Desai",
    image: sangram,
    detail:
      "Branch Manager at Pat Sanstha. Calm, disciplined, and a steady guiding presence in the family.",
    tags: ["Branch Manager", "Pat Sanstha", "Guide"],
  },
];

export function Family() {
  const [api, setApi] = useState<CarouselApi | null>(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) return;
    setCurrent(api.selectedScrollSnap());
    api.on("select", () => setCurrent(api.selectedScrollSnap()));
  }, [api]);

  return (
    <section id="family" className="py-28 px-6 bg-secondary/40">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow="02 — My People" title="Family Overview" />
        <p className="mt-8 text-center max-w-2xl mx-auto text-muted-foreground leading-relaxed">
          A small, warm family that believes in togetherness, honest conversations,
          and celebrating the little things.
        </p>

        <div className="mt-16 px-2 sm:px-10">
          <Carousel
            setApi={setApi}
            opts={{ loop: true, align: "center" }}
            plugins={[Autoplay({ delay: 4500, stopOnInteraction: true })]}
          >
            <CarouselContent>
              {[...members, null].map((m, i) => (
                m === null ? (
                  <CarouselItem key="relatives">
                    <motion.article
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5 }}
                      className="rounded-3xl bg-card border border-border shadow-soft overflow-hidden p-8 md:p-12"
                    >
                      <div className="flex items-center gap-4 mb-6">
                        <div className="w-12 h-12 rounded-2xl bg-gradient-gold/20 grid place-items-center">
                          <Users className="w-5 h-5 text-gold" />
                        </div>
                        <div>
                          <span className="text-xs tracking-[0.25em] uppercase text-gold">
                            Extended Family
                          </span>
                          <h3 className="font-display text-2xl md:text-3xl">
                            Other Relatives
                          </h3>
                        </div>
                      </div>
                      <span className="block w-12 h-px bg-gold mb-6" />
                      <ul className="grid sm:grid-cols-2 gap-x-10 gap-y-3">
                        {[
                          { surname: "Mane", place: "Peth Vadgoan" },
                          { surname: "Patil", place: "Kolhapur" },
                          { surname: "Jadhav", place: "Sangli" },
                          { surname: "Deshmukh", place: "Satara" },
                          { surname: "Shinde", place: "Pune" },
                          { surname: "Pawar", place: "Karad" },
                          { surname: "Kadam", place: "Ichalkaranji" },
                          { surname: "More", place: "Miraj" },
                        ].map((r) => (
                          <li
                            key={r.surname + r.place}
                            className="flex items-baseline justify-between gap-3 py-2 border-b border-dashed border-border/70"
                          >
                            <span className="font-medium">{r.surname}</span>
                            <span className="flex-1 mx-2 border-b border-dotted border-gold/30 translate-y-[-4px]" />
                            <span className="text-sm text-muted-foreground tracking-wide">
                              {r.place}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </motion.article>
                  </CarouselItem>
                ) : (
                <CarouselItem key={i}>
                  <motion.article
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="grid md:grid-cols-2 gap-0 rounded-3xl bg-card border border-border shadow-soft overflow-hidden"
                  >
                    <div className="relative aspect-[4/5] md:aspect-auto md:min-h-[420px] overflow-hidden">
                      <img
                        src={m.image}
                        alt={m.name}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-foreground/30 via-transparent to-transparent md:hidden" />
                    </div>

                    <div className="p-8 md:p-12 flex flex-col justify-center">
                      <span className="text-xs tracking-[0.25em] uppercase text-gold">
                        {m.title}
                      </span>
                      <h3 className="mt-3 font-display text-3xl md:text-4xl">
                        {m.name}
                      </h3>
                      <span className="block w-12 h-px bg-gold my-5" />
                      <p className="text-muted-foreground leading-relaxed">
                        {m.detail}
                      </p>
                      <div className="mt-6 flex flex-wrap gap-2">
                        {m.tags.map((t) => (
                          <span
                            key={t}
                            className="text-[11px] tracking-wider uppercase px-3 py-1 rounded-full border border-gold/30 text-gold/90 bg-gold/5"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.article>
                </CarouselItem>
                )
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden sm:flex -left-4 md:-left-12 border-gold/30 text-gold hover:bg-gold/10" />
            <CarouselNext className="hidden sm:flex -right-4 md:-right-12 border-gold/30 text-gold hover:bg-gold/10" />
          </Carousel>

          <div className="mt-8 flex justify-center gap-2">
            {[...members, null].map((_, i) => (
              <button
                key={i}
                aria-label={`Go to slide ${i + 1}`}
                onClick={() => api?.scrollTo(i)}
                className={`h-1.5 rounded-full transition-all ${
                  current === i ? "w-8 bg-gold" : "w-2 bg-gold/30"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

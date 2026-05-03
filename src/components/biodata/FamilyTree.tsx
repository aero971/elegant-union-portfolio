import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeading } from "./About";
import father from "@/assets/father.jpg";
import mother from "@/assets/mother.jpg";
import sister from "@/assets/sister.jpg";
import self from "@/assets/profile.jpg";

type Member = {
  id: string;
  name: string;
  role: string;
  image: string;
  intro: string;
};

const parents: Member[] = [
  {
    id: "father",
    name: "Ramchandra Patil",
    role: "Father",
    image: father,
    intro:
      "Retired school principal with 35 years in education. A lifelong reader, gardener, and the calm voice of the family.",
  },
  {
    id: "mother",
    name: "Sangita Patil",
    role: "Mother",
    image: mother,
    intro:
      "Homemaker and trained Hindustani classical vocalist. Her warmth and music shape every corner of our home.",
  },
];

const children: Member[] = [
  {
    id: "self",
    name: "Aarav Patil",
    role: "Self",
    image: self,
    intro: "Software engineer based in Pune. Curious, grounded, and family-oriented.",
  },
  {
    id: "sister",
    name: "Priya Patil",
    role: "Elder Sister",
    image: sister,
    intro: "Architect in Bengaluru, married to Rohan. Travel enthusiast and amateur potter.",
  },
];

export function FamilyTree() {
  const [active, setActive] = useState<Member | null>(null);

  return (
    <section id="tree" className="py-28 px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading eyebrow="03 — Lineage" title="Family Tree" />
        <p className="mt-8 text-center max-w-xl mx-auto text-muted-foreground">
          Tap any member to learn more about them.
        </p>

        <div className="mt-20 relative">
          {/* Parents pair */}
          <div className="flex justify-center">
            <PairCard
              left={parents[0]}
              right={parents[1]}
              onSelect={setActive}
              activeId={active?.id}
            />
          </div>

          {/* Connector */}
          <svg
            className="mx-auto block my-2"
            width="2"
            height="80"
            viewBox="0 0 2 80"
            fill="none"
            aria-hidden
          >
            <line x1="1" y1="0" x2="1" y2="80" stroke="var(--gold)" strokeDasharray="4 4" />
          </svg>

          {/* Horizontal line for children */}
          <div className="relative max-w-2xl mx-auto">
            <div className="absolute top-0 left-1/4 right-1/4 h-px bg-gold/50" />
            <div className="grid grid-cols-2 gap-8 pt-10">
              {children.map((c) => (
                <div key={c.id} className="flex flex-col items-center">
                  <span className="block w-px h-10 bg-gold/50 -mt-10 mb-2" />
                  <NodeCard member={c} active={active?.id === c.id} onSelect={setActive} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Detail Modal */}
        <AnimatePresence>
          {active && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActive(null)}
              className="fixed inset-0 z-50 bg-foreground/40 backdrop-blur-sm grid place-items-center p-6"
            >
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-card rounded-3xl shadow-elegant border border-border max-w-2xl w-full overflow-hidden grid sm:grid-cols-5"
              >
                <div className="sm:col-span-2 aspect-[4/5] sm:aspect-auto">
                  <img
                    src={active.image}
                    alt={active.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="sm:col-span-3 p-8 flex flex-col justify-center">
                  <span className="text-xs tracking-[0.25em] uppercase text-gold">
                    {active.role}
                  </span>
                  <h3 className="mt-3 font-display text-3xl">{active.name}</h3>
                  <span className="block w-12 h-px bg-gold my-4" />
                  <p className="text-muted-foreground leading-relaxed">{active.intro}</p>
                  <button
                    onClick={() => setActive(null)}
                    className="mt-8 self-start text-sm border-b border-gold pb-0.5 hover:text-gold"
                  >
                    Close
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

function PairCard({
  left,
  right,
  onSelect,
  activeId,
}: {
  left: Member;
  right: Member;
  onSelect: (m: Member) => void;
  activeId?: string;
}) {
  return (
    <div className="inline-flex items-center gap-3 rounded-full bg-card border border-border p-2 shadow-soft">
      <NodeCard member={left} active={activeId === left.id} onSelect={onSelect} compact />
      <span className="text-gold text-xl px-1">∞</span>
      <NodeCard member={right} active={activeId === right.id} onSelect={onSelect} compact />
    </div>
  );
}

function NodeCard({
  member,
  active,
  onSelect,
  compact,
}: {
  member: Member;
  active?: boolean;
  onSelect: (m: Member) => void;
  compact?: boolean;
}) {
  return (
    <button
      onClick={() => onSelect(member)}
      className={`group flex items-center gap-3 rounded-full pl-1 pr-4 py-1 transition-all ${
        compact ? "" : "bg-card border border-border shadow-soft hover:shadow-elegant"
      } ${active ? "ring-2 ring-gold" : "hover:ring-1 hover:ring-gold/40"}`}
    >
      <span className="block w-12 h-12 rounded-full overflow-hidden ring-1 ring-gold/30">
        <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
      </span>
      <span className="text-left">
        <span className="block text-sm font-medium leading-tight">{member.name}</span>
        <span className="block text-[11px] uppercase tracking-wider text-muted-foreground">
          {member.role}
        </span>
      </span>
    </button>
  );
}

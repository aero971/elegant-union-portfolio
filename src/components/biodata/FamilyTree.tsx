import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SectionHeading } from "./About";
import father from "@/assets/father.jpg";
import mother from "@/assets/mother.jpg";
import sister from "@/assets/rutuja.jpg";
import ranjitImg from "@/assets/ranjit.png";
import shwetaImg from "@/assets/shweta.jpg";
import jaydeepImg from "@/assets/jaydeep.jpg";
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
      "Retired School Principal who dedicated his life to education. A man of patience, discipline, and quiet wisdom.",
  },
  {
    id: "mother",
    name: "Sangita Patil",
    role: "Mother",
    image: mother,
    intro:
      "Homemaker and the backbone of our family. Her warmth and strength hold our home together.",
  },
];

type Node =
  | { kind: "single"; member: Member }
  | { kind: "pair"; left: Member; right: Member };

const childrenRow: Node[] = [
  {
    kind: "pair",
    left: {
      id: "rutuja",
      name: "Rutuja Patil",
      role: "Elder Sister",
      image: sister,
      intro: "Elder sister, married to Ranjit Patil. Warm, grounded, and the family's anchor.",
    },
    right: {
      id: "ranjit",
      name: "Ranjit Patil",
      role: "Brother-in-law",
      image: ranjitImg,
      intro: "Husband of Rutuja. Professor of Accountancy at Anandibai Raorane College, Vaibhavwadi. A thoughtful, kind soul and a wonderful addition to our family.",
    },
  },
  {
    kind: "single",
    member: {
      id: "self",
      name: "Rushikesh Patil",
      role: "Self",
      image: self,
      intro: "Software engineer based in Pune. Curious, grounded, and family-oriented.",
    },
  },
  {
    kind: "pair",
    left: {
      id: "shweta",
      name: "Shweta Mane",
      role: "Younger Sister",
      image: shwetaImg,
      intro: "Younger sister, married to Jaydeep Mane. Vice Principal at Yashwant Redekar College of Pharmacy, Nesari.",
    },
    right: {
      id: "jaydeep",
      name: "Jaydeep Mane",
      role: "Brother-in-law",
      image: jaydeepImg,
      intro: "Husband of Shweta. Cloud Engineer at UPS. A dependable, warm-hearted person we are proud to call family.",
    },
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

        <div className="mt-16 md:mt-20 relative">
          {/* Parents pair */}
          <div className="flex justify-center">
            <PairCard
              left={parents[0]}
              right={parents[1]}
              onSelect={setActive}
              activeId={active?.id}
            />
          </div>

          {/* Vertical connector */}
          <div className="mx-auto my-4 w-px h-10 bg-gold/40" aria-hidden />

          {/* Children row */}
          <div className="relative">
            <div className="hidden lg:block absolute top-0 left-[16%] right-[16%] h-px bg-gold/50" />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-10 pt-0 lg:pt-10">
              {childrenRow.map((node, i) => (
                <div key={i} className="flex flex-col items-center">
                  <span className="hidden lg:block w-px h-10 bg-gold/50 -mt-10 mb-2" />
                  {node.kind === "single" ? (
                    <NodeCard
                      member={node.member}
                      active={active?.id === node.member.id}
                      onSelect={setActive}
                    />
                  ) : (
                    <PairCard
                      left={node.left}
                      right={node.right}
                      onSelect={setActive}
                      activeId={active?.id}
                    />
                  )}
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
    <div className="flex flex-col items-stretch gap-2 rounded-3xl bg-card border border-border p-3 shadow-soft w-full max-w-sm mx-auto">
      <NodeCard member={left} active={activeId === left.id} onSelect={onSelect} compact />
      <span className="text-gold text-xl text-center sm:px-1 select-none">∞</span>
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
      className={`group flex items-center gap-3 rounded-2xl sm:rounded-full pl-1 pr-3 sm:pr-4 py-1 transition-all min-w-0 flex-1 sm:flex-none ${
        compact ? "" : "bg-card border border-border shadow-soft hover:shadow-elegant"
      } ${active ? "ring-2 ring-gold" : "hover:ring-1 hover:ring-gold/40"}`}
    >
      <span className="block w-11 h-11 sm:w-12 sm:h-12 rounded-full overflow-hidden ring-1 ring-gold/30 shrink-0">
        <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
      </span>
      <span className="text-left min-w-0 flex-1">
        <span className="block text-sm font-medium leading-tight truncate">
          {member.name}
        </span>
        <span className="block text-[10px] sm:text-[11px] uppercase tracking-wider text-muted-foreground truncate">
          {member.role}
        </span>
      </span>
    </button>
  );
}

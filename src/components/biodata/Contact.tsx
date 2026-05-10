import { useState } from "react";
import { motion } from "framer-motion";
import { SectionHeading } from "./About";
import { Mail, MessageCircle, Instagram } from "lucide-react";

export function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="py-28 px-6 bg-secondary/40">
      <div className="mx-auto max-w-3xl">
        <SectionHeading eyebrow="06 — Reach Out" title="Get in Touch" />
        <p className="mt-8 text-center text-muted-foreground max-w-xl mx-auto">
          If our profiles align, we'd be honoured to hear from you and your family.
        </p>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
          className="mt-12 rounded-3xl bg-card border border-border p-8 md:p-10 shadow-soft space-y-5"
        >
          <div>
            <label className="text-xs tracking-[0.2em] uppercase text-muted-foreground">
              Your Name
            </label>
            <input
              required
              className="mt-2 w-full bg-transparent border-b border-border focus:border-gold outline-none py-2"
            />
          </div>
          <div>
            <label className="text-xs tracking-[0.2em] uppercase text-muted-foreground">
              Message
            </label>
            <textarea
              required
              rows={4}
              className="mt-2 w-full bg-transparent border-b border-border focus:border-gold outline-none py-2 resize-none"
            />
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="flex items-center gap-3 flex-wrap">
              <a
                href="mailto:007rushikeshpatil13@gmail.com"
                className="inline-flex items-center gap-2 text-sm border border-border rounded-full px-4 py-2 hover:border-gold hover:text-gold transition-colors"
              >
                <Mail className="w-4 h-4" /> Email
              </a>
              <a
                href="https://wa.me/919834471566"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm border border-border rounded-full px-4 py-2 hover:border-gold hover:text-gold transition-colors"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp
              </a>
              <a
                href="https://www.instagram.com/being_varah_mihir"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm border border-border rounded-full px-4 py-2 hover:border-gold hover:text-gold transition-colors"
              >
                <Instagram className="w-4 h-4" /> Instagram
              </a>
            </div>
            <button
              type="submit"
              className="rounded-full bg-foreground text-background px-7 py-3 text-sm tracking-wide hover:bg-gold transition-colors"
            >
              {sent ? "Thank you ✦" : "Send Message"}
            </button>
          </div>
        </motion.form>

        <p className="mt-16 text-center text-xs tracking-[0.3em] uppercase text-muted-foreground">
          ✦ Crafted with care ✦
        </p>
      </div>
    </section>
  );
}

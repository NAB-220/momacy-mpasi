"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Instagram, MessageCircle } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Beranda", href: "/" },
  { name: "Tentang", href: "#tentang" },
  { name: "Menu", href: "#menu" },
  { name: "Testimoni", href: "#testimoni" },
  { name: "Pesan", href: "#pesan" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 p-6 flex justify-between items-center mix-blend-difference text-brand-cream">
        <Link href="/" className="font-baloo text-2xl font-bold tracking-wide uppercase">
          Momacy.
        </Link>
        <button
          onClick={() => setIsOpen(true)}
          className="p-2 rounded-full hover:bg-white/10 transition-colors"
        >
          <Menu className="w-8 h-8" />
        </button>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[60] bg-brand-cream flex flex-col justify-between p-8 pt-24"
          >
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-6 right-6 p-2 rounded-full hover:bg-black/5 transition-colors text-slate-800"
            >
              <X className="w-8 h-8" />
            </button>

            <div className="flex flex-col gap-4 mt-12">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.1, duration: 0.5, ease: "easeOut" }}
                  className="overflow-hidden"
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="font-baloo text-5xl md:text-7xl font-bold text-slate-800 hover:text-brand-coral transition-colors inline-block hover:-translate-y-2 transform duration-300"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="flex gap-6 mt-12 pb-6 border-t border-slate-200 pt-6"
            >
              <a
                href="https://wa.me/6288216646445"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-slate-600 hover:text-brand-teal transition-colors font-medium"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp
              </a>
              <a
                href="https://instagram.com/momacympasi"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-slate-600 hover:text-brand-coral transition-colors font-medium"
              >
                <Instagram className="w-5 h-5" />
                Instagram
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

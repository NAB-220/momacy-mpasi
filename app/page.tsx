"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import SequenceScroll from "@/components/SequenceScroll";
import Preloader from "@/components/Preloader";
import { Star, ArrowRight, CheckCircle2, X as CloseIcon, ShoppingBag, Store, MapPin } from "lucide-react";
import Link from "next/link";
import { AnimatePresence } from "framer-motion";
import { menuData } from "@/lib/menuData";
import { mitraData } from "@/lib/mitraData";

// Helper for Text Reveal (Scrubbing)
const ScrubText = ({ text }: { text: string }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 50%"],
  });

  const words = text.split(" ");
  return (
    <p ref={ref} className="font-outfit text-3xl md:text-5xl font-light leading-tight text-slate-800 flex flex-wrap gap-2 md:gap-3">
      {words.map((word, i) => {
        const start = i / words.length;
        const end = start + 1 / words.length;
        // eslint-disable-next-line react-hooks/rules-of-hooks
        const opacity = useTransform(scrollYProgress, [start, end], [0.2, 1]);
        return (
          <motion.span key={i} style={{ opacity }}>
            {word}
          </motion.span>
        );
      })}
    </p>
  );
};

// Helper for Count Up
const CountUp = ({ to, suffix = "" }: { to: number, suffix?: string }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (isInView) {
      let current = 0;
      const duration = 2000;
      const stepTime = Math.abs(Math.floor(duration / to));
      const timer = setInterval(() => {
        current += 1;
        setCount(current);
        if (current >= to) clearInterval(timer);
      }, stepTime);
      return () => clearInterval(timer);
    }
  }, [isInView, to]);

  return <span ref={ref}>{count}{suffix}</span>;
};

// Testimonial Slider
const testimonials = [
  { quote: "Makan Mercon Ricebox enak banget! Praktis buat MPASI.", name: "Rima Rarassari" },
  { quote: "Sangat membantu buat working mom. Nutrisi lengkap dan anak suka.", name: "Dyah Yaa" },
  { quote: "Packaging rapi, fresh banget walau frozen. Recomended!", name: "Ibu Rahma" }
];

const TestimonialSlider = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-[60vh] flex items-center justify-center bg-brand-teal text-brand-cream overflow-hidden px-6 rounded-[3rem] mx-4 md:mx-12 mt-12 mb-0">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white to-transparent" />
      
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <Star className="w-12 h-12 text-brand-coral mx-auto mb-8 fill-brand-coral" />
        <motion.div
          key={current}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
        >
          <p className="font-baloo text-3xl md:text-5xl font-medium mb-8">
            &quot;{testimonials[current].quote}&quot;
          </p>
          <p className="font-outfit text-xl uppercase tracking-widest text-brand-cream/80">
            {testimonials[current].name}
          </p>
        </motion.div>
      </div>
    </div>
  );
};


export default function Home() {
  const [selectedMenu, setSelectedMenu] = useState<string | null>(null);

  return (
    <main className="bg-brand-cream relative">
      <Preloader />
      
      <AnimatePresence>
        {selectedMenu && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm"
            onClick={() => setSelectedMenu(null)}
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-[2rem] p-6 md:p-8 max-w-lg w-full shadow-2xl relative max-h-[90vh] flex flex-col"
            >
              <button 
                onClick={() => setSelectedMenu(null)}
                className="absolute top-4 md:top-6 right-4 md:right-6 p-2 bg-slate-100 text-slate-500 rounded-full hover:bg-slate-200 transition-colors"
              >
                <CloseIcon className="w-5 h-5" />
              </button>
              
              <h3 className="font-baloo text-2xl md:text-3xl font-bold text-slate-800 mb-2">Menu {selectedMenu}</h3>
              <p className="font-outfit text-slate-500 mb-6">Pilihan menu terbaik untuk si kecil.</p>
              
              <div className="space-y-4 overflow-y-auto pr-2">
                {menuData[selectedMenu]?.map((item, i) => (
                  <div key={i} className="p-4 border border-slate-100 rounded-2xl bg-slate-50/50">
                    <h4 className="font-baloo text-xl font-bold text-slate-800 mb-1">{item.name}</h4>
                    <p className="font-outfit text-slate-600 text-sm leading-relaxed">{item.description}</p>
                    {item.price && <p className="font-outfit font-bold text-brand-coral mt-2">{item.price}</p>}
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Hero Canvas Sequence */}
      <SequenceScroll />

      {/* Content wrapper with negative margin to pull up over the canvas ending */}
      <div className="relative z-10 -mt-[100vh] pt-[100vh] bg-brand-cream rounded-t-[3rem] overflow-hidden">
        
        {/* About Section */}
        <section id="tentang" className="min-h-screen py-24 px-6 md:px-20 max-w-7xl mx-auto flex items-center">
          <ScrubText text="Berawal dari dapur di Boyolali, Momacy MPASI dibuat untuk membantu ibu menyajikan nutrisi terbaik tanpa ribet. Menggunakan 100% bahan lokal segar, diformulasikan sesuai tahap usia bayi, diolah higienis, dan dibekukan fresh. Tinggal hangatkan, dan sajikan dengan cinta." />
        </section>

        {/* Bento Cards */}
        <section id="menu" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
          <div className="mb-12 md:mb-16">
            <h2 className="font-baloo text-4xl md:text-6xl font-bold text-slate-800">Pilihan Menu MPASI</h2>
            <p className="font-outfit text-xl text-slate-600 mt-4 max-w-2xl">Diformulasikan khusus untuk setiap tahapan usia tumbuh kembang si kecil.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Card 1 */}
            <motion.div whileHover={{ y: -10 }} className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 flex flex-col justify-between">
              <div>
                <span className="inline-block px-4 py-1.5 rounded-full bg-brand-blue/10 text-brand-blue font-semibold text-sm mb-6 uppercase tracking-wider">6-8 Bulan</span>
                <h3 className="font-baloo text-3xl font-bold text-slate-800 mb-4">Tekstur Halus (Puree)</h3>
                <p className="text-slate-600 font-outfit leading-relaxed">Sangat lembut, cocok untuk pengenalan rasa dan pencernaan awal bayi. Tanpa gula & garam tambahan.</p>
              </div>
              <button onClick={() => setSelectedMenu("6-8 Bulan")} className="w-full mt-8 pt-6 border-t border-slate-100 flex items-center justify-between text-brand-blue hover:opacity-80 transition-opacity">
                <span className="font-bold">Lihat Menu</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </motion.div>

            {/* Card 2 */}
            <motion.div whileHover={{ y: -10 }} className="bg-brand-coral p-8 rounded-[2rem] shadow-lg text-white flex flex-col justify-between transform md:-translate-y-4">
              <div>
                <span className="inline-block px-4 py-1.5 rounded-full bg-white/20 font-semibold text-sm mb-6 uppercase tracking-wider">9-11 Bulan</span>
                <h3 className="font-baloo text-3xl font-bold mb-4">Tekstur Kasar (Mashed)</h3>
                <p className="text-white/90 font-outfit leading-relaxed">Mulai bertekstur kasar untuk melatih oromotor dan mengunyah. Kaya akan protein hewani.</p>
              </div>
              <button onClick={() => setSelectedMenu("9-11 Bulan")} className="w-full mt-8 pt-6 border-t border-white/20 flex items-center justify-between hover:opacity-80 transition-opacity">
                <span className="font-bold">Lihat Menu</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </motion.div>

            {/* Card 3 */}
            <motion.div whileHover={{ y: -10 }} className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 flex flex-col justify-between">
              <div>
                <span className="inline-block px-4 py-1.5 rounded-full bg-brand-teal/10 text-brand-teal font-semibold text-sm mb-6 uppercase tracking-wider">12+ Bulan</span>
                <h3 className="font-baloo text-3xl font-bold text-slate-800 mb-4">Menu Keluarga</h3>
                <p className="text-slate-600 font-outfit leading-relaxed">Tekstur nasi utuh dengan rasa yang lebih kaya. Siap mendukung bayi bereksplorasi makanan baru.</p>
              </div>
              <button onClick={() => setSelectedMenu("12+ Bulan")} className="w-full mt-8 pt-6 border-t border-slate-100 flex items-center justify-between text-brand-teal hover:opacity-80 transition-opacity">
                <span className="font-bold">Lihat Menu</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </motion.div>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {['100% Bahan Segar', 'Tanpa Pengawet', 'Flash-Frozen', 'Tinggal Hangatkan'].map((point, i) => (
              <div key={i} className="flex items-center gap-3 bg-white/50 px-4 py-3 rounded-xl backdrop-blur-sm border border-slate-100">
                <CheckCircle2 className="w-5 h-5 text-brand-teal" />
                <span className="font-outfit font-medium text-slate-700">{point}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-24 border-y border-slate-200/50">
          <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center">
            <div>
              <p className="font-baloo text-4xl sm:text-5xl md:text-7xl font-bold text-brand-coral mb-2"><CountUp to={5} />.0</p>
              <p className="font-outfit text-slate-600 font-medium tracking-wide uppercase text-sm md:text-base">Rating Google</p>
            </div>
            <div>
              <p className="font-baloo text-4xl sm:text-5xl md:text-7xl font-bold text-brand-teal mb-2"><CountUp to={100} suffix="%" /></p>
              <p className="font-outfit text-slate-600 font-medium tracking-wide uppercase text-sm md:text-base">Bahan Lokal Segar</p>
            </div>
            <div>
              <p className="font-baloo text-4xl sm:text-5xl md:text-7xl font-bold text-brand-blue mb-2"><CountUp to={0} suffix="%" /></p>
              <p className="font-outfit text-slate-600 font-medium tracking-wide uppercase text-sm md:text-base">Pengawet</p>
            </div>
            <div>
              <p className="font-baloo text-4xl sm:text-5xl md:text-7xl font-bold text-slate-800 mb-2"><CountUp to={8} suffix="+" /></p>
              <p className="font-outfit text-slate-600 font-medium tracking-wide uppercase text-sm md:text-base">Ulasan Bahagia</p>
            </div>
          </div>
        </section>

        {/* Mitra Section */}
        <section className="py-24">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <h2 className="font-baloo text-3xl md:text-5xl font-bold text-slate-800 mb-4">Jaringan Mitra Kami</h2>
            <p className="font-outfit text-xl text-slate-600 mb-12 max-w-2xl mx-auto">Momacy MPASI kini hadir lebih dekat dengan Anda melalui reseller kami di berbagai kota.</p>
            
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {mitraData.map((kota, i) => (
                <div key={i} className="flex items-center gap-2 px-4 py-2 bg-white/60 backdrop-blur-sm border border-slate-200/50 rounded-full shadow-sm">
                  <MapPin className="w-4 h-4 text-brand-coral" />
                  <span className="font-outfit font-medium text-slate-700">{kota}</span>
                </div>
              ))}
            </div>
            
            <a href="https://linktr.ee/_momacy" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 font-baloo text-brand-blue hover:text-brand-blue/80 font-bold text-xl transition-colors">
              Lihat semua mitra kami <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </section>

        {/* Testimonial Section */}
        <section id="testimoni" className="py-12">
          <div className="text-center relative z-20 px-6">
            <h2 className="font-baloo text-3xl md:text-5xl font-bold text-slate-800 mb-2">Apa Kata Mereka</h2>
            <p className="font-outfit text-xl text-slate-600 max-w-2xl mx-auto">Ulasan jujur dari para ibu hebat.</p>
          </div>
          <TestimonialSlider />
        </section>

        {/* CTA Section */}
        <section id="pesan" className="py-32 relative overflow-hidden">
          <div className="absolute inset-0 bg-brand-coral/5" />
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 90, 0]
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -top-1/2 -right-1/4 w-[1000px] h-[1000px] bg-gradient-to-br from-brand-coral/10 to-transparent rounded-full blur-3xl pointer-events-none"
          />
          <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
            <h2 className="font-baloo text-4xl md:text-7xl font-bold text-slate-800 mb-8 leading-tight">
              Siap memberikan yang <span className="text-brand-coral">terbaik</span> untuk si kecil?
            </h2>
            <p className="font-outfit text-xl text-slate-600 mb-12 max-w-2xl mx-auto">
              Pesan sekarang dan nikmati kepraktisan menyajikan MPASI bergizi tanpa repot. Langsung dari dapur kami ke meja makan Anda.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a href="https://wa.me/6288216646445" target="_blank" rel="noreferrer" className="w-full sm:w-auto px-8 md:px-10 py-4 md:py-5 bg-brand-coral text-white font-baloo text-xl font-bold rounded-full hover:bg-brand-coral/90 transition-transform transform hover:-translate-y-1 shadow-xl hover:shadow-brand-coral/40">
                Chat via WhatsApp
              </a>
              <a href="https://instagram.com/momacympasi" target="_blank" rel="noreferrer" className="w-full sm:w-auto px-8 md:px-10 py-4 md:py-5 bg-white text-slate-800 font-baloo text-xl font-bold rounded-full hover:bg-slate-50 transition-transform transform hover:-translate-y-1 shadow-md border border-slate-100">
                Kunjungi Instagram
              </a>
            </div>

            <div className="flex flex-wrap justify-center gap-4 mt-8">
              <a href="https://shopee.co.id/classydujour2021?uls_trackid=566pa1vu01sj&utm_content=3HUXr8BptUwNnQKUbUaCXHZv2ECw&is_from_login=true" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-5 py-3 bg-white/80 text-orange-600 rounded-xl font-outfit font-semibold hover:bg-white transition-colors border border-orange-200 shadow-sm">
                <ShoppingBag className="w-4 h-4" /> Shopee
              </a>
              <a href="https://www.tiktok.com/@kremesansiaa?_r=1&_t=zs-92tcre69swp" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-5 py-3 bg-slate-900 text-white rounded-xl font-outfit font-semibold hover:bg-slate-800 transition-colors shadow-sm">
                <ShoppingBag className="w-4 h-4" /> TikTok Shop
              </a>
              <a href="https://www.tokopedia.com/momacy" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-5 py-3 bg-white/80 text-green-600 rounded-xl font-outfit font-semibold hover:bg-white transition-colors border border-green-200 shadow-sm">
                <Store className="w-4 h-4" /> Tokopedia
              </a>
              <a href="https://buyer.paxelmarket.co/product/PRDEP7AEURKQL9F2NZ/PRDEP7AEURKQL9F2NZ" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-5 py-3 bg-white/80 text-yellow-600 rounded-xl font-outfit font-semibold hover:bg-white transition-colors border border-yellow-200 shadow-sm">
                <Store className="w-4 h-4" /> Paxel
              </a>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-slate-900 text-slate-400 py-16 px-6 md:px-12 rounded-t-[3rem] mt-12">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div className="lg:col-span-2">
              <Link href="/" className="font-baloo text-4xl font-bold text-white mb-4 block">Momacy.</Link>
              <p className="font-outfit text-slate-400 max-w-sm leading-relaxed mb-6">
                MPASI bergizi lengkap, siap saji — tanpa ribet masak dari nol. Diproduksi fresh dari Boyolali.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold text-white mb-6 uppercase tracking-wider text-sm">Hubungi Kami</h4>
              <ul className="space-y-4 font-outfit">
                <li><a href="https://wa.me/6288216646445" className="hover:text-brand-coral transition-colors">0882-1664-6445</a></li>
                <li><a href="https://instagram.com/momacympasi" className="hover:text-brand-coral transition-colors">@momacympasi</a></li>
                <li>Buka: 09.00 – 17.00</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-white mb-6 uppercase tracking-wider text-sm">Alamat Dapur</h4>
              <p className="font-outfit leading-relaxed">
                Bumi Asri 1 No.12 Blok C,<br />
                Karangmojo, Sawahan,<br />
                Kec. Ngemplak,<br />
                Kabupaten Boyolali,<br />
                Jawa Tengah 57375
              </p>
            </div>
          </div>
          <div className="max-w-7xl mx-auto border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 font-outfit text-sm">
            <p>&copy; {new Date().getFullYear()} Momacy MPASI. All rights reserved.</p>
            <p>Designed with ❤️ for Momacy</p>
          </div>
        </footer>

      </div>
    </main>
  );
}

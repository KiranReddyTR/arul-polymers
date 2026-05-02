/// <reference path="../../types/lordicon.d.ts" />
import { useRef } from "react";
import { ShieldCheck } from "lucide-react";
import { Link } from "react-router";
import { motion, useScroll, useTransform } from "motion/react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

import { HeroVideo } from "../ui/HeroVideo";
import { ImageAutoSlider } from "../ui/image-auto-slider";
import { Button as MovingBorderButton } from "../ui/moving-border";
import CountUp from "react-countup";





export function Home() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const productsRef = useRef<HTMLDivElement>(null);
  const aboutRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: aboutRef,
    offset: ["start end", "end start"]
  });

  const aboutImageY = useTransform(scrollYProgress, [0, 1], [0, -50]);

  const industries = [
    { title: "Automobile & OEM", desc: "Precision engine mounts, gaskets, and specialized seals", src: "/images/pr5.jpg", alt: "Automobile" },
    { title: "Mining & Mineral process", desc: "Ball Mill Liners, Ceramic pulley lagging sheets, impact bar and heavy duty wear protection", src: "/images/pr2.png", alt: "Mining" },
    { title: "Water Desalination", desc: "WRAS-approved potable water solutions and seals", src: "/images/pr4.jpg", alt: "Water" },
    { title: "Power Plants (FGD)", desc: "Specialty FFKM, FKM, & NBR O-Rings and SC valves.", src: "/images/i3.png", alt: "Power" },
    { title: "Agriculture", desc: "Durable polymer compounds for modern farming machinery", src: "/images/i4.png", alt: "Agriculture" },
  ];

  const containerVariants: any = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants: any = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        duration: 0.8, 
        ease: [0.16, 1, 0.3, 1]
      } 
    }
  };

  return (
    <div className="bg-white text-slate-900 min-h-screen pt-14 md:pt-[72px] pb-24 font-bt-regular overflow-x-hidden">
      
      {/* Hero Video Section */}
      <HeroVideo />

      {/* Engineering Excellence Section */}
      <section className="relative overflow-hidden pt-32 pb-24 bg-gradient-to-br from-[#FF1A24] via-[#2D4589] to-[#0066FF]">
        {/* Abstract background mesh */}
        <div className="absolute inset-0 opacity-30">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_30%,rgba(255,255,255,0.6)_0,transparent_50%)]" />
            <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_80%_70%,rgba(255,255,255,0.6)_0,transparent_50%)]" />
        </div>

        <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
            className="max-w-7xl mx-auto px-4 text-center relative z-10"
        >
            <motion.h2 variants={itemVariants} className="text-3xl md:text-5xl font-bt-headline text-white mb-6 tracking-tighter leading-tight">
                Engineering Excellence in Rubber <br /> & Polymer Solutions
            </motion.h2>
            <motion.p variants={itemVariants} className="text-white/80 text-lg md:text-2xl max-w-4xl mx-auto mb-16 font-mont-regular leading-relaxed">
                Industry-leading innovation in corrosion protection, material handling, and industrial rubber components.
            </motion.p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 max-w-7xl mx-auto">
                {[
                    { 
                        label: "Global Presence", 
                        icon: "https://cdn.lordicon.com/rpviwvwn.json",
                        colors: "primary:#e83a30,secondary:#4030e8",
                        accent: "bg-[#0066FF]/80" 
                    },
                    { 
                        label: "Certified Quality", 
                        icon: "https://cdn.lordicon.com/wjdlpfml.json", 
                        colors: "primary:#0066FF,secondary:#FF1A24",
                        accent: "bg-[#FF1A24]/80" 
                    },
                    { 
                        label: "Advanced R&D", 
                        icon: "https://cdn.lordicon.com/wjyqkiew.json", 
                        colors: "primary:#FF1A24,secondary:#0066FF",
                        accent: "bg-[#0066FF]/80" 
                    }
                ].map((card, i) => (
                    <motion.div 
                        key={i}
                        variants={itemVariants}
                        whileHover={{ y: -5, scale: 1.02 }}
                        className="bg-white rounded-3xl p-6 flex flex-row items-center gap-6 shadow-2xl shadow-black/30 group cursor-pointer border-2 border-slate-100"
                    >
                        <div className={`w-20 h-20 rounded-2xl ${card.accent} flex items-center justify-center shrink-0`}>
                            {/* @ts-ignore */}
                            <lord-icon
                                src={card.icon}
                                trigger="loop-on-hover"
                                delay="500"
                                stroke="light"
                                colors={card.colors}
                                style={{ width: "80px", height: "80px" }}
                            />
                        </div>
                        <div className="text-left font-bt-bold text-[#0066FF] text-lg md:text-xl uppercase tracking-tighter leading-tight">
                            {card.label}
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Explore Solutions button removed as requested */}
        </motion.div>
      </section>

      {/* Industries We Serve Section */}
      <section className="py-24 bg-slate-950 relative overflow-hidden selection:bg-red-500 selection:text-white">
        {/* Premium Background Concept */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-900 via-[#0A0F1A] to-black opacity-90" />
        <div className="absolute inset-0 opacity-10 pointer-events-none" 
             style={{ 
                 backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.2) 1px, transparent 0)', 
                 backgroundSize: '32px 32px' 
             }} 
        />
        
        {/* Decorative Glowing Orbs */}
        <div className="absolute top-0 left-0 w-[40%] h-[40%] bg-[#E31E24]/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-0 w-[40%] h-[40%] bg-[#0066FF]/10 rounded-full blur-[100px]" />

        <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-7xl mx-auto px-4 relative z-10"
        >
            <div className="text-center mb-16 px-4 md:px-0">
                <div className="flex flex-col items-center">
                  <motion.div 
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/80 text-[10px] font-bt-bold uppercase tracking-[0.4em] mb-12 shadow-2xl backdrop-blur-sm"
                  >
                      <div className="w-1.5 h-1.5 rounded-full bg-[#E31E24]" />
                      Global Industries We Transform
                  </motion.div>
                  <motion.h2 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="text-4xl md:text-7xl font-bt-headline uppercase tracking-tighter text-white mb-8 leading-[1.1]"
                  >
                    Global Industries <br /> <span className="text-[#E31E24]">We Transform</span>
                  </motion.h2>
                  <motion.p 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                    className="text-lg md:text-xl text-white/60 font-mont-regular leading-relaxed max-w-2xl text-center"
                  >
                    A cohesive force of dedicated professionals, skilled and unified in driving industrial excellence across the globe.
                  </motion.p>
                </div>
            </div>

            <div className="mt-20">
                <ImageAutoSlider 
                    items={industries}
                    duration={40}
                />
            </div>
        </motion.div>
      </section>

      {/* About Us Section */}
      <section ref={aboutRef} className="pt-12 pb-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
            <motion.div 
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="mb-16"
            >
                <div className="flex items-center gap-4 mb-4">
                    <div className="h-0.5 w-12 bg-[#FF1A24]" />
                    <span className="text-[#FF1A24] font-bt-bold text-xs uppercase tracking-[0.4em]">Legacy of Excellence</span>
                </div>
                <h3 className="text-[#0066FF] text-5xl md:text-7xl font-bt-headline uppercase tracking-tighter">About Us</h3>
            </motion.div>

            <div className="flex flex-col lg:flex-row gap-16 items-start">
                <div className="lg:w-[55%] space-y-12">
                    <motion.div 
                        initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                        className="relative pl-8 border-l-2 border-slate-100"
                    >
                        <div className="absolute -left-[5px] top-0 w-2.5 h-2.5 rounded-full bg-[#FF1A24]" />
                        <h4 className="text-[#0066FF] font-bt-bold text-lg uppercase mb-3 opacity-60">1978 — Inception</h4>
                        <p className="text-xl md:text-2xl font-mont-regular text-slate-700 leading-relaxed italic">
                            Founded in the year 1978, <span className="text-[#FF1A24] font-bt-bold not-italic">Arul Polymers</span> has been one of the earliest Companies in India to understand that Corrosion and Abrasion caused damages.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <MovingBorderButton
                            borderRadius="1.5rem"
                            as="div"
                            containerClassName="h-full w-full !h-auto"
                            className="bg-white p-8 rounded-[1.5rem] border border-slate-100 relative group/glow overflow-hidden transition-all duration-500 !flex !flex-col !items-start !justify-start !text-slate-900"
                            borderClassName="bg-[radial-gradient(#0066FF_40%,transparent_60%)]"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-[#0066FF]/45 to-transparent opacity-0 group-hover/glow:opacity-100 transition-opacity duration-500" />
                            <h4 className="text-[#0066FF] font-bt-bold text-sm uppercase mb-4 tracking-widest relative z-10">Evolution</h4>
                            <p className="text-slate-600 font-mont-regular text-base leading-relaxed relative z-10 text-left">
                                Since then, <span className="font-bold">Arul Polymers</span> has gone on to become India’s foremost Rubber Lining Companies.
                            </p>
                        </MovingBorderButton>

                        <MovingBorderButton
                            borderRadius="1.5rem"
                            as="div"
                            containerClassName="h-full w-full !h-auto"
                            className="bg-white p-8 rounded-[1.5rem] border border-slate-100 relative group/glow overflow-hidden transition-all duration-500 !flex !flex-col !items-start !justify-start !text-slate-900"
                            borderClassName="bg-[radial-gradient(#FF1A24_40%,transparent_60%)]"
                        >
                            <div className="absolute inset-0 bg-gradient-to-br from-[#0066FF]/35 to-transparent opacity-0 group-hover/glow:opacity-100 transition-opacity duration-500" />
                            <h4 className="text-[#0066FF] font-bt-bold text-sm uppercase mb-4 tracking-widest relative z-10">1998 — Expansion</h4>
                            <p className="text-slate-600 font-mont-regular text-base leading-relaxed relative z-10 text-left">
                                <span className="font-bold">Arul Polymers</span> founded in the year of 1998 to support compounding & calendering operations.
                            </p>
                        </MovingBorderButton>
                    </div>

                    <motion.div 
                        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                        className="space-y-6"
                    >
                        <p className="text-lg md:text-xl font-mont-regular text-slate-600 leading-relaxed max-w-2xl">
                            Now <span className="text-[#0066FF] font-bt-bold">Arul Polymers</span> specializes in Molded Rubber components for Automotive, Aerospace & Defence, Mining, Potable Water, Agriculture & Industrial sectors.
                        </p>
                        
                        <div className="flex flex-wrap items-center gap-6 pt-4">
                            <div className="px-6 py-4 bg-white shadow-lg shadow-black/5 rounded-2xl border border-slate-100 flex items-center gap-4">
                                <ShieldCheck className="text-[#FF1A24] w-6 h-6" />
                                <span className="font-bt-bold text-slate-800 text-xs md:text-sm uppercase tracking-widest">
                                    IATF 16949 & ISO 9001:2015 CERTIFIED
                                </span>
                            </div>
                            <div className="flex gap-6">
                                <motion.img whileHover={{ scale: 1.1 }} src="/images/TUV SUD.png" alt="TUV SUD" className="h-16 md:h-20 w-auto transition-all drop-shadow-sm" />
                                <motion.img whileHover={{ scale: 1.1 }} src="/images/TUV SUD ISO.png" alt="TUV SUD ISO" className="h-16 md:h-20 w-auto transition-all drop-shadow-sm" />
                            </div>
                        </div>
                    </motion.div>
                </div>

                <motion.div 
                    style={{ y: aboutImageY }}
                    className="lg:w-[45%] relative"
                >
                    <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-[0_40px_80px_-15px_rgba(0,0,0,0.2)] border-8 border-white">
                        <ImageWithFallback src="/images/TCP78.jpg" alt="Arul Polymers Manufacturing Facility" className="w-full h-[550px] object-contain bg-slate-50 p-8" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                    </div>
                    {/* Floating Badge */}
                    <div className="absolute -bottom-6 -left-6 z-20 bg-white p-8 rounded-[2rem] shadow-2xl border border-slate-50 max-w-[200px]">
                        <div className="text-4xl font-bt-bold text-[#FF1A24]">
                            <CountUp end={45} duration={1.5} enableScrollSpy scrollSpyOnce />+
                        </div>
                        <div className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mt-1 leading-tight">Years of Industrial Presence</div>
                    </div>
                  {/* Background acccents */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-[#0066FF]/35 via-transparent to-[#FF1A24]/35 rounded-full blur-3xl -z-10" />
                </motion.div>
            </div>
        </div>
      </section>



      {/* Final CTA Section - Bespoke Midnight Aurora Aesthetic */}
      <section 
        className="pt-32 pb-32 relative overflow-hidden border-t border-white/5"
        style={{
          background: 'radial-gradient(at 0% 0%, #0f172a 0, transparent 50%), radial-gradient(at 50% 0%, #1e1b4b 0, transparent 50%), radial-gradient(at 100% 0%, #0f172a 0, transparent 50%), #020617'
        }}
      >
        {/* Dynamic Aurora Accents */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#0066FF]/15 blur-[120px] rounded-full" />
          <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-[#FF1A24]/10 blur-[120px] rounded-full" />
          
          {/* Subtle Grain/Texture Overlay */}
          <div className="absolute inset-0 opacity-[0.02] pointer-events-none" 
               style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/carbon-fibre.png")' }} />
        </div>
        
        <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
            <motion.h2 
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl md:text-7xl font-bt-headline text-white mb-10 tracking-tighter leading-none uppercase"
            >
                Innovating Connections, <br /> Building <span className="text-white/60">Excellence</span>
            </motion.h2>
            <motion.p 
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-white/80 text-lg md:text-2xl font-mont-regular mb-0 max-w-3xl mx-auto leading-relaxed"
            >
                Unlock peak efficiency and performance with our precision-engineered solutions.
            </motion.p>
        </div>
      </section>


    </div>
  );
}

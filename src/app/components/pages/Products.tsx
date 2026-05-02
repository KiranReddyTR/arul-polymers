import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Car, Plane, Settings, ShieldCheck, Zap, Database, CheckCircle2, 
  Factory, Waves, Layers, Beaker, Truck, Drill, Globe, Users, 
  History, BarChart3, Microscope, FileText, ChevronRight, LayoutGrid, Star
} from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { Link } from "react-router";
import PixelCard from "../ui/PixelCard";
import { Carousel } from "../ui/Carousel";
import BlurText from "../ui/BlurText";

type Category = "All" | "Aerospace & Defence" | "Automobile & OEM" | "Mining" | "Water Desalination" | "Oil & Gas" | "Agriculture" | "Other Industries";

interface ProductItem {
  name: string;
  category: Category;
  image: string;
  desc: string;
  tags: string[];
}

const productGallery: ProductItem[] = [
  {
    name: "Varunastra Grid Separator",
    category: "Aerospace & Defence",
    image: "/images/pa1.png",
    desc: "Propulsion system component for heavy-weight torpedoes. Specialized polymer with extreme insulation resistance.",
    tags: ["Defense", "High-Voltage"]
  },
  {
    name: "Arul Impact Bars (UHMWPE)",
    category: "Other Industries",
    image: "/images/pa2.png",
    desc: "UHMWPE top coat logic for material transfer points. Absorbs massive kinetic energy.",
    tags: ["Bulk Handling", "Logistics"]
  },
  {
    name: "Ceramic Pulley Lagging",
    category: "Other Industries",
    image: "/images/pa3.png",
    desc: "92% Alumina tiles embedded in rubber sheets to prevent conveyor belt slippage.",
    tags: ["Conveyor", "Durability"]
  },
  {
    name: "TVSM Air Intake Boots",
    category: "Automobile & OEM",
    image: "/images/pa4.png",
    desc: "IATF-16949 compliant components for global heavy-vehicle and 2-wheeler leaders.",
    tags: ["Auto OEM", "IATF"]
  },
  {
    name: "Arul Bond CV720 Adhesive",
    category: "Other Industries",
    image: "/images/pa5.png",
    desc: "High-strength industrial adhesive for staple fiber and caustic soda plants.",
    tags: ["Chemical", "Binding"]
  },
  {
    name: "Mill Liners (Shell Plate)",
    category: "Mining",
    image: "/images/pa6.png",
    desc: "Rubber-steel composite liners designed via MillTraj simulation for maximum throughput.",
    tags: ["Mining", "Steel Lined"]
  },
  {
    name: "TVSM OUTLET",
    category: "Automobile & OEM",
    image: "/images/pa7.png",
    desc: "Precision-engineered outlet systems for internal combustion engines.",
    tags: ["Auto OEM", "Precision"]
  },
  {
    name: "BAND HEAD LAMP",
    category: "Automobile & OEM",
    image: "/images/pa8.png",
    desc: "Heat-resistant silicone and rubber bands for specialized lighting fixtures.",
    tags: ["Lighting", "Heat Resistant"]
  },
  {
    name: "CARCLO ROLLERS",
    category: "Other Industries",
    image: "/images/pa9.png",
    desc: "High-durability rollers for industrial printing and manufacturing lines.",
    tags: ["Industrial", "Rollers"]
  },
  {
    name: "TVSM WHEEL HUB",
    category: "Automobile & OEM",
    image: "/images/pa10.png",
    desc: "Critical sealing components for heavy-duty wheel hub assemblies.",
    tags: ["Seals", "Heavy Duty"]
  },
  {
    name: "TVSM VIBRATION PAD",
    category: "Automobile & OEM",
    image: "/images/pa11.png",
    desc: "Damping pads for noise and vibration reduction in automotive chassis.",
    tags: ["Damping", "NVH Control"]
  },
  {
    name: "ADITYA BIRLA SEALS",
    category: "Other Industries",
    image: "/images/pa12.png",
    desc: "Critical sealing solutions for corrosive chemical processing environments.",
    tags: ["Aditya Birla", "Chemical"]
  },
  {
    name: "PARKER SEALS & ORINGS",
    category: "Other Industries",
    image: "/images/pa13.png",
    desc: "Premium hydraulic and pneumatic sealing components for industrial machinery.",
    tags: ["Parker", "Hydraulic"]
  },
  {
    name: "WOLVOIL-AVTEC BELLOW & GASKET",
    category: "Automobile & OEM",
    image: "/images/pa14.png",
    desc: "High-precision components for automotive hydraulic and steering systems.",
    tags: ["Wolvoil", "OEM"]
  },
  {
    name: "AFTER MARKET BRAKE ASSEMBLY",
    category: "Automobile & OEM",
    image: "/images/pa15.png",
    desc: "Complete brake assembly systems for long-cycle reliability in secondary markets.",
    tags: ["Brakes", "Aftermarket"]
  },
  {
    name: "AFTER MARKET SILENT BLOC",
    category: "Automobile & OEM",
    image: "/images/pa16.png",
    desc: "High-durability silent blocks for suspension and chassis vibration control.",
    tags: ["Suspension", "NVH"]
  },
  {
    name: "FILTER GASKET",
    category: "Automobile & OEM",
    image: "/images/pa17.png",
    desc: "Chemical-resistant gaskets for industrial filtration and processing plants.",
    tags: ["Filtration", "Seals"]
  },
  {
    name: "FILLING SHOE",
    category: "Other Industries",
    image: "/images/pa18.png",
    desc: "Technical components for pharmaceutical and material filling systems.",
    tags: ["Filling", "Pharma"]
  },
  {
    name: "WEAR PAD",
    category: "Mining",
    image: "/images/pa19.png",
    desc: "Extreme-wear resistant pads for material handling and infrastructure protection.",
    tags: ["Abrasion", "Lining"]
  },
  {
    name: "CERAMIC HOSE",
    category: "Other Industries",
    image: "/images/pa20.png",
    desc: "Advance ceramic-lined hoses for handling extremely abrasive slurries and powders.",
    tags: ["Ceramic", "High-Wear"]
  },
  {
    name: "CERAMIC HOSE",
    category: "Other Industries",
    image: "/images/pa21.png",
    desc: "Technical ceramic hose variants for specialized industrial flow systems.",
    tags: ["Innovation", "Fluid Handling"]
  },
  {
    name: "GRID SEPARATOR",
    category: "Other Industries",
    image: "/images/pa22.png",
    desc: "Precision separator grids for high-voltage and defense applications.",
    tags: ["Defense", "Precision"]
  },
  {
    name: "DUAL HARDNESS GASKET FOR DI PIPES",
    category: "Water Desalination",
    image: "/images/pa23.png",
    desc: "Engineered dual-component gaskets for Ductile Iron piping systems. Ensures zero-leakage in high-pressure water mains.",
    tags: ["Water", "Seals"]
  },
  {
    name: "VALVE",
    category: "Water Desalination",
    image: "/images/pa24.png",
    desc: "Precision molded rubber components for water control valves and desalination plant systems.",
    tags: ["Fluid Control", "Molded"]
  },
  {
    name: "RUBBER O-RINGS",
    category: "Water Desalination",
    image: "/images/pa25.png",
    desc: "Standard and custom sized rubber O-rings for sealing critical joints in water treatment infrastructure.",
    tags: ["Sealing", "Standard"]
  },
  {
    name: "RUBBER WEDGE",
    category: "Water Desalination",
    image: "/images/pa26.png",
    desc: "Specialized rubber wedges for sealing gate valves and large diameter water pipes.",
    tags: ["Infrastructure", "Valves"]
  },
  {
    name: "FLANGE RUBBER GASKET",
    category: "Water Desalination",
    image: "/images/pa27.png",
    desc: "Full-face and ring-type flange gaskets for heavy-duty water line connections.",
    tags: ["Piping", "Pressure"]
  },
];

export function Products() {
  const [activeTab, setActiveTab] = useState("showcase");
  const [galleryFilter, setGalleryFilter] = useState<Category>("All");

  const menuItems = [
    { id: "showcase", label: "Visual Showcase", icon: LayoutGrid },
    { id: "overview", label: "Corporate Overview", icon: History },
    { id: "technical", label: "R&D & Quality", icon: Beaker },
  ];

  const filteredProducts = productGallery.filter(p => galleryFilter === "All" || p.category === galleryFilter);

  const categories: Category[] = ["All", "Aerospace & Defence", "Automobile & OEM", "Mining", "Water Desalination", "Oil & Gas", "Agriculture", "Other Industries"];

  return (
    <div className="bg-slate-50 text-slate-900 min-h-screen pt-32 pb-24 font-bt-regular overflow-x-hidden relative">
      <div className="absolute top-0 right-0 w-1/3 h-1/2 bg-blue-50/50 blur-[120px] -z-10" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-red-50/30 blur-[120px] -z-10" />
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 relative z-10">
        
        {/* Presentation Header - Aligned with Home Style */}
        <div className="mb-20 text-center relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 text-white text-[10px] font-bt-bold uppercase tracking-[0.4em] mb-10 shadow-2xl"
          >
            An Arul Group Presentation 2026
          </motion.div>
          
          <div className="flex flex-col items-center justify-center">
            <BlurText
              text="Innovating Connections,"
              delay={120}
              animateBy="words"
              direction="top"
              className="text-4xl md:text-8xl font-bt-headline leading-[0.85] tracking-tighter uppercase text-[#0066FF]"
              stepDuration={0.4}
            />
            <BlurText
              text="Building Excellence"
              delay={300}
              animateBy="words"
              direction="top"
              className="text-4xl md:text-8xl font-bt-headline leading-[0.85] tracking-tighter uppercase text-slate-900 mt-2"
              stepDuration={0.4}
            />
          </div>
          <p className="text-slate-500 font-mont-regular text-lg max-w-2xl mx-auto leading-relaxed mt-10">
            Visual showcase of our specialized rubber and polymer formulations in action. Visualizing technical mastery across elite industrial sectors.
          </p>
        </div>

        {/* Primary Navigation - Consistent Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-20">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center gap-3 px-8 py-4 rounded-2xl text-[10px] font-bt-bold uppercase tracking-widest transition-all ${
                activeTab === item.id 
                ? "bg-slate-900 text-white shadow-2xl scale-105" 
                : "bg-white text-slate-500 border border-slate-100 hover:border-[#0066FF]"
              }`}
            >
              <item.icon className={`w-4 h-4 ${activeTab === item.id ? "text-[#8E2435]" : ""}`} />
              {item.label}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            {activeTab === "showcase" && (
              <div className="space-y-24">
                  {/* Visual Showcase Gallery */}
                  <div className="space-y-12 mt-12">
                    {/* Gallery Filters */}
                    <div className="flex flex-wrap items-center justify-center gap-3 bg-white/80 backdrop-blur-md p-4 rounded-3xl border border-slate-100 sticky top-32 z-40 shadow-sm">
                        {categories.map((cat) => (
                          <button
                            key={cat}
                            onClick={() => setGalleryFilter(cat)}
                            className={`px-8 py-3.5 rounded-2xl text-[10px] font-bt-headline uppercase tracking-tighter transition-all ${
                              galleryFilter === cat 
                              ? "bg-[#0066FF] text-white shadow-2xl scale-105" 
                              : "text-slate-400 hover:text-black bg-slate-100/80"
                            }`}
                          >
                            {cat}
                          </button>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        <AnimatePresence mode="popLayout">
                          {filteredProducts.map((product, idx) => (
                            <motion.div
                              layout
                              key={product.name}
                              initial={{ opacity: 0, scale: 0.9 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.8 }}
                              transition={{ duration: 0.4 }}
                              className="group flex flex-col bg-white border border-slate-100 rounded-[2.5rem] overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500"
                            >
                              <div className="relative aspect-[4/5] bg-white border-b border-slate-50 overflow-hidden">
                                <ImageWithFallback
                                  src={product.image}
                                  alt={product.name}
                                  className="w-full h-full object-contain p-8 group-hover:scale-105 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                                  <div className="flex flex-wrap gap-2">
                                    {product.tags.map(tag => (
                                      <span key={tag} className="text-[7px] font-bt-bold uppercase bg-white/20 backdrop-blur-md text-white px-3 py-1 rounded-full border border-white/95">
                                        {tag}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              </div>
                              <div className="p-6 space-y-2 text-left bg-white h-full flex flex-col">
                                <span className="text-[9px] font-bt-bold uppercase tracking-[0.2em] text-[#0066FF] block">{product.category}</span>
                                <h3 className="text-lg font-bt-headline uppercase tracking-tighter text-slate-900 leading-tight">{product.name}</h3>
                                <p className="text-[10px] font-mont-regular text-slate-500 leading-relaxed line-clamp-2 mt-auto">{product.desc}</p>
                              </div>
                            </motion.div>
                          ))}
                        </AnimatePresence>
                    </div>
                  </div>
                 {/* Industries We Serve Section - Merged Global Presence Layout */}
                 <div className="bg-slate-900 rounded-[5rem] p-12 md:p-24 text-white relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-2/3 h-full bg-[#8E2435]/35 blur-[150px] -mr-32" />
                    <div className="grid lg:grid-cols-2 gap-20 items-center relative z-10">
                        <div className="space-y-10 text-left">
                            <div className="flex items-center gap-4">
                                <div className="h-0.5 w-12 bg-[#8E2435]" />
                                <span className="text-[#8E2435] font-bt-bold text-xs uppercase tracking-[0.4em]">Sector Mastery</span>
                            </div>
                            <div className="flex flex-col items-start">
                                <BlurText
                                   text="Global Industries We"
                                   delay={120}
                                   animateBy="words"
                                   direction="top"
                                   className="text-4xl md:text-7xl font-bt-headline uppercase tracking-tighter text-[#0066FF]"
                                   stepDuration={0.4}
                                />
                                <BlurText
                                   text="Transform"
                                   delay={300}
                                   animateBy="words"
                                   direction="top"
                                   className="text-4xl md:text-7xl font-bt-headline uppercase tracking-tighter text-[#8E2435] mt-2"
                                   stepDuration={0.4}
                                />
                            </div>
                            <p className="text-lg text-slate-200 font-mont-regular max-w-xl leading-relaxed">
                                Precision-engineered polymer solutions and rubber lining expertise, protecting mission-critical assets across seven core technical sectors.
                            </p>
                            <div className="flex gap-12 border-t border-white/45 pt-10">
                                <div className="space-y-2">
                                    <div className="text-4xl font-bt-headline text-[#8E2435] tracking-tighter">46+</div>
                                    <div className="text-[9px] font-bt-bold uppercase text-slate-500 tracking-widest leading-tight">Years of <br /> Industrial Trust</div>
                                </div>
                                <div className="space-y-2">
                                    <div className="text-4xl font-bt-headline text-[#0066FF] tracking-tighter">600+</div>
                                    <div className="text-[9px] font-bt-bold uppercase text-slate-500 tracking-widest leading-tight">Elite <br /> Engineer Force</div>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white/20 border border-white/45 p-12 rounded-[4rem] flex flex-col gap-6 backdrop-blur-3xl shadow-2xl text-left">
                            <h4 className="text-xl font-bt-regular uppercase text-white mb-4 border-l-4 border-[#8E2435] pl-6 tracking-[0.1em]">Technical Benchmarks</h4>
                            {[
                                { text: "Wear & Corrosion Liner Experts", icon: ShieldCheck },
                                { text: "IATF Certified R&D Lab Approved", icon: CheckCircle2 },
                                { text: "Defence Grade Propulsion Systems", icon: Star },

                                { text: "Aero & Defense Insulation (Hal)", icon: Plane }
                            ].map((item, i) => (
                                <div key={i} className="flex items-center gap-4 text-[10px] font-bt-bold uppercase tracking-widest text-slate-400 group/item hover:text-white transition-colors">
                                    <item.icon className="w-4 h-4 text-[#8E2435]" /> {item.text}
                                </div>
                            ))}
                        </div>
                    </div>
                 </div>
              </div>
            )}

            {activeTab === "overview" && (
              <div className="grid lg:grid-cols-2 gap-12 items-stretch">
                <div className="bg-white p-12 rounded-[3.5rem] border border-slate-100 shadow-2xl relative overflow-hidden group text-left">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-[#0066FF]/35 blur-[80px] -mr-32 -mt-32" />
                  <History className="w-12 h-12 text-[#0066FF] mb-8" />
                  <h2 className="text-4xl font-bt-regular uppercase mb-8 border-l-4 border-[#8E2435] pl-6 text-[#0066FF] tracking-[0.1em]">Our Legacy</h2>
                  <div className="space-y-6 text-slate-500 font-mont-regular leading-relaxed text-lg italic">
                    <p>
                      Founded in <span className="text-slate-900 font-bt-bold">1978</span>, <span className="text-[#8E2435] font-bt-bold not-italic underline decoration-slate-100">ARUL POLYMERS</span> was one of India's early pioneers in understanding the multi-billion dollar impact of Corrosion and Abrasion. 
                    </p>
                    <p>
                      In <span className="text-slate-900 font-bt-bold">1998</span>, ARUL POLYMERS was established to support compounding & calendering, becoming a global leader in Molded components for Automotive and Aerospace.
                    </p>
                  </div>
                  <div className="mt-12 grid grid-cols-2 gap-8">
                    <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 flex flex-col justify-center">
                      <div className="text-4xl font-bt-regular text-[#0066FF] tracking-tighter">600+</div>
                      <div className="text-[9px] font-bt-bold text-slate-400 uppercase tracking-widest mt-2 leading-tight">Dedicated force</div>
                    </div>
                    <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 flex flex-col justify-center">
                      <div className="text-4xl font-bt-regular text-[#8E2435] tracking-tighter">46Yrs</div>
                      <div className="text-[9px] font-bt-bold text-slate-400 uppercase tracking-widest mt-2 leading-tight">Industrial presence</div>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-900 p-12 rounded-[3.5rem] text-white flex flex-col justify-between relative overflow-hidden group text-left">
                   <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
                   <Globe className="w-12 h-12 text-[#8E2435] mb-8 relative z-10" />
                   <h2 className="text-4xl font-bt-regular uppercase mb-8 border-l-4 border-[#0066FF] pl-6 relative z-10 tracking-[0.1em]">Global Footprint</h2>
                   <div className="relative z-10">
                    <p className="text-slate-400 font-mont-regular mb-10 max-w-sm text-lg leading-relaxed">Extending operations to key regions, fostering partnerships across 4 continents.</p>
                     <div className="grid grid-cols-3 gap-6">
                      {["Thailand", "Indonesia", "Bangladesh", "U.A.E", "Qatar", "Jordan", "Italy", "Senegal", "Congo"].map((country) => (
                        <div key={country} className="flex flex-col gap-2 group/flag cursor-default">
                          <div className="h-0.5 w-full bg-white/45 group-hover/flag:bg-[#8E2435] transition-all duration-500" />
                          <span className="text-sm font-bt-bold uppercase tracking-widest text-slate-400 group-hover/flag:text-white">{country}</span>
                        </div>
                      ))}
                    </div>
                   </div>
                </div>
              </div>
            )}

            {activeTab === "technical" && (
                <div className="space-y-12">
                   <div className="bg-white p-12 rounded-[4rem] border border-slate-100 shadow-3xl text-left">
                      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 px-4">
                         <div>
                            <div className="flex items-center gap-4 mb-4">
                                <div className="h-0.5 w-12 bg-[#8E2435]" />
                                <span className="text-[#8E2435] font-bt-bold text-xs uppercase tracking-[0.4em]">Validation Science</span>
                            </div>
                            <h2 className="text-5xl font-bt-headline uppercase text-[#0066FF] tracking-tighter">Research & <span className="text-[#8E2435]">Quality</span></h2>
                         </div>
                          <div className="mt-8 md:mt-0 flex gap-4">
                            <div className="p-6 bg-slate-100/80 border border-slate-100 rounded-3xl text-center min-w-[140px] shadow-sm">
                                <div className="text-lg font-bt-bold text-black uppercase">Physical</div>
                                <div className="text-[9px] font-bt-bold text-[#0066FF] uppercase tracking-[0.2em] mt-1">Lab View</div>
                            </div>
                            <div className="p-6 bg-slate-100/80 border border-slate-100 rounded-3xl text-center min-w-[140px] shadow-sm">
                                <div className="text-lg font-bt-bold text-black uppercase">Chemical</div>
                                <div className="text-[9px] font-bt-bold text-[#8E2435] uppercase tracking-[0.2em] mt-1">Lab View</div>
                            </div>
                         </div>
                      </div>
                      
                      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                          {[
                            { title: "Mooney Viscometer", use: "Flow Characteristics (ASTM-D3346)" },
                            { title: "Rheometer", use: "Cure & Safety Regions (ASTM-D5289)" },
                            { title: "Universal Testing", use: "Tensile & Adhesion (ASTM-D412)" },
                            { title: "Video Measuring", use: "Precision Dim. Inspection" }
                         ].map(lab => (
                            <div key={lab.title} className="p-10 bg-slate-100/80 rounded-[3.5rem] border border-slate-100 group hover:bg-slate-900 transition-all duration-500 shadow-sm hover:shadow-2xl">
                               <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-[#8E2435] mb-8 shadow-sm group-hover:scale-110 transition-transform">
                                  <Microscope className="w-6 h-6" />
                               </div>
                               <h4 className="text-xl font-bt-regular uppercase mb-4 text-black group-hover:text-white transition-colors tracking-[0.05em]">{lab.title}</h4>
                               <p className="text-[10px] font-bt-bold text-slate-400 uppercase tracking-widest leading-relaxed group-hover:text-slate-500">{lab.use}</p>
                            </div>
                         ))}
                      </div>
                   </div>

                   <div className="bg-slate-900 p-12 rounded-[4rem] text-white text-left">
                      <div className="grid lg:grid-cols-2 gap-20 items-center">
                        <div className="space-y-8">
                            <h3 className="text-5xl font-bt-headline uppercase tracking-tighter text-[#0066FF]">Verification <br /> Systems</h3>
                             <div className="space-y-8">
                                <div className="flex gap-6 items-start">
                                    <div className="w-14 h-14 bg-white/20 border border-white/45 rounded-2xl flex items-center justify-center text-[#8E2435] shadow-inner">
                                        <BarChart3 className="w-7 h-7" />
                                    </div>
                                    <div>
                                        <h5 className="text-[11px] font-bt-bold uppercase tracking-widest text-[#8E2435] mb-2">Muffle Furnace</h5>
                                        <p className="text-sm text-slate-400 font-mont-regular max-w-sm">Ash content inspection (ASTM-D4574) for Carbon and Rubber Purity validation.</p>
                                    </div>
                                 </div>
                                <div className="flex gap-6 items-start">
                                    <div className="w-14 h-14 bg-white/20 border border-white/45 rounded-2xl flex items-center justify-center text-[#0066FF] shadow-inner">
                                        <Zap className="w-7 h-7" />
                                    </div>
                                    <div>
                                        <h5 className="text-[11px] font-bt-bold uppercase tracking-widest text-[#0066FF] mb-2">Flash Point</h5>
                                        <p className="text-sm text-slate-400 font-mont-regular max-w-sm">Processing Oil safety and fire point validation (IS: 1209).</p>
                                    </div>
                                </div>
                            </div>
                         </div>
                        <div className="bg-white/20 border border-white/45 p-12 rounded-[4rem] relative overflow-hidden backdrop-blur-3xl shadow-3xl">
                           <div className="absolute top-0 right-0 p-8 border-b border-l border-white/45 text-[9px] font-bt-bold uppercase tracking-[0.5em] text-zinc-700">ISO 9001:2015</div>
                           <h4 className="text-2xl font-bt-regular uppercase mb-10 text-slate-200 tracking-[0.05em]">Continuous Process</h4>
                           <ul className="space-y-8">
                              {[
                                "Replacing Powders with Granular Chemicals",
                                "Automated Chemical Weighing Systems",
                                "Bar-coding for 100% Traceability Control"
                              ].map(check => (
                                <li key={check} className="flex items-center gap-4 text-[11px] font-bt-bold uppercase tracking-widest text-slate-400">
                                   <div className="w-2 h-2 rounded-full bg-[#8E2435] animate-pulse" /> {check}
                                </li>
                              ))}
                           </ul>
                        </div>
                      </div>
                   </div>
                </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Global Presentation Footer */}
         <div className="mt-32 pt-20 border-t border-slate-200 text-center space-y-12">
            <div className="flex flex-col items-center gap-6">
                <p className="text-slate-400 font-bt-bold text-[10px] uppercase tracking-[0.3em]">Can't find a specific product?</p>
                <Link 
                    to="/connect"
                    className="inline-flex items-center gap-4 px-10 py-5 bg-white border border-slate-200 rounded-2xl shadow-xl text-[10px] font-bt-bold text-[#FF1A24] uppercase tracking-[0.4em] hover:shadow-2xl hover:-translate-y-1 transition-all"
                >
                    Report Issue for products page
                </Link>
            </div>
            <div className="inline-flex gap-4">
                <div className="px-8 py-4 bg-white border border-slate-100 rounded-full shadow-xl text-[10px] font-bt-bold text-[#0066FF] uppercase tracking-[0.3em]">Arul Polymers Unit-I</div>
                <div className="px-8 py-4 bg-white border border-slate-100 rounded-full shadow-xl text-[10px] font-bt-bold text-[#8E2435] uppercase tracking-[0.3em]">Arul Polymers Unit-II</div>
            </div>
            <p className="text-[11px] text-slate-400 font-mont-bold uppercase tracking-[0.6em] opacity-95 text-center">Thank you · Group of Companies · 2026</p>
        </div>
      </div>
    </div>
  );
}

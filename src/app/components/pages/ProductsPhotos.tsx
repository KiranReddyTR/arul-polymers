import { motion } from "motion/react";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { useState, useEffect } from "react";
import { useSearchParams } from "react-router"; // Add useSearchParams
import { Car, Pickaxe, Droplets, Plane, Fuel, Sprout, LayoutGrid, Maximize2, Database, Package, Factory } from "lucide-react";
import { Carousel } from "../ui/Carousel";

export function ProductsPhotos() {
    const [searchParams] = useSearchParams();
    const catParam = searchParams.get("cat");
    const [filter, setFilter] = useState("all");

    useEffect(() => {
        if (catParam) {
            setFilter(catParam);
        }
    }, [catParam]);

    const categories = [
        { id: "all", label: "All Products", icon: <LayoutGrid className="w-4 h-4" /> },
        { id: "aerospace", label: "Aerospace & Defence", icon: <Plane className="w-4 h-4" /> },
        { id: "automobile", label: "Automobile & OEM", icon: <Car className="w-4 h-4" /> },
        { id: "mining", label: "Mining", icon: <Pickaxe className="w-4 h-4" /> },
        { id: "water", label: "Water Desalination", icon: <Droplets className="w-4 h-4" /> },
        { id: "oil-gas", label: "Oil & Gas", icon: <Fuel className="w-4 h-4" /> },
        { id: "agri", label: "Agriculture", icon: <Sprout className="w-4 h-4" /> },
        { id: "other", label: "Other Industries", icon: <Factory className="w-4 h-4" /> },
    ];

    const products = [
        { id: 1, category: "aerospace", title: "Varunastra Grid Separator", image: "/images/pa1.png" },
        { id: 2, category: "other", title: "Arul Impact Bars (UHMWPE)", image: "/images/pa2.png" },
        { id: 3, category: "other", title: "Ceramic Pulley Lagging", image: "/images/pa3.png" },
        { id: 4, category: "automobile", title: "TVSM Air Intake Boots", image: "/images/pa4.png" },
        { id: 5, category: "other", title: "Arul Bond CV720 Adhesive", image: "/images/pa5.png" },
        { id: 6, category: "mining", title: "Mill Liners (Shell Plate)", image: "/images/pa6.png" },
        { id: 7, category: "automobile", title: "TVSM OUTLET", image: "/images/pa7.png" },
        { id: 8, category: "automobile", title: "BAND HEAD LAMP", image: "/images/pa8.png" },
        { id: 9, category: "other", title: "CARCLO ROLLERS", image: "/images/pa9.png" },
        { id: 10, category: "automobile", title: "TVSM WHEEL HUB", image: "/images/pa10.png" },
        { id: 11, category: "automobile", title: "TVSM VIBRATION PAD", image: "/images/pa11.png" },
        { id: 12, category: "other", title: "ADITYA BIRLA SEALS", image: "/images/pa12.png" },
        { id: 13, category: "other", title: "PARKER SEALS & ORINGS", image: "/images/pa13.png" },
        { id: 14, category: "automobile", title: "WOLVOIL-AVTEC BELLOW & GASKET", image: "/images/pa14.png" },
        { id: 15, category: "automobile", title: "AFTER MARKET BRAKE ASSEMBLY", image: "/images/pa15.png" },
        { id: 16, category: "automobile", title: "AFTER MARKET SILENT BLOC", image: "/images/pa16.png" },
        { id: 17, category: "automobile", title: "FILTER GASKET", image: "/images/pa17.png" },
        { id: 18, category: "other", title: "FILLING SHOE", image: "/images/pa18.png" },
        { id: 19, category: "mining", title: "WEAR PAD", image: "/images/pa19.png" },
        { id: 20, category: "other", title: "CERAMIC HOSE", image: "/images/pa20.png" },
        { id: 21, category: "other", title: "CERAMIC HOSE", image: "/images/pa21.png" },
        { id: 22, category: "other", title: "GRID SEPARATOR", image: "/images/pa22.png" },
        { id: 23, category: "water", title: "DUAL HARDNESS GASKET FOR DI PIPES", image: "/images/pa23.png" },
        { id: 24, category: "water", title: "VALVE", image: "/images/pa24.png" },
        { id: 25, category: "water", title: "RUBBER O-RINGS", image: "/images/pa25.png" },
        { id: 26, category: "water", title: "RUBBER WEDGE", image: "/images/pa26.png" },
        { id: 27, category: "water", title: "FLANGE RUBBER GASKET", image: "/images/pa27.png" },
    ];

    const filteredProducts = filter === "all" ? products : products.filter(p => p.category === filter);

    return (
        <div className="bg-white min-h-screen pt-32 pb-24 font-bt-regular">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Header Section */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-4xl mx-auto text-center mb-16"
                >
                    <motion.h1 
                        initial={{ opacity: 0, filter: 'blur(20px)', y: 20 }}
                        whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="text-5xl md:text-7xl font-bt-headline mb-8 leading-[1.1] tracking-tight uppercase bg-gradient-to-r from-[#FF1A24] to-[#0066FF] bg-clip-text text-transparent px-2 py-2 inline-block"
                    >
                        Products
                    </motion.h1>
                </motion.div>
                
                {/* Filter Navigation */}
                <div className="flex flex-wrap justify-center gap-3 mb-16">
                    {categories.map(cat => (
                        <button
                            key={cat.id}
                            onClick={() => setFilter(cat.id)}
                            className={`flex items-center gap-2 px-6 py-3 rounded-full text-[10px] font-bt-headline uppercase tracking-tighter transition-all duration-300 ${filter === cat.id 
                                ? "bg-[#0066FF] text-white shadow-2xl shadow-blue-500/20 scale-105" 
                                : "bg-slate-100/80 text-slate-400 hover:bg-slate-100 border border-slate-100"}`}
                        >
                            {cat.icon}
                            {cat.label}
                        </button>
                    ))}
                </div>

                {/* Photo Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredProducts.map((product, idx) => (
                        <motion.div
                            layout
                            key={product.id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.4, delay: idx * 0.05 }}
                            className="group flex flex-col bg-white border border-slate-100 rounded-[2.5rem] overflow-hidden shadow-2xl hover:shadow-2xl transition-all duration-500"
                        >
                            <div className="relative aspect-[4/3] bg-white border-b border-slate-50 overflow-hidden">
                                <ImageWithFallback
                                    src={product.image}
                                    alt={product.title}
                                    className="w-full h-full object-contain p-10 group-hover:scale-105 transition-transform duration-700"
                                />
                                <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button className="w-10 h-10 rounded-full bg-[#0066FF] flex items-center justify-center text-white shadow-lg transition-transform hover:scale-110">
                                        <Maximize2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                            <div className="p-8 space-y-2 text-left bg-white">
                                <span className="text-[10px] font-bt-bold uppercase tracking-[0.2em] text-[#0066FF] block">{product.category}</span>
                                <h3 className="text-xl md:text-2xl font-bt-headline uppercase tracking-tighter text-slate-900 leading-tight">{product.title}</h3>
                            </div>
                        </motion.div>
                    ))}
                </div>


                <div className="mt-20 pt-10 border-t border-slate-100">
                    <p className="text-[11px] text-slate-400 font-mont-bold uppercase tracking-[0.6em] opacity-95 text-center">Thank you · Group of Companies · 2026</p>
                </div>
            </div>
        </div>
    );
}


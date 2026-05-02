import { motion, AnimatePresence } from "motion/react";
import { Microscope, FlaskConical, Gauge, Activity, Target, Zap, Waves, Settings, Award, Layers, Sparkles, Database, ChevronRight, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { StackedCardsInteraction } from "../ui/stacked-cards-interaction";
import CardStack from "../ui/card-stack";
import { ImageWithFallback } from "../figma/ImageWithFallback";

export function RD() {
    const [activeTab, setActiveTab] = useState("WHAT WE DO?");

    const fadeIn = {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { duration: 0.8 }
    };

    const sections = [
        {
            id: "WHAT WE DO?",
            icon: <Target className="w-5 h-5" />,
            title: "What We Do?",
            content: (
                <div className="space-y-6">
                    <p className="text-lg leading-relaxed text-slate-500 font-mont-regular border-l-2 border-[#FF1A24]/60 pl-6 py-1">
                        Research & Development is at the heart of all our endeavours. Our growth depends on it.
                    </p>
                    <div className="grid md:grid-cols-2 gap-8 mt-8">
                        <div className="space-y-4">
                            <p className="text-sm text-slate-500 font-medium">
                                We have developed several critical components like:
                            </p>
                            <ul className="grid grid-cols-1 gap-2">
                                {["Bonded Valve", "Electrical resistance components (8 TὨ)", "Shock Mount", "Grid separator (VARNASTURA)"].map(item => (
                                    <li key={item} className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-100/50 rounded-xl text-xs font-bold text-slate-600">
                                        <CheckCircle2 className="w-3.5 h-3.5 text-[#FF1A24]" /> {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="p-6 bg-slate-50 border border-slate-100 rounded-3xl relative overflow-hidden">
                            <h4 className="text-xs font-bt-bold mb-4 uppercase tracking-widest text-slate-400">Critical Polymers</h4>
                            <div className="flex flex-wrap gap-2">
                                {["FKM", "AEM", "ACM", "CSM", "Silicone", "Viton"].map(p => (
                                    <span key={p} className="px-3 py-1 rounded-full bg-white border border-slate-100 text-[9px] font-bold text-slate-500 tracking-widest uppercase">
                                        {p}
                                    </span>
                                ))}
                            </div>
                            <p className="mt-6 text-[11px] text-slate-400 font-light leading-relaxed">
                                High-performance elastomers for extreme environments.
                            </p>
                        </div>
                    </div>
                </div>
            )
        },
        {
            id: "FACILITY",
            icon: <Settings className="w-5 h-5" />,
            title: "Facility",
            content: (
                <div className="space-y-16">
                    {/* Top Row: Text Left, f1.png Right */}
                    <div className="flex flex-col md:flex-row gap-10 items-center">
                        <div className="flex-1 space-y-4">
                            <h3 className="text-2xl font-bold text-slate-800 tracking-tight">Equipped to excel</h3>
                            <p className="text-sm text-slate-500 leading-relaxed font-light">
                                Our facilities are world class and we have invested in the finest technologies and process systems to ensure that every product that rolls out of our factory meet the highest quality standards. Constant upgrading of facilities, strong R&D and testing parameters all add up to position us on the cutting edge.
                            </p>
                        </div>
                        <div className="flex-1 w-full relative aspect-video rounded-2xl overflow-hidden shadow-sm border border-slate-100">
                            <ImageWithFallback
                                src="/images/f1.png"
                                alt="Advanced Testing Facility"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>

                    {/* Bottom Row: f2.png Left, Text Right */}
                    <div className="flex flex-col md:flex-row-reverse gap-10 items-center">
                        <div className="flex-1 space-y-4">
                            <h3 className="text-2xl font-bold text-slate-800 tracking-tight">Innovation is the key</h3>
                            <p className="text-sm text-slate-500 leading-relaxed font-light">
                                As a company that responds to customer requirements with customized solutions, innovation rides high with us. This challenge is what drives us and going by our track record no challenge is challenge enough for us.
                            </p>
                            <div className="pt-4 flex gap-4">
                                <div className="px-4 py-2 rounded-lg bg-slate-50 border border-slate-100 text-[10px] font-bt-bold uppercase tracking-widest text-[#0066FF]">Customized Solutions</div>
                                <div className="px-4 py-2 rounded-lg bg-slate-50 border border-slate-100 text-[10px] font-bt-bold uppercase tracking-widest text-[#FF1A24]">Global Track Record</div>
                            </div>
                        </div>
                        <div className="flex-1 w-full relative aspect-video rounded-2xl overflow-hidden shadow-sm border border-slate-100">
                            <ImageWithFallback
                                src="/images/f2.png"
                                alt="Innovation & R&D"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                </div>
            )
        },
        {
            id: "STANDARDS",
            icon: <Award className="w-5 h-5" />,
            title: "Standards",
            content: (
                <div className="space-y-12">
                    <div className="max-w-xl">
                        <h3 className="text-xl font-bold text-slate-800 tracking-tight mb-2">Measuring up to International Quality Standards</h3>
                        <p className="text-sm text-slate-500 leading-relaxed font-light">
                            The fact that we cater to a wide global clientele entitles that our quality standards are on par with the best. Our testing parameters are spot on and meet the most stringent standards.
                        </p>
                    </div>

                    <div className="relative w-full max-w-4xl mx-auto rounded-[2rem] overflow-hidden border border-slate-100 shadow-sm">
                        <ImageWithFallback
                            src="/images/s.png"
                            alt="International Standards Chart"
                            className="w-full h-auto"
                        />
                    </div>
                </div>
            )
        },
        {
            id: "OUR RANGE OF RUBBERS",
            icon: <Database className="w-5 h-5" />,
            title: "Our Range of Rubbers",
            content: (
                <div className="space-y-12">
                    <div className="max-w-2xl">
                        <p className="text-sm text-slate-500 leading-relaxed font-light mb-6">
                            We have developed various compounds for the hardness ranging from 35 – 100 shore A & 35 to 90 shore D, using a wide range of polymers such as NR, SBR, Nitrile, NBR + PVC, Silicone, Viton, EPDM, Hypalon.
                        </p>
                    </div>
                    <div className="relative w-full max-w-4xl mx-auto rounded-[2rem] overflow-hidden border border-slate-100 shadow-sm">
                        <ImageWithFallback
                            src="/images/r.png"
                            alt="Range of Rubbers"
                            className="w-full h-auto"
                        />
                    </div>
                </div>
            )
        },
        {
            id: "TESTING EQUIPMENTS",
            icon: <FlaskConical className="w-5 h-5" />,
            title: "Testing Equipments",
            content: (
                <div className="space-y-12">
                    <div className="max-w-2xl">
                        <p className="text-sm text-slate-500 leading-relaxed font-light mb-6">
                            Our Research and Development includes state of art testing equipment and testing machines that are regularly maintained and calibrated. Various testing procedures are carried out from raw material stage to the final products.
                        </p>
                    </div>
                    <div className="max-w-3xl mx-auto pt-40 pb-12">
                        <CardStack 
                            items={[
                                { id: 1, src: "/images/t1.png", alt: "Testing 1", title: "Mooney Viscometer", description: "Precision viscosity and scorch characteristics measurement." },
                                { id: 2, src: "/images/t2.png", alt: "Testing 2", title: "Moving Die Rheometer", description: "Advanced cure properties analysis for compounds." },
                                { id: 3, src: "/images/t3.png", alt: "Testing 3", title: "Tensile Tester", description: "Dynamic physical property evaluation of elastomers." },
                                { id: 4, src: "/images/t4.png", alt: "Testing 4", title: "Compression Set", description: "Long-term deformation resistance testing." },
                                { id: 5, src: "/images/t5.png", alt: "Testing 5", title: "Abrasion Tester", description: "NBS Abrasion resistance verification for mining products." },
                                { id: 6, src: "/images/t6.png", alt: "Testing 6", title: "Specific Gravity", description: "Density verification for high-precision compounds." },
                                { id: 7, src: "/images/t7.png", alt: "Testing 7", title: "Hardness Tester", description: "Shore A & Shore D measurement specialists." },
                                { id: 8, src: "/images/t8.png", alt: "Testing 8", title: "Aging Oven", description: "Simulated environmental life-cycle testing." },
                                { id: 10, src: "/images/t10.png", alt: "Testing 10", title: "Calibrated Lab Mix", description: "Uniform sample preparation for R&D trials." },
                            ]}
                        />
                    </div>
                </div>
            )
        },
        {
            id: "EXPERIENCE",
            icon: <Activity className="w-5 h-5" />,
            title: "Experience",
            content: (
                <div className="space-y-12">
                    <div className="grid md:grid-cols-2 gap-12">
                        <div className="space-y-6">
                            <h4 className="text-lg font-bold text-[#0066FF] uppercase tracking-tight">Expertise since 1978</h4>
                            <p className="text-sm text-slate-500 leading-relaxed font-light">
                                Since 1978, rubber has been our mainstay. We have perfected the art of compounding—an intricate process using varied ingredient ratios.
                            </p>
                            <div className="p-6 rounded-2xl border-l-4 border-[#0066FF] bg-blue-100/65">
                                <p className="text-xs italic font-medium text-slate-600 leading-relaxed">"Consistently ensuring quality through decades of field expertise."</p>
                            </div>
                        </div>
                        <div className="space-y-6">
                            <h4 className="text-lg font-bold text-[#FF1A24] uppercase tracking-tight">Thinking Out of the Box</h4>
                            <p className="text-sm text-slate-500 leading-relaxed font-light">
                                Constant innovation distinguishes our pursuit. Every step optimize quality and speeds up production parameters.
                            </p>
                            <div className="flex gap-4">
                                <div className="p-6 rounded-xl border border-blue-100 bg-blue-100/65 flex-1 text-center group hover:bg-[#0066FF] transition-colors">
                                    <div className="text-2xl font-bt-headline text-[#0066FF] group-hover:text-white mb-1 transition-colors uppercase">1978</div>
                                    <div className="text-[8px] font-bt-bold text-[#0066FF]/95 group-hover:text-white transition-colors uppercase tracking-widest">Start</div>
                                </div>
                                <div className="p-6 rounded-xl border border-red-100 bg-red-100/65 flex-1 text-center group hover:bg-[#FF1A24] transition-colors">
                                    <div className="text-2xl font-bt-headline text-[#FF1A24] group-hover:text-white mb-1 transition-colors uppercase">20+</div>
                                    <div className="text-[8px] font-bt-bold text-[#FF1A24]/95 group-hover:text-white transition-colors uppercase tracking-widest">Experts</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )
        },
        {
            id: "LAB",
            icon: <FlaskConical className="w-5 h-5" />,
            title: "Lab",
            content: (
                <div className="space-y-12">
                    <div className="max-w-2xl">
                        <p className="text-sm text-slate-500 leading-relaxed font-light mb-6">
                            Our advanced laboratory is equipped with state-of-the-art instruments to ensure the highest quality of our polymer compounds and products.
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="relative aspect-video rounded-3xl overflow-hidden border border-slate-100 shadow-sm">
                            <ImageWithFallback
                                src="/images/lab1.png"
                                alt="Laboratory View 1"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="relative aspect-video rounded-3xl overflow-hidden border border-slate-100 shadow-sm">
                            <ImageWithFallback
                                src="/images/lab2.png"
                                alt="Laboratory View 2"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                </div>
            )
        }
    ];

    return (
        <div className="bg-white text-slate-900 min-h-screen pt-32 pb-24 font-bt-regular">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* RD Hero */}
                <motion.div {...fadeIn} className="max-w-4xl mx-auto text-center mb-16">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 border border-red-100 text-[#FF1A24] text-[10px] font-bt-bold uppercase tracking-[0.2em] mb-6">
                        <Microscope className="w-3 h-3" /> Core Endeavour
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bt-headline mb-8 leading-tight tracking-tight uppercase bg-gradient-to-r from-[#FF1A24] to-[#0066FF] bg-clip-text text-transparent px-2 py-2 inline-block">
                        Research & Development
                    </h1>
                </motion.div>

                {/* Main Interactive Section */}
                <div className="flex flex-col lg:flex-row gap-12 bg-white rounded-[3rem] border border-slate-100 shadow-2xl p-4 md:p-8 min-h-[600px]">

                    {/* Sidebar Navigation */}
                    <div className="lg:w-1/3 lg:border-r border-slate-100 pr-0 lg:pr-8 py-4">
                        <div className="flex flex-col gap-1 sticky top-36">
                            {sections.map((section) => (
                                <button
                                    key={section.id}
                                    onClick={() => setActiveTab(section.id)}
                                    className={`flex items-center justify-between group px-4 py-3 rounded-xl transition-all duration-200 text-left mb-1 ${activeTab === section.id
                                        ? "bg-red-50 text-[#FF1A24] border-l-4 border-[#FF1A24]"
                                        : "bg-transparent text-slate-400 hover:text-slate-600 border-l-4 border-transparent"
                                        }`}
                                >
                                    <span className={`text-xs font-bold uppercase tracking-widest ${activeTab === section.id ? "text-[#FF1A24]" : "text-slate-500"
                                        }`}>
                                        {section.id}
                                    </span>
                                    <ChevronRight className={`w-4 h-4 transition-transform ${activeTab === section.id ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0 group-hover:opacity-40"}`} />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Dynamic Content Area */}
                    <div className="lg:w-3/4 py-4 lg:pl-10">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.3 }}
                                className="h-full"
                            >
                                {/* Header for content */}
                                <div className="mb-8">
                                    <h2 className="text-2xl font-bt-headline text-slate-900 uppercase tracking-tight">
                                        {activeTab}
                                    </h2>
                                    <div className="h-0.5 w-12 bg-[#FF1A24] mt-2 rounded-full" />
                                </div>

                                {/* Actual Tab Content */}
                                <div className="text-slate-600">
                                    {sections.find(s => s.id === activeTab)?.content}
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>

            </div>
        </div>
    );
}

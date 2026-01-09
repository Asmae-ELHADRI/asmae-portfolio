import { motion as Motion } from "framer-motion";
import { Code2, Cpu, Globe, Layout, Smartphone } from "lucide-react";

export default function About() {
    const highlights = [
        {
            icon: Layout,
            title: "Frontend Development",
            description: "React, Tailwind CSS, JavaScript"
        },
        {
            icon: Cpu,
            title: "Backend Development",
            description: "Laravel, PHP, RESTful APIs"
        },
        {
            icon: Globe,
            title: "Deployment",
            description: "Git, Vite, Modern Web Tools"
        },
        {
            icon: Smartphone,
            title: "Responsive Design",
            description: "Mobile-first approach"
        },
    ];

    return (
        <section
            id="about"
            className="min-h-screen flex items-center justify-center px-6 py-32 bg-white border-t border-gray-50"
        >
            <div className="container max-w-6xl">
                {/* Header */}
                <Motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-24"
                >
                    <p className="text-[10px] tracking-[0.4em] uppercase text-gray-400 font-bold mb-4">
                        Qui suis-je ?
                    </p>
                    <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
                        Présentation <span className="text-[#ffb3b3]">claire et humaine</span>
                    </h2>
                    <div className="w-12 h-1 bg-[#ffb3b3] mx-auto rounded-full"></div>
                </Motion.div>

                {/* Content Grid */}
                <div className="grid md:grid-cols-2 gap-20 items-center mb-24">
                    {/* Visual Element */}
                    <Motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="flex justify-center"
                    >
                        <div className="relative group">
                            <div className="w-80 h-80 rounded-3xl bg-black rotate-3 group-hover:rotate-6 transition-transform duration-500 absolute inset-0 -z-10 opacity-5"></div>
                            <div className="w-80 h-80 rounded-3xl bg-white border border-gray-100 flex items-center justify-center overflow-hidden shadow-2xl shadow-[#ffb3b3]/20">
                                <Code2 size={120} className="text-[#ffb3b3]" strokeWidth={1} />
                            </div>
                            <div className="absolute -bottom-6 -right-6 px-10 py-5 bg-black text-white text-[10px] tracking-[0.3em] font-bold uppercase rounded-2xl shadow-xl">
                                Full-Stack Developer
                            </div>
                        </div>
                    </Motion.div>

                    {/* Bio */}
                    <Motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="space-y-8"
                    >
                        <h3 className="text-3xl font-bold text-black leading-tight">
                            Transformer des concepts en <br /> réalités numériques.
                        </h3>
                        <div className="space-y-6 text-gray-500 text-lg leading-relaxed font-light">
                            <p>
                                Je suis une développeuse web junior passionnée par la création d'interfaces conviviales et performantes. Mon expertise se concentre sur l'écosystème <strong className="text-black font-semibold">Laravel</strong> et <strong className="text-black font-semibold">React</strong>.
                            </p>
                            <p>
                                Curieuse et rigoureuse, j'accorde une importance capitale à la qualité du code et à l'expérience utilisateur finale. Chaque ligne de code est une opportunité d'améliorer la fluidité d'un service.
                            </p>
                            <p>
                                Basée au Maroc, je travaille sur des projets variés allant du back-office complexe aux sites vitrines élégants.
                            </p>
                        </div>
                    </Motion.div>
                </div>

                {/* Highlights Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                    {highlights.map((item, index) => {
                        const Icon = item.icon;
                        return (
                            <Motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="group p-8 bg-white border border-gray-100 rounded-3xl hover:shadow-2xl hover:shadow-[#ffb3b3]/10 transition-all duration-300"
                            >
                                <div className="w-12 h-12 rounded-2xl bg-[#ffb3b3]/10 flex items-center justify-center text-[#ffb3b3] mb-6 group-hover:scale-110 transition-transform">
                                    <Icon size={24} />
                                </div>
                                <h4 className="text-lg font-bold text-black mb-3">{item.title}</h4>
                                <p className="text-gray-500 text-sm font-light leading-relaxed">{item.description}</p>
                            </Motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
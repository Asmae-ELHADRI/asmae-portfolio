import { motion as Motion } from "framer-motion";
import { skills } from "../data/skills";

export default function Skills() {
    const categories = [
        { name: "Frontend", data: skills.frontend, color: "#ffb3b3" },
        { name: "Backend", data: skills.backend, color: "#000000" },
        { name: "Outils & Workflow", data: skills.tools, color: "#ffb3b3" },
    ];

    return (
        <section
            id="skills"
            className="min-h-screen flex items-center justify-center px-6 py-32 bg-gray-50/50"
        >
            <div className="container max-w-5xl">
                {/* Header */}
                <Motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-24"
                >
                    <p className="text-[10px] tracking-[0.4em] uppercase text-gray-400 font-bold mb-4">
                        Expertise
                    </p>
                    <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
                        Compétences <span className="text-[#ffb3b3]">Techniques</span>
                    </h2>
                    <div className="w-12 h-1 bg-[#ffb3b3] mx-auto rounded-full mb-8"></div>
                    <p className="text-gray-500 max-w-2xl mx-auto text-lg font-light">
                        Maître des outils modernes pour des solutions robustes.
                    </p>
                </Motion.div>

                {/* Skills Grid */}
                <div className="grid md:grid-cols-2 gap-12">
                    {categories.map((category, catIndex) => (
                        <Motion.div
                            key={category.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: catIndex * 0.1 }}
                        >
                            <div className="bg-white border border-gray-100 rounded-3xl p-10 shadow-sm hover:shadow-xl hover:shadow-[#ffb3b3]/5 transition-all duration-300">
                                <h3 className="text-sm font-bold text-black mb-8 uppercase tracking-widest flex items-center gap-3">
                                    <span className="w-4 h-4 rounded-full" style={{ backgroundColor: category.color }}></span>
                                    {category.name}
                                </h3>

                                <div className="space-y-8">
                                    {category.data.map((skill, index) => (
                                        <div key={index}>
                                            <div className="flex items-center justify-between mb-3">
                                                <span className="text-xs font-bold text-black uppercase tracking-wider">
                                                    {skill.name}
                                                </span>
                                                <span className="text-[10px] text-gray-400 font-bold">
                                                    {skill.level}%
                                                </span>
                                            </div>
                                            <div className="h-1 bg-gray-100 rounded-full overflow-hidden">
                                                <Motion.div
                                                    initial={{ width: 0 }}
                                                    whileInView={{ width: `${skill.level}%` }}
                                                    viewport={{ once: true }}
                                                    transition={{ duration: 1.5, delay: 0.2, ease: "easeOut" }}
                                                    className="h-full rounded-full"
                                                    style={{ backgroundColor: category.color }}
                                                ></Motion.div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </Motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

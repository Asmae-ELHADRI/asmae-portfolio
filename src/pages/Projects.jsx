import { motion as Motion } from "framer-motion";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/projects";

export default function Projects() {
    return (
        <section
            id="projects"
            className="min-h-screen flex items-center justify-center px-6 py-32 bg-white"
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
                        Réalisations
                    </p>
                    <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
                        Mes <span className="text-[#ffb3b3]">Projets</span>
                    </h2>
                    <div className="w-12 h-1 bg-[#ffb3b3] mx-auto rounded-full mb-8"></div>
                    <p className="text-gray-500 max-w-2xl mx-auto text-lg font-light">
                        Une sélection de mes travaux récents, alliant technicité et design.
                    </p>
                </Motion.div>

                {/* Projects Grid */}
                <div className="grid md:grid-cols-2 gap-12">
                    {projects.map((project, index) => (
                        <ProjectCard key={project.id} project={project} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
}

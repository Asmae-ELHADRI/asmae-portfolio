import { motion as Motion } from "framer-motion";
import { Github, ExternalLink, Code } from "lucide-react";

export default function ProjectCard({ project, index }) {
    return (
        <Motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group"
        >
            <div className="bg-white border border-gray-100 rounded-3xl overflow-hidden hover:shadow-2xl hover:shadow-[#ffb3b3]/10 hover:-translate-y-2 transition-all duration-500">
                {/* Project Image Placeholder / Visual */}
                <div className="relative aspect-video bg-gray-50 flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-white to-gray-50 group-hover:scale-110 transition-transform duration-700"></div>
                    <Code className="w-16 h-16 text-[#ffb3b3] opacity-20 relative z-10" strokeWidth={1} />

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center gap-6 z-20">
                        {project.github && (
                            <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/10 hover:bg-[#ffb3b3] hover:text-black transition-all duration-300"
                                aria-label="View on GitHub"
                            >
                                <Github className="w-6 h-6 text-white group-hover:text-black" />
                            </a>
                        )}
                        {project.demo && project.demo !== "#" && (
                            <a
                                href={project.demo}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/10 hover:bg-[#ffb3b3] hover:text-black transition-all duration-300"
                                aria-label="View live demo"
                            >
                                <ExternalLink className="w-6 h-6 text-white group-hover:text-black" />
                            </a>
                        )}
                    </div>
                </div>

                {/* Card Content */}
                <div className="p-8">
                    <div className="flex flex-wrap gap-2 mb-4">
                        {project.technologies.slice(0, 3).map((tech, i) => (
                            <span
                                key={i}
                                className="px-3 py-1 text-[9px] font-bold uppercase tracking-widest text-gray-400 bg-gray-50 rounded-full"
                            >
                                {tech}
                            </span>
                        ))}
                    </div>
                    <h3 className="text-2xl font-bold text-black mb-3 group-hover:text-[#ffb3b3] transition-colors">
                        {project.title}
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed line-clamp-2 font-light">
                        {project.description}
                    </p>
                </div>
            </div>
        </Motion.div>
    );
}

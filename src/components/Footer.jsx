import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-white py-24 border-t border-gray-50">
            <div className="container max-w-6xl px-6">
                <div className="flex flex-col items-center gap-12">
                    {/* Brand */}
                    <a href="#home" className="text-2xl font-bold tracking-[0.2em] uppercase text-black">
                        ASMAE<span className="text-[#ffb3b3]">.</span>
                    </a>

                    {/* Navigation */}
                    <ul className="flex flex-wrap justify-center gap-x-10 gap-y-4">
                        {["Accueil", "À propos", "Projets", "Compétences", "Contact"].map((item, i) => (
                            <li key={i}>
                                <a
                                    href={`#${item.toLowerCase().replace(/\s+/g, '-').replace(/à/g, 'a')}`}
                                    className="text-[11px] font-bold uppercase tracking-[0.2em] text-gray-400 hover:text-black transition-colors"
                                >
                                    {item}
                                </a>
                            </li>
                        ))}
                    </ul>

                    {/* Socials */}
                    <div className="flex gap-6">
                        <a
                            href="#"
                            className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-black hover:bg-[#ffb3b3] hover:text-black transition-all duration-300"
                            aria-label="GitHub"
                        >
                            <Github size={20} />
                        </a>
                        <a
                            href="#"
                            className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-black hover:bg-[#ffb3b3] hover:text-black transition-all duration-300"
                            aria-label="LinkedIn"
                        >
                            <Linkedin size={20} />
                        </a>
                        <a
                            href="mailto:asmae@example.com"
                            className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-black hover:bg-[#ffb3b3] hover:text-black transition-all duration-300"
                            aria-label="Email"
                        >
                            <Mail size={20} />
                        </a>
                    </div>

                    <div className="w-full h-px bg-gray-50"></div>

                    {/* Copyright */}
                    <div className="flex flex-col md:flex-row justify-between items-center w-full gap-6">
                        <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                            © {new Date().getFullYear()} Asmae El Hadri. Crafted with Passion.
                        </p>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
                            Fait avec <span className="text-[#ffb3b3]">♥</span> à partir de Laravel & React
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}

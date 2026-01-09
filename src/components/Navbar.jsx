import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Accueil", id: "home" },
    { label: "À propos", id: "about" },
    { label: "Projets", id: "projects" },
    { label: "Compétences", id: "skills" },
    { label: "Contact", id: "contact" },
  ];

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500
      ${scrolled
          ? "bg-white/80 backdrop-blur-md border-b border-black/5 py-4"
          : "bg-transparent py-6"
        }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Brand */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollTo("home");
          }}
          className="text-lg font-bold tracking-[0.2em] uppercase text-black shrink-0"
        >
          ASMAE<span className="text-[#ffb3b3]">.</span>
        </a>

        {/* Navigation Links */}
        <ul className="flex flex-wrap justify-end gap-x-6 gap-y-2 md:gap-10">
          {links.map((l) => (
            <li key={l.id} className="relative group">
              <button
                onClick={() => scrollTo(l.id)}
                className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.15em] md:tracking-[0.2em] text-gray-400 hover:text-black transition-colors duration-300 whitespace-nowrap"
              >
                {l.label}
              </button>
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#ffb3b3] transition-all duration-300 group-hover:w-full"></span>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

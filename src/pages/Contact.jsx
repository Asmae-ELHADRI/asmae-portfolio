import { useState } from "react";
import { motion as Motion } from "framer-motion";
import { Mail, Send, CheckCircle, MessageSquare } from "lucide-react";

export default function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate form submission
        setTimeout(() => {
            setIsSubmitting(false);
            setIsSubmitted(true);
            setFormData({ name: "", email: "", message: "" });

            setTimeout(() => setIsSubmitted(false), 5000);
        }, 1500);
    };

    return (
        <section
            id="contact"
            className="min-h-screen flex items-center justify-center px-6 py-32 bg-white border-t border-gray-50"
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
                        Contact
                    </p>
                    <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
                        Travaillons <span className="text-[#ffb3b3]">Ensemble</span>
                    </h2>
                    <div className="w-12 h-1 bg-[#ffb3b3] mx-auto rounded-full mb-8"></div>
                </Motion.div>

                <div className="grid md:grid-cols-2 gap-20">
                    {/* Contact Info */}
                    <Motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="space-y-12"
                    >
                        <div>
                            <h3 className="text-2xl font-bold text-black mb-6">
                                Discutons de votre projet.
                            </h3>
                            <p className="text-gray-500 leading-relaxed text-lg font-light mb-10">
                                Je suis à l'écoute de nouvelles opportunités et prête à relever de nouveaux défis techniques.
                            </p>
                        </div>

                        <div className="space-y-6">
                            <div className="group flex items-center gap-6 p-6 bg-gray-50 rounded-3xl border border-transparent hover:bg-white hover:border-[#ffb3b3]/20 hover:shadow-xl transition-all duration-300">
                                <div className="w-14 h-14 rounded-2xl bg-[#ffb3b3]/10 flex items-center justify-center text-[#ffb3b3]">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Email</p>
                                    <a
                                        href="mailto:asmae@example.com"
                                        className="text-black font-bold hover:text-[#ffb3b3] transition-colors"
                                    >
                                        asmae@example.com
                                    </a>
                                </div>
                            </div>

                            <div className="group flex items-center gap-6 p-6 bg-gray-50 rounded-3xl border border-transparent hover:bg-white hover:border-[#ffb3b3]/20 hover:shadow-xl transition-all duration-300">
                                <div className="w-14 h-14 rounded-2xl bg-[#ffb3b3]/10 flex items-center justify-center text-[#ffb3b3]">
                                    <MessageSquare size={24} />
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Réseaux</p>
                                    <div className="flex gap-4">
                                        <a href="#" className="text-black font-bold hover:text-[#ffb3b3] transition-colors font-medium tracking-wide">LinkedIn</a>
                                        <a href="#" className="text-black font-bold hover:text-[#ffb3b3] transition-colors font-medium tracking-wide">GitHub</a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Motion.div>

                    {/* Contact Form */}
                    <Motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="bg-white p-10 rounded-[3rem] border border-gray-100 shadow-2xl shadow-gray-200/50"
                    >
                        <form onSubmit={handleSubmit} className="space-y-8">
                            <div className="space-y-4">
                                <label htmlFor="name" className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 px-1">
                                    Nom Complet
                                </label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-6 py-4 bg-gray-50 border border-transparent rounded-2xl text-black font-medium placeholder-gray-300 focus:outline-none focus:bg-white focus:border-[#ffb3b3]/30 transition-all"
                                    placeholder="John Doe"
                                />
                            </div>

                            <div className="space-y-4">
                                <label htmlFor="email" className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 px-1">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-6 py-4 bg-gray-50 border border-transparent rounded-2xl text-black font-medium placeholder-gray-300 focus:outline-none focus:bg-white focus:border-[#ffb3b3]/30 transition-all"
                                    placeholder="john@example.com"
                                />
                            </div>

                            <div className="space-y-4">
                                <label htmlFor="message" className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 px-1">
                                    Votre Message
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows="4"
                                    className="w-full px-6 py-4 bg-gray-50 border border-transparent rounded-2xl text-black font-medium placeholder-gray-300 focus:outline-none focus:bg-white focus:border-[#ffb3b3]/30 transition-all resize-none"
                                    placeholder="Parlez-moi de votre projet..."
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting || isSubmitted}
                                className="w-full py-5 bg-black text-white text-[10px] tracking-[0.3em] font-bold uppercase rounded-2xl hover:bg-gray-900 transition-all duration-300 disabled:opacity-50 flex items-center justify-center gap-3 shadow-xl shadow-black/10"
                            >
                                {isSubmitting ? (
                                    <>
                                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                        Chargement...
                                    </>
                                ) : isSubmitted ? (
                                    <>
                                        <CheckCircle size={18} />
                                        Envoyé !
                                    </>
                                ) : (
                                    <>
                                        <Send size={16} />
                                        Envoyer le message
                                    </>
                                )}
                            </button>
                        </form>
                    </Motion.div>
                </div>
            </div>
        </section>
    );
}

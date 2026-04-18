"use client";

import { motion } from "framer-motion";

const experiences = [
    {
        company: "Saxon AI",
        role: "Associate Consultant – Development Engineer Level II",
        period: "Apr 2025 – Present",
        description: "Designed and developed an enterprise-grade AI platform (AIAssist) integrating Enterprise Search, AI Assistants, and Agent Studio using Semantic Kernel, LLMs, and Model Context Protocol (MCP).",
    },
    {
        company: "Saxon AI",
        role: "Associate Consultant – Development Engineer",
        period: "Apr 2024 – Apr 2025",
        description: "Developed a real-time computer vision safety monitoring system using Azure Custom Vision with 90%+ accuracy. Built a React-based monitoring dashboard for incident tracking.",
    },
    {
        company: "Saxon AI",
        role: "Junior Engineer",
        period: "Apr 2023 – Apr 2024",
        description: "Developed an enterprise Generative AI chatbot using RAG with Azure OpenAI. Designed document ingestion pipelines for 5K+ documents and implemented vector search.",
    },
];

export default function Experience() {
    return (
        <section className="relative z-20 bg-[#0a0a0a] py-32 px-4 md:px-12 border-t border-white/5">
            <div className="max-w-4xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-5xl md:text-7xl font-bold mb-20 tracking-tighter text-white text-center"
                >
                    Career Timeline
                </motion.h2>

                <div className="relative border-l border-white/20 ml-4 md:ml-0 md:pl-0 space-y-12">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="relative pl-8 md:pl-12"
                        >
                            <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,0.5)]" />

                            <div className="text-sm text-gray-500 font-mono mb-2 uppercase tracking-widest">{exp.period}</div>
                            <h3 className="text-3xl font-bold text-white mb-1">{exp.company}</h3>
                            <h4 className="text-xl text-gray-400 mb-4">{exp.role}</h4>
                            <p className="text-gray-300 leading-relaxed max-w-2xl">
                                {exp.description}
                            </p>
                        </motion.div>
                    ))}
                </div>

                {/* Education & Certifications */}
                <div className="mt-32 grid grid-cols-1 md:grid-cols-2 gap-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h3 className="text-2xl font-bold text-white mb-8 border-b border-white/10 pb-4">Certifications</h3>
                        <ul className="space-y-6">
                            <li className="group">
                                <div className="text-white font-bold text-lg group-hover:text-purple-400 transition-colors">Microsoft Certified</div>
                                <div className="text-gray-400">Azure AI Engineer Associate</div>
                            </li>
                            <li className="group">
                                <div className="text-white font-bold text-lg group-hover:text-purple-400 transition-colors">PG Diploma</div>
                                <div className="text-gray-400">Advanced Computing (PG-DAC), 2025</div>
                            </li>
                        </ul>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <h3 className="text-2xl font-bold text-white mb-8 border-b border-white/10 pb-4">Education</h3>
                        <ul className="space-y-6">
                            <li className="group">
                                <div className="text-white font-bold text-lg group-hover:text-purple-400 transition-colors">B.Tech in CSE</div>
                                <div className="text-gray-400">RCET, Bhilai | Graduated 2019</div>
                            </li>
                        </ul>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

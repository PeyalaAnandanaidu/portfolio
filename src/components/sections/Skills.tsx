"use client";

import { Container } from "@/components/ui/Container";
import { motion } from "framer-motion";

const skillsData = [
    { category: "Programming", items: ["Java", "Python", "JavaScript"] },
    { category: "Frontend", items: ["HTML/CSS", "Bootstrap", "React.js", "Tailwind CSS"] },
    { category: "Backend", items: ["Node.js", "Express.js", "REST APIs", "JWT Auth"] },
    { category: "Databases", items: ["MongoDB", "MySQL"] },
    { category: "Tools & Platforms", items: ["Git", "GitHub", "Postman", "VS Code"] },
    { category: "Core Concepts", items: ["DSA", "OOP", "API Design"] },
];

export const Skills = () => {
    return (
        <section id="skills" className="py-20">
            <Container>
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="mb-12 text-center"
                >
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-gradient">Technical Skills</h2>
                    <p className="mt-4 text-muted-foreground">My technical toolbelt.</p>
                </motion.div>

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {skillsData.map((group, index) => (
                        <motion.div
                            key={group.category}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
                            className="bg-card/50 backdrop-blur-sm rounded-xl p-6 border border-border hover:border-primary/30 transition-colors"
                        >
                            <h3 className="text-lg font-semibold mb-4 text-primary">{group.category}</h3>
                            <div className="flex flex-wrap gap-2">
                                {group.items.map((skill) => (
                                    <span
                                        key={skill}
                                        className="px-3 py-1 rounded-md bg-secondary/50 text-xs font-medium text-secondary-foreground"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </Container>
        </section>
    );
};

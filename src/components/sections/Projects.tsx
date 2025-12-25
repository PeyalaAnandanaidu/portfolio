"use client";

import { Card, CardContent } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { motion } from "framer-motion";
import { ExternalLink, Github, Leaf, Recycle } from "lucide-react";

const projects = [
    {
        title: "Market Place for Agriculture Products",
        description: "Full-stack e-commerce platform connecting farmers directly with buyers. Features product listings, search filters, and secure order management.",
        tags: ["Node.js", "Express.js", "React", "MongoDB", "JWT"],
        icon: Leaf,
        links: { demo: "https://marketplace-for-agri-products-frontend.onrender.com", github: "https://github.com/PeyalaAnandanaidu/Marketplace-for-agri-products.git" },
    },
    {
        title: "GreenCollect – Smart Waste Collection",
        description: "Web platform for waste collection with role-based dashboards, secure API authentication, and a coin-based reward system.",
        tags: ["REST APIs", "Role-Based Access", "Real-time Notifications", "Rewards"],
        icon: Recycle,
        links: { demo: "https://janatha-garage.onrender.com", github: "https://github.com/PeyalaAnandanaidu/GreenCollect.git" },
    }
];

export const Projects = () => {
    return (
        <section id="projects" className="py-20">
            <Container>
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="mb-12 text-center"
                >
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-gradient">Featured Projects</h2>
                    <p className="mt-4 text-muted-foreground">Real-world solutions built from scratch.</p>
                </motion.div>

                <div className="grid gap-8 md:grid-cols-2 max-w-5xl mx-auto">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: index * 0.2, ease: "easeOut" }}
                        >
                            <Card className="h-full overflow-hidden flex flex-col group bg-card/50 backdrop-blur-sm border-white/5 hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/5">
                                <div className="relative aspect-video w-full overflow-hidden bg-gradient-to-br from-blue-500/10 to-purple-500/10 flex items-center justify-center">
                                    <project.icon className="h-16 w-16 text-primary/40 group-hover:scale-110 transition-transform duration-500" />
                                </div>
                                <CardContent className="flex flex-col flex-grow p-6">
                                    <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">{project.title}</h3>
                                    <p className="mt-2 text-sm text-muted-foreground flex-grow leading-relaxed">{project.description}</p>
                                    <div className="mt-6 flex flex-wrap gap-2">
                                        {project.tags.map((tag) => (
                                            <span key={tag} className="inline-flex items-center rounded-md bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                    <div className="mt-8 flex gap-4 pt-4 border-t border-border/50">
                                        <a href={project.links.github} className="flex items-center text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                                            <Github className="mr-2 h-4 w-4" /> Source
                                        </a>
                                        <a href={project.links.demo} className="flex items-center text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                                            <ExternalLink className="mr-2 h-4 w-4" /> Live Demo
                                        </a>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </Container>
        </section>
    );
};

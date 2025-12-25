"use client";

import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";

export const Contact = () => {
    return (
        <section id="contact" className="py-20 bg-muted/30">
            <Container>
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="mb-12 text-center"
                >
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-gradient">Get in Touch</h2>
                    <p className="mt-4 text-muted-foreground">Feel free to reach out for opportunities.</p>
                </motion.div>

                <div className="max-w-2xl mx-auto">
                    <Card className="bg-card/50 backdrop-blur-sm shadow-xl hover:shadow-2xl transition-all duration-300">
                        <CardContent className="flex flex-col items-center justify-center py-12 gap-8">
                            <div className="flex flex-col items-center text-center gap-2">
                                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-2">
                                    <Mail className="h-6 w-6" />
                                </div>
                                <h3 className="text-xl font-semibold">Email</h3>
                                <a href="mailto:anandanaidupeyala@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">
                                    anandanaidupeyala@gmail.com
                                </a>
                            </div>

                            <div className="flex gap-4">
                                <Button variant="outline" className="gap-2" onClick={() => window.open('https://www.linkedin.com/in/peyala-ananda-naidu', '_blank')}>
                                    <Linkedin className="h-4 w-4" /> LinkedIn
                                </Button>
                                <Button variant="outline" className="gap-2" onClick={() => window.open('https://github.com/PeyalaAnandanaidu', '_blank')}>
                                    <Github className="h-4 w-4" /> GitHub
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </Container>
        </section>
    );
};

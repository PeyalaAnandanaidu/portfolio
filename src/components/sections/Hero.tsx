
"use client";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { motion } from "framer-motion";
import { ArrowRight, Download, Github, Linkedin } from "lucide-react";
import Image from "next/image";

export const Hero = () => {
    return (
        <section className="relative flex min-h-screen items-center pt-28 pb-20 overflow-hidden">
            {/* Background Glow */}
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-500/20 via-background to-background opacity-40"></div>
            <div className="absolute bottom-0 left-0 -z-10 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-purple-500/20 via-background to-background opacity-40"></div>

            <Container className="flex flex-col-reverse lg:flex-row items-center gap-12 lg:gap-20">
                <div className="flex-1 text-center lg:text-left">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <span className="mb-6 inline-block rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary backdrop-blur-sm">
                            Available for Full-time Roles
                        </span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-5xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl mb-6"
                    >
                        Hi, I'm <br />
                        <span className="text-gradient block mt-2">Peyala Ananda.</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-lg text-muted-foreground sm:text-xl max-w-2xl mx-auto lg:mx-0 mb-8 leading-relaxed"
                    >
                        A passionate <strong>Full Stack Developer</strong> building scalable, secure, and user-focused web applications with the MERN stack.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="flex flex-wrap justify-center lg:justify-start gap-4"
                    >
                        <Button
                            size="lg"
                            className="rounded-full shadow-lg shadow-primary/25"
                            onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
                        >
                            View Projects
                        </Button>
                        <Button
                            variant="outline"
                            size="lg"
                            className="rounded-full gap-2 hover:bg-primary/5"
                            onClick={() => window.open('/resume.pdf', '_blank')}
                        >
                            <Download className="h-4 w-4" /> Resume
                        </Button>
                        <div className="flex gap-2 ml-2 items-center">
                            <Button variant="ghost" size="icon" className="rounded-full" onClick={() => window.open('https://www.linkedin.com/in/peyala-ananda-naidu', '_blank')}>
                                <Linkedin className="h-5 w-5" />
                            </Button>
                            <Button variant="ghost" size="icon" className="rounded-full" onClick={() => window.open('https://github.com/PeyalaAnandanaidu', '_blank')}>
                                <Github className="h-5 w-5" />
                            </Button>
                        </div>
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="relative flex-shrink-0"
                >
                    <div className="relative h-64 w-64 sm:h-80 sm:w-80 lg:h-[400px] lg:w-[400px]">
                        {/* Decorative rings */}
                        <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-tr from-blue-500 to-purple-500 blur-2xl opacity-30 animate-pulse"></div>
                        <div className="absolute -inset-4 rounded-[2.5rem] border border-white/10 bg-white/5 backdrop-blur-sm -z-10 rotate-6"></div>

                        <div className="relative h-full w-full overflow-hidden rounded-[2rem] border-2 border-white/10 bg-muted shadow-2xl">
                            <Image
                                src="/profile.jpeg"
                                alt="Peyala Ananda Naidu"
                                fill
                                className="object-cover"
                                priority
                            />
                        </div>
                    </div>
                </motion.div>
            </Container>
        </section>
    );
};


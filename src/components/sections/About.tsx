"use client";

import { Card, CardContent } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

export const About = () => {
    return (
        <section id="about" className="py-20 bg-muted/30">
            <Container>
                <div className="flex flex-col md:flex-row gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.7, ease: "easeOut" }}
                        className="flex-1"
                    >
                        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-gradient mb-6">About Me</h2>
                        <p className="text-lg text-muted-foreground leading-relaxed">
                            I am a Full Stack Developer and Computer Science undergraduate with strong hands-on experience in designing, developing, and deploying scalable web applications using the MERN stack. I am proficient in RESTful APIs, authentication, database modeling, and responsive UI design. I am actively seeking opportunities in fast-paced, product-driven environments to solve complex problems.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
                        className="flex-1 w-full"
                    >
                        <Card className="bg-card/50 backdrop-blur-sm border-primary/10 shadow-xl">
                            <CardContent className="p-6">
                                <div className="flex items-start gap-4">
                                    <div className="p-3 rounded-full bg-primary/10 text-primary mt-1">
                                        <GraduationCap className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-semibold">Education</h3>
                                        <p className="font-medium mt-1">B.Tech – Computer Science & Engineering</p>
                                        <p className="text-muted-foreground text-sm">RGUKT RK Valley</p>
                                        <div className="flex items-center gap-2 mt-2">
                                            <span className="text-sm font-medium bg-secondary px-2 py-0.5 rounded text-secondary-foreground">CGPA: 8.6</span>
                                        </div>
                                        <p className="text-sm text-muted-foreground mt-4">
                                            Focus on problem-solving, full-stack development, and real-world deployments.
                                        </p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>
            </Container>
        </section>
    );
};

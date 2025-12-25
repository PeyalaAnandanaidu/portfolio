"use client";

import { Card, CardContent } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

export const Experience = () => {
    return (
        <section id="experience" className="py-20 bg-muted/30">
            <Container>
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="mb-12 text-center"
                >
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-gradient">Experience</h2>
                    <p className="mt-4 text-muted-foreground">My professional journey.</p>
                </motion.div>

                <div className="max-w-3xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
                    >
                        <Card className="hover:border-primary/50 transition-colors shadow-lg">
                            <CardContent className="p-6 md:p-8">
                                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                                    <div className="flex items-center gap-4">
                                        <div className="p-3 rounded-xl bg-blue-500/10 text-blue-500">
                                            <Briefcase className="h-6 w-6" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold">Software Development Engineer Intern</h3>
                                            <p className="text-lg text-primary font-medium">NeuroStack</p>
                                        </div>
                                    </div>
                                </div>

                                <ul className="space-y-3 list-disc list-outside ml-5 text-muted-foreground">
                                    <li>Built and improved production-grade frontend features.</li>
                                    <li>Focused on UI/UX improvements and performance optimization.</li>
                                    <li>Contributed to an application published on the Google Play Store.</li>
                                    <li>Collaborated with backend and design teams to deliver real-world requirements.</li>
                                </ul>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>
            </Container>
        </section>
    );
};

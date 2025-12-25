"use client";

import { Card, CardContent } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { motion } from "framer-motion";
import { Trophy } from "lucide-react";

const achievements = [
    {
        title: "Top 10 Teams",
        event: "Everest Engineering Company Hackathon",
        description: " Recognized for innovative problem-solving and rapid prototyping."
    },
    {
        title: "Top 14 Teams",
        event: "Siemens & NASSCOM Foundation Tech for Society Hackathon",
        description: "Developed solutions focusing on social impact and technology."
    },
    {
        title: "Multiple Live Projects",
        event: "Freelance & Internships",
        description: "Successfully delivered multiple end-to-end full-stack live projects."
    }
];

export const Achievements = () => {
    return (
        <section id="achievements" className="py-20">
            <Container>
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                    className="mb-12 text-center"
                >
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-gradient">Achievements</h2>
                    <p className="mt-4 text-muted-foreground">Recognition and milestones.</p>
                </motion.div>

                <div className="grid gap-6 md:grid-cols-3">
                    {achievements.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: index * 0.2, ease: "easeOut" }}
                        >
                            <Card className="h-full bg-card/50 backdrop-blur-sm hover:border-primary/50 transition-all hover:shadow-lg hover:-translate-y-1">
                                <CardContent className="p-6">
                                    <div className="flex items-center gap-3 mb-4">
                                        <Trophy className="h-5 w-5 text-yellow-500" />
                                        <h3 className="font-semibold text-lg">{item.title}</h3>
                                    </div>
                                    <p className="text-primary font-medium mb-2">{item.event}</p>
                                    <p className="text-sm text-muted-foreground">{item.description}</p>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </Container>
        </section>
    );
};

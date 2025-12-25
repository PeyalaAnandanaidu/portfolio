"use client";

import { Container } from "@/components/ui/Container";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import Link from "next/link";

const navItems = [
    { label: "Work", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
];

export const Header = () => {
    return (
        <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5">
            <Container className="flex h-16 items-center justify-between">
                <Link href="/" className="text-xl font-bold tracking-tight text-gradient">
                    Portfolio
                </Link>

                <nav className="hidden md:flex items-center gap-8">
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
                        >
                            {item.label}
                        </Link>
                    ))}
                    <ThemeToggle />
                </nav>
            </Container>
        </header>
    );
};

import { Container } from "@/components/ui/Container";

export const Footer = () => {
    return (
        <footer className="border-t border-white/10 py-8 mt-auto">
            <Container className="flex flex-col md:flex-row items-center justify-between gap-4">
                <p className="text-sm text-muted-foreground">
                    © {new Date().getFullYear()} Portfolio. All rights reserved.
                </p>
                <div className="flex items-center gap-6">
                    <a href="https://github.com/PeyalaAnandanaidu" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                        Github
                    </a>
                    <a href="https://www.linkedin.com/in/peyala-ananda-naidu" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                        LinkedIn
                    </a>
                    <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                        Twitter
                    </a>
                </div>
            </Container>
        </footer>
    );
};

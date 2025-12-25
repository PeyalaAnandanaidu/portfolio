import { cn } from "@/lib/utils";
import React from "react";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> { }

export const Card = ({ className, children, ...props }: CardProps) => {
    return (
        <div
            className={cn(
                "rounded-xl border border-border bg-card text-card-foreground shadow-sm transition-all hover:shadow-md",
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
};

export const CardContent = ({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) => {
    return (
        <div className={cn("p-6", className)} {...props}>
            {children}
        </div>
    );
};

import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    hoverEffect?: boolean;
}

export default function Card({ className, children, hoverEffect = true, ...props }: CardProps) {
    return (
        <div
            className={cn(
                "glass-panel rounded-[32px] p-8 transition-all duration-500 ring-1 ring-white/10",
                hoverEffect && "hover:bg-white/[0.06] hover:-translate-y-2 hover:shadow-2xl hover:shadow-black/60",
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
}

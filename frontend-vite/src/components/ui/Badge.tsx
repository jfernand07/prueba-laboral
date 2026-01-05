import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
    variant?: 'primary' | 'secondary' | 'success' | 'outline';
}

export default function Badge({ className, variant = 'primary', ...props }: BadgeProps) {
    const variants = {
        primary: "bg-blue-500/10 text-blue-400 border-blue-500/20",
        secondary: "bg-white/5 text-white/40 border-white/10",
        success: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
        outline: "bg-transparent border border-white/10 text-white/50"
    };

    return (
        <span
            className={cn(
                "px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border backdrop-blur-md inline-flex items-center justify-center",
                variants[variant],
                className
            )}
            {...props}
        />
    );
}

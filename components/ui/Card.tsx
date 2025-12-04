import React from 'react';
import { cn } from '@/lib/utils';
import styles from './ui.module.css';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    glass?: boolean;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
    ({ className, glass, ...props }, ref) => {
        return (
            <div
                className={cn(styles.card, glass && styles.glassCard, className)}
                ref={ref}
                {...props}
            />
        );
    }
);
Card.displayName = "Card";

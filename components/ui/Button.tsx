import React from 'react';
import { cn } from '@/lib/utils';
import styles from './ui.module.css';
import { Loader2 } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary';
    isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'primary', isLoading, children, disabled, ...props }, ref) => {
        return (
            <button
                className={cn(
                    styles.button,
                    variant === 'primary' ? styles.buttonPrimary : styles.buttonSecondary,
                    className
                )}
                disabled={disabled || isLoading}
                ref={ref}
                {...props}
            >
                {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                {children}
            </button>
        );
    }
);
Button.displayName = "Button";

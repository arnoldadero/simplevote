import React from 'react';
import { cn } from '@/lib/utils';
import styles from './ui.module.css';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    helperText?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ className, label, error, helperText, required, ...props }, ref) => {
        return (
            <div className={styles.inputWrapper}>
                {label && (
                    <label className={cn(styles.label, required && styles.required)}>
                        {label}
                    </label>
                )}
                <input
                    className={cn(styles.input, error && styles.errorInput, className)}
                    ref={ref}
                    {...props}
                />
                {helperText && !error && (
                    <span className="text-sm text-gray-500 mt-1">{helperText}</span>
                )}
                {error && <span className={styles.errorText}>{error}</span>}
            </div>
        );
    }
);
Input.displayName = "Input";

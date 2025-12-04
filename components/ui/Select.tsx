import React from 'react';
import { cn } from '@/lib/utils';
import styles from './ui.module.css';

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
    label?: string;
    error?: string;
    options: { value: string; label: string }[];
    placeholder?: string;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
    ({ className, label, error, options, placeholder, required, ...props }, ref) => {
        return (
            <div className={styles.inputWrapper}>
                {label && (
                    <label className={cn(styles.label, required && styles.required)}>
                        {label}
                    </label>
                )}
                <select
                    className={cn(styles.select, error && styles.errorInput, className)}
                    ref={ref}
                    {...props}
                >
                    {placeholder && <option value="">{placeholder}</option>}
                    {options.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                            {opt.label}
                        </option>
                    ))}
                </select>
                {error && <span className={styles.errorText}>{error}</span>}
            </div>
        );
    }
);
Select.displayName = "Select";

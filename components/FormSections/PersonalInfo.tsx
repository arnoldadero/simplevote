import React from 'react';
import { useFormContext } from 'react-hook-form';
import { Input } from '@/components/ui/Input';
import { CommitteeFormData } from '@/lib/schema';

export const PersonalInfo = () => {
    const { register, formState: { errors } } = useFormContext<CommitteeFormData>();

    return (
        <div className="space-y-4 animate-fade-in">
            <h3 className="text-xl font-semibold mb-4 text-gray-800">Personal Information</h3>

            <Input
                label="Full Name"
                {...register('fullName')}
                error={errors.fullName?.message}
                placeholder="Enter your full name"
                required
            />

            <Input
                label="Phone Number"
                {...register('phone')}
                error={errors.phone?.message}
                placeholder="+1234567890"
                helperText="Format: +CountryCode followed by number"
                required
            />

            <Input
                label="Email Address"
                type="email"
                {...register('email')}
                error={errors.email?.message}
                placeholder="your.email@example.com"
                required
            />

            <Input
                label="Unique Member ID (Optional)"
                {...register('memberId')}
                error={errors.memberId?.message}
                placeholder="Enter your unique member ID"
            />
        </div>
    );
};

import React from 'react';
import { useFormContext } from 'react-hook-form';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { CommitteeFormData } from '@/lib/schema';

export const CommitteeRole = () => {
    const { register, watch, formState: { errors } } = useFormContext<CommitteeFormData>();
    const position = watch('position');

    return (
        <div className="space-y-4 animate-fade-in">
            <h3 className="text-xl font-semibold mb-4 text-gray-800">Committee Role</h3>

            <Select
                label="Position"
                {...register('position')}
                error={errors.position?.message}
                placeholder="-- Select Position --"
                options={[
                    { value: 'chairperson', label: 'Chairperson' },
                    { value: 'deputy-chair', label: 'Deputy Chair' },
                    { value: 'secretary', label: 'Secretary' },
                    { value: 'treasurer', label: 'Treasurer' },
                    { value: 'member', label: 'Member' },
                    { value: 'observer', label: 'Observer' },
                    { value: 'other', label: 'Other' },
                ]}
                required
            />

            {position === 'other' && (
                <Input
                    label="Specify Other Position"
                    {...register('otherPosition')}
                    error={errors.otherPosition?.message}
                    placeholder="Please specify your position"
                    className="animate-fade-in"
                />
            )}

            <Input
                label="Years of Service (Optional)"
                type="number"
                {...register('yearsOfService')}
                error={errors.yearsOfService?.message}
                placeholder="Years in education"
                min={0}
            />

            <Input
                label="Department / Area of Responsibility (Optional)"
                {...register('department')}
                error={errors.department?.message}
                placeholder="e.g., Mathematics, Science"
            />
        </div>
    );
};

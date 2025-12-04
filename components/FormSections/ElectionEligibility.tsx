import React from 'react';
import { useFormContext } from 'react-hook-form';
import { Select } from '@/components/ui/Select';
import { CommitteeFormData } from '@/lib/schema';

export const ElectionEligibility = () => {
    const { register, watch, formState: { errors } } = useFormContext<CommitteeFormData>();
    const isCandidate = watch('isCandidate');

    return (
        <div className="space-y-4 animate-fade-in">
            <h3 className="text-xl font-semibold mb-4 text-gray-800">Election Eligibility</h3>

            <div className="space-y-3">
                <label className="flex items-center space-x-3 cursor-pointer p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
                    <input
                        type="checkbox"
                        {...register('isVoter')}
                        className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500 border-gray-300"
                    />
                    <span className="text-gray-700 font-medium">Are you a voting member?</span>
                </label>

                <label className="flex items-center space-x-3 cursor-pointer p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors">
                    <input
                        type="checkbox"
                        {...register('isCandidate')}
                        className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500 border-gray-300"
                    />
                    <span className="text-gray-700 font-medium">Are you a candidate in the upcoming election?</span>
                </label>
            </div>

            {isCandidate && (
                <div className="mt-4 animate-fade-in">
                    <Select
                        label="Position Running For"
                        {...register('candidatePosition')}
                        error={errors.candidatePosition?.message}
                        placeholder="-- Select Position --"
                        options={[
                            { value: 'chairperson', label: 'Chairperson' },
                            { value: 'deputy-chair', label: 'Deputy Chair' },
                            { value: 'secretary', label: 'Secretary' },
                            { value: 'treasurer', label: 'Treasurer' },
                            { value: 'member', label: 'Committee Member' },
                        ]}
                        required
                    />
                </div>
            )}
        </div>
    );
};

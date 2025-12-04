'use client';

import React, { useState } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { committeeFormSchema, CommitteeFormData } from '@/lib/schema';
import { PersonalInfo } from './FormSections/PersonalInfo';
import { CommitteeRole } from './FormSections/CommitteeRole';
import { ElectionEligibility } from './FormSections/ElectionEligibility';
import { Verification } from './FormSections/Verification';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { CheckCircle2, AlertCircle } from 'lucide-react';

interface DbOutput {
    user_id: string;
    name: string;
    phone: string;
    email: string;
    position: string | undefined;
    election_role: string;
    candidate_for: string | null | undefined;
    verification_status: string;
    timestamp_created: string;
    metadata: {
        department: string | undefined;
        years_of_service: number | undefined;
        verification_method: string;
    };
}

const generateUserId = () => `USR-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

export const CommitteeForm = () => {
    const [submittedData, setSubmittedData] = useState<DbOutput | null>(null);

    const methods = useForm<CommitteeFormData>({
        resolver: zodResolver(committeeFormSchema),
        defaultValues: {
            isVoter: false,
            isCandidate: false,
            verificationMethod: undefined,
        },
        mode: 'onBlur',
    });

    const onSubmit = (data: CommitteeFormData) => {
        // Transform data for DB output
        const dbOutput: DbOutput = {
            user_id: data.memberId || generateUserId(),
            name: data.fullName,
            phone: data.phone,
            email: data.email,
            position: data.position === 'other' ? data.otherPosition : data.position,
            election_role: data.isCandidate ? 'candidate' : (data.isVoter ? 'voter' : 'member'),
            candidate_for: data.isCandidate ? data.candidatePosition : null,
            verification_status: data.verificationMethod === 'admin' ? 'pending' : 'verified', // In real app, OTP would verify
            timestamp_created: new Date().toISOString(),
            metadata: {
                department: data.department,
                years_of_service: data.yearsOfService ? parseInt(data.yearsOfService) : undefined,
                verification_method: data.verificationMethod,
            }
        };

        setSubmittedData(dbOutput);
        console.log("DB Output:", dbOutput);

        // Scroll to output
        setTimeout(() => {
            document.getElementById('output-section')?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
    };

    const handleReset = () => {
        methods.reset();
        setSubmittedData(null);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="max-w-3xl mx-auto py-8 px-4">
            <div className="text-center mb-10 animate-fade-in">
                <h1 className="text-4xl font-bold text-gray-900 mb-3 tracking-tight">
                    Committee Registration
                </h1>
                <p className="text-lg text-gray-600 max-w-xl mx-auto">
                    Secure registration for Education Committee members. Please complete all sections below.
                </p>
            </div>

            <FormProvider {...methods}>
                <form onSubmit={methods.handleSubmit(onSubmit)} className="space-y-8">
                    <Card glass className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
                        <PersonalInfo />
                    </Card>

                    <Card glass className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
                        <CommitteeRole />
                    </Card>

                    <Card glass className="animate-fade-in" style={{ animationDelay: '0.3s' }}>
                        <ElectionEligibility />
                    </Card>

                    <Card glass className="animate-fade-in" style={{ animationDelay: '0.4s' }}>
                        <Verification />
                    </Card>

                    <div className="flex gap-4 justify-end pt-4 animate-fade-in" style={{ animationDelay: '0.5s' }}>
                        <Button type="button" variant="secondary" onClick={handleReset}>
                            Reset Form
                        </Button>
                        <Button type="submit" isLoading={methods.formState.isSubmitting}>
                            Submit Registration
                        </Button>
                    </div>

                    {Object.keys(methods.formState.errors).length > 0 && (
                        <div className="p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-red-700 animate-fade-in">
                            <AlertCircle className="w-5 h-5" />
                            <p>Please correct the errors above before submitting.</p>
                        </div>
                    )}
                </form>
            </FormProvider>

            {submittedData && (
                <div id="output-section" className="mt-12 animate-fade-in">
                    <Card className="bg-slate-900 text-slate-50 border-slate-800">
                        <div className="flex items-center gap-2 mb-4 text-green-400">
                            <CheckCircle2 className="w-6 h-6" />
                            <h2 className="text-xl font-semibold">Registration Successful</h2>
                        </div>
                        <p className="text-slate-400 mb-4">
                            The following data object has been generated for database insertion:
                        </p>
                        <pre className="bg-slate-950 p-4 rounded-lg overflow-x-auto font-mono text-sm text-blue-300 border border-slate-800">
                            {JSON.stringify(submittedData, null, 2)}
                        </pre>
                        <div className="mt-4 flex justify-end">
                            <Button
                                variant="secondary"
                                className="bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700"
                                onClick={() => {
                                    navigator.clipboard.writeText(JSON.stringify(submittedData, null, 2));
                                    alert("Copied to clipboard!");
                                }}
                            >
                                Copy JSON
                            </Button>
                        </div>
                    </Card>
                </div>
            )}
        </div>
    );
};

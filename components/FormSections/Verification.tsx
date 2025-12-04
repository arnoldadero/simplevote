import React, { useState } from 'react';
import { useFormContext } from 'react-hook-form';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { CommitteeFormData } from '@/lib/schema';
import { ShieldCheck, Send } from 'lucide-react';

export const Verification = () => {
    const { register, watch, formState: { errors } } = useFormContext<CommitteeFormData>();
    const verificationMethod = watch('verificationMethod');
    const [otpSent, setOtpSent] = useState(false);

    const handleSendOTP = () => {
        // Simulate OTP sending
        setOtpSent(true);
        alert("OTP sent! (Simulation: Enter 123456)");
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <h3 className="text-xl font-semibold mb-4 text-gray-800 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-blue-600" />
                Verification & Compliance
            </h3>

            <div className="space-y-3">
                <label className="block text-sm font-medium text-gray-700 mb-2">Verification Method *</label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <label className={`relative flex items-center p-4 border rounded-lg cursor-pointer transition-all ${verificationMethod === 'otp' ? 'border-blue-500 bg-blue-50 ring-1 ring-blue-500' : 'border-gray-200 hover:border-gray-300'}`}>
                        <input
                            type="radio"
                            value="otp"
                            {...register('verificationMethod')}
                            className="sr-only"
                        />
                        <div className="flex flex-col">
                            <span className="font-medium text-gray-900">OTP Verification</span>
                            <span className="text-sm text-gray-500">Verify via SMS/Email</span>
                        </div>
                    </label>

                    <label className={`relative flex items-center p-4 border rounded-lg cursor-pointer transition-all ${verificationMethod === 'admin' ? 'border-blue-500 bg-blue-50 ring-1 ring-blue-500' : 'border-gray-200 hover:border-gray-300'}`}>
                        <input
                            type="radio"
                            value="admin"
                            {...register('verificationMethod')}
                            className="sr-only"
                        />
                        <div className="flex flex-col">
                            <span className="font-medium text-gray-900">Admin Approval</span>
                            <span className="text-sm text-gray-500">Manual verification by admin</span>
                        </div>
                    </label>
                </div>
                {errors.verificationMethod && <p className="text-red-500 text-sm mt-1">{errors.verificationMethod.message}</p>}
            </div>

            {verificationMethod === 'otp' && (
                <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200 animate-fade-in">
                    <div className="flex gap-2 items-end">
                        <div className="flex-1">
                            <Input
                                label="Enter OTP Code"
                                {...register('otpCode')}
                                error={errors.otpCode?.message}
                                placeholder="6-digit code"
                                maxLength={6}
                            />
                        </div>
                        <div className="mb-6">
                            <Button type="button" onClick={handleSendOTP} variant="secondary" disabled={otpSent}>
                                {otpSent ? 'Sent' : 'Send OTP'} <Send className="w-4 h-4 ml-2" />
                            </Button>
                        </div>
                    </div>
                    {otpSent && <p className="text-sm text-green-600 mt-2">OTP sent to your phone/email.</p>}
                </div>
            )}

            <div className="pt-4 border-t border-gray-200 space-y-4">
                <label className="flex items-start space-x-3 cursor-pointer">
                    <input
                        type="checkbox"
                        {...register('accuracyConfirm')}
                        className="mt-1 w-5 h-5 text-blue-600 rounded focus:ring-blue-500 border-gray-300"
                    />
                    <span className="text-sm text-gray-700">
                        I confirm that all information provided is accurate and complete. *
                    </span>
                </label>
                {errors.accuracyConfirm && <p className="text-red-500 text-sm">{errors.accuracyConfirm.message}</p>}

                <label className="flex items-start space-x-3 cursor-pointer">
                    <input
                        type="checkbox"
                        {...register('agreementConfirm')}
                        className="mt-1 w-5 h-5 text-blue-600 rounded focus:ring-blue-500 border-gray-300"
                    />
                    <span className="text-sm text-gray-700">
                        I agree to participate in the secure election system under committee rules. *
                    </span>
                </label>
                {errors.agreementConfirm && <p className="text-red-500 text-sm">{errors.agreementConfirm.message}</p>}
            </div>
        </div>
    );
};

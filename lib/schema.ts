import { z } from 'zod';

export const committeeFormSchema = z.object({
    // Personal Information
    fullName: z.string().min(2, "Full name must be at least 2 characters"),
    phone: z.string().regex(/^\+?[1-9]\d{1,14}$/, "Invalid phone number format (e.g., +1234567890)"),
    email: z.string().email("Invalid email address"),
    memberId: z.string().optional(),

    // Committee Role
    position: z.enum([
        "chairperson",
        "deputy-chair",
        "secretary",
        "treasurer",
        "member",
        "observer",
        "other"
    ]),
    otherPosition: z.string().optional(),
    yearsOfService: z.string().optional(),
    department: z.string().optional(),

    // Election Eligibility
    isVoter: z.boolean(),
    isCandidate: z.boolean(),
    candidatePosition: z.string().optional(),

    // Verification
    verificationMethod: z.enum(["otp", "admin"]),
    otpCode: z.string().optional(),
    accuracyConfirm: z.boolean().refine(val => val === true, {
        message: "You must confirm the information is accurate"
    }),
    agreementConfirm: z.boolean().refine(val => val === true, {
        message: "You must agree to the terms"
    })
}).refine((data) => {
    if (data.position === "other" && !data.otherPosition) {
        return false;
    }
    return true;
}, {
    message: "Please specify the position",
    path: ["otherPosition"]
}).refine((data) => {
    if (data.isCandidate && !data.candidatePosition) {
        return false;
    }
    return true;
}, {
    message: "Please select the position you are running for",
    path: ["candidatePosition"]
}).refine((data) => {
    if (data.verificationMethod === "otp" && (!data.otpCode || data.otpCode.length !== 6)) {
        return false;
    }
    return true;
}, {
    message: "Please enter a valid 6-digit OTP code",
    path: ["otpCode"]
});

export type CommitteeFormData = z.infer<typeof committeeFormSchema>;

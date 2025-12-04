/**
 * Education Committee Member Registration Form
 * Handles form validation, OTP verification, and JSON output generation
 */

// Form state management
const formState = {
    otpSent: false,
    otpVerified: false,
    otpCode: null,
    submissionTimestamp: null
};

// Initialize form when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeForm();
});

/**
 * Initialize all form functionality
 */
function initializeForm() {
    const form = document.getElementById('committeeForm');
    const positionSelect = document.getElementById('position');
    const isCandidateCheckbox = document.getElementById('isCandidate');
    const verificationRadios = document.querySelectorAll('input[name="verificationType"]');
    const sendOTPBtn = document.getElementById('sendOTP');
    const resetBtn = document.getElementById('resetBtn');
    const copyJSONBtn = document.getElementById('copyJSON');
    const downloadJSONBtn = document.getElementById('downloadJSON');

    // Add event listeners
    form.addEventListener('submit', handleFormSubmit);
    positionSelect.addEventListener('change', handlePositionChange);
    isCandidateCheckbox.addEventListener('change', handleCandidateChange);
    verificationRadios.forEach(radio => {
        radio.addEventListener('change', handleVerificationChange);
    });
    sendOTPBtn.addEventListener('click', handleSendOTP);
    resetBtn.addEventListener('click', handleFormReset);
    copyJSONBtn.addEventListener('click', handleCopyJSON);
    downloadJSONBtn.addEventListener('click', handleDownloadJSON);

    // Add real-time validation
    addRealTimeValidation();

    // Add eligibility validation
    addEligibilityValidation();
}

/**
 * Handle position dropdown change
 */
function handlePositionChange(e) {
    const otherPositionGroup = document.getElementById('otherPositionGroup');
    const otherPositionInput = document.getElementById('otherPosition');
    
    if (e.target.value === 'other') {
        otherPositionGroup.style.display = 'block';
        otherPositionInput.required = true;
    } else {
        otherPositionGroup.style.display = 'none';
        otherPositionInput.required = false;
        otherPositionInput.value = '';
    }
}

/**
 * Handle candidate checkbox change
 */
function handleCandidateChange(e) {
    const candidatePositionGroup = document.getElementById('candidatePositionGroup');
    const candidatePositionSelect = document.getElementById('candidatePosition');
    
    if (e.target.checked) {
        candidatePositionGroup.style.display = 'block';
        candidatePositionSelect.required = true;
    } else {
        candidatePositionGroup.style.display = 'none';
        candidatePositionSelect.required = false;
        candidatePositionSelect.value = '';
    }
}

/**
 * Handle verification method change
 */
function handleVerificationChange(e) {
    const otpGroup = document.getElementById('otpGroup');
    const otpCodeInput = document.getElementById('otpCode');
    
    if (e.target.value === 'otp') {
        otpGroup.style.display = 'block';
    } else {
        otpGroup.style.display = 'none';
        otpCodeInput.required = false;
        formState.otpSent = false;
        formState.otpVerified = false;
        document.getElementById('otpInputGroup').style.display = 'none';
    }
}

/**
 * Handle OTP send button click
 */
function handleSendOTP() {
    const phone = document.getElementById('phone').value;
    const email = document.getElementById('email').value;
    const sendOTPBtn = document.getElementById('sendOTP');
    const otpMessage = document.getElementById('otpMessage');

    // Validate phone and email first
    if (!phone || !email) {
        showError('phone-error', 'Please enter phone number and email before requesting OTP');
        showError('email-error', 'Please enter phone number and email before requesting OTP');
        return;
    }

    // Simulate OTP sending (in production, this would call an API)
    sendOTPBtn.disabled = true;
    sendOTPBtn.textContent = 'Sending OTP...';

    // Generate a random 6-digit OTP for simulation
    formState.otpCode = Math.floor(100000 + Math.random() * 900000).toString();
    
    setTimeout(() => {
        formState.otpSent = true;
        sendOTPBtn.textContent = 'Resend OTP';
        sendOTPBtn.disabled = false;
        
        // Show OTP input
        document.getElementById('otpInputGroup').style.display = 'block';
        document.getElementById('otpCode').required = true;
        
        // Display OTP (for demo purposes - remove in production)
        otpMessage.textContent = `OTP sent successfully! (Demo OTP: ${formState.otpCode})`;
        otpMessage.style.color = 'var(--success-color)';
        
        // In production, show generic message:
        // otpMessage.textContent = 'OTP sent successfully to your phone and email!';
    }, 1500);
}

/**
 * Add real-time validation to form fields
 */
function addRealTimeValidation() {
    const form = document.getElementById('committeeForm');
    const inputs = form.querySelectorAll('input[required], select[required]');

    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });

        input.addEventListener('input', function() {
            if (this.classList.contains('error')) {
                validateField(this);
            }
        });
    });
}

/**
 * Add eligibility validation
 */
function addEligibilityValidation() {
    const isVoter = document.getElementById('isVoter');
    const isCandidate = document.getElementById('isCandidate');
    
    const validateEligibility = () => {
        const errorSpan = document.getElementById('eligibility-error');
        if (!isVoter.checked && !isCandidate.checked) {
            showError('eligibility-error', 'Please select at least one eligibility option');
            return false;
        } else {
            clearError('eligibility-error');
            return true;
        }
    };

    isVoter.addEventListener('change', validateEligibility);
    isCandidate.addEventListener('change', validateEligibility);
}

/**
 * Validate a single form field
 */
function validateField(field) {
    const fieldId = field.id;
    const errorId = `${fieldId}-error`;
    const value = field.value.trim();

    // Clear previous error
    clearError(errorId);
    field.parentElement.classList.remove('error');

    // Required field validation
    if (field.required && !value) {
        showError(errorId, 'This field is required');
        field.parentElement.classList.add('error');
        return false;
    }

    // Field-specific validation
    switch (fieldId) {
        case 'fullName':
            if (value && value.length < 2) {
                showError(errorId, 'Name must be at least 2 characters');
                field.parentElement.classList.add('error');
                return false;
            }
            break;

        case 'phone':
            const phonePattern = /^\+?[1-9]\d{1,14}$/;
            if (value && !phonePattern.test(value)) {
                showError(errorId, 'Please enter a valid phone number with country code');
                field.parentElement.classList.add('error');
                return false;
            }
            break;

        case 'email':
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (value && !emailPattern.test(value)) {
                showError(errorId, 'Please enter a valid email address');
                field.parentElement.classList.add('error');
                return false;
            }
            break;

        case 'memberId':
            const memberIdPattern = /^[A-Z0-9\-]{5,20}$/;
            if (value && !memberIdPattern.test(value)) {
                showError(errorId, 'Member ID must be 5-20 characters (uppercase letters, numbers, hyphens)');
                field.parentElement.classList.add('error');
                return false;
            }
            break;

        case 'otpCode':
            if (field.required) {
                if (value.length !== 6) {
                    showError(errorId, 'OTP must be 6 digits');
                    field.parentElement.classList.add('error');
                    return false;
                }
                // Verify OTP (in demo mode)
                if (value !== formState.otpCode) {
                    showError(errorId, 'Invalid OTP code');
                    field.parentElement.classList.add('error');
                    return false;
                } else {
                    formState.otpVerified = true;
                    const otpMessage = document.getElementById('otpMessage');
                    otpMessage.textContent = 'OTP verified successfully!';
                    otpMessage.style.color = 'var(--success-color)';
                }
            }
            break;
    }

    return true;
}

/**
 * Show error message for a field
 */
function showError(errorId, message) {
    const errorElement = document.getElementById(errorId);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
}

/**
 * Clear error message for a field
 */
function clearError(errorId) {
    const errorElement = document.getElementById(errorId);
    if (errorElement) {
        errorElement.textContent = '';
        errorElement.style.display = 'none';
    }
}

/**
 * Handle form submission
 */
function handleFormSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    let isValid = true;

    // Validate all required fields
    const requiredFields = form.querySelectorAll('[required]');
    requiredFields.forEach(field => {
        if (!validateField(field)) {
            isValid = false;
        }
    });

    // Validate eligibility checkboxes
    const isVoter = document.getElementById('isVoter').checked;
    const isCandidate = document.getElementById('isCandidate').checked;
    if (!isVoter && !isCandidate) {
        showError('eligibility-error', 'Please select at least one eligibility option');
        isValid = false;
    }

    // Validate OTP if OTP verification is selected
    const verificationType = form.querySelector('input[name="verificationType"]:checked');
    if (verificationType && verificationType.value === 'otp') {
        if (!formState.otpVerified) {
            showError('otpCode-error', 'Please verify OTP before submitting');
            isValid = false;
        }
    }

    if (!isValid) {
        // Scroll to first error
        const firstError = form.querySelector('.error-message:not(:empty)');
        if (firstError) {
            firstError.parentElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
        return;
    }

    // Generate and display JSON output
    const formData = collectFormData(form);
    displayOutput(formData);
    
    // Show success message
    showSuccessMessage('Registration submitted successfully!');
    
    // Scroll to output
    document.getElementById('outputSection').scrollIntoView({ behavior: 'smooth' });
}

/**
 * Collect form data and structure it for database
 */
function collectFormData(form) {
    const formData = new FormData(form);
    
    // Get verification type
    const verificationType = form.querySelector('input[name="verificationType"]:checked')?.value;
    
    // Structure data according to schema
    const data = {
        personalInfo: {
            fullName: formData.get('fullName'),
            phone: formData.get('phone'),
            email: formData.get('email'),
            memberId: formData.get('memberId')
        },
        roleInfo: {
            position: formData.get('position'),
            otherPosition: formData.get('otherPosition') || null,
            department: formData.get('department') || null,
            yearsOfService: formData.get('yearsOfService') ? parseInt(formData.get('yearsOfService')) : null
        },
        electionEligibility: {
            isVoter: document.getElementById('isVoter').checked,
            isCandidate: document.getElementById('isCandidate').checked,
            candidatePosition: formData.get('candidatePosition') || null
        },
        verification: {
            method: verificationType,
            otpVerified: verificationType === 'otp' ? formState.otpVerified : null,
            accuracyConfirmed: document.getElementById('accuracyConfirm').checked,
            agreementConfirmed: document.getElementById('agreementConfirm').checked
        },
        metadata: {
            submissionTimestamp: new Date().toISOString(),
            formVersion: '1.0.0',
            status: 'pending_verification'
        }
    };

    return data;
}

/**
 * Display JSON output
 */
function displayOutput(data) {
    const outputSection = document.getElementById('outputSection');
    const jsonOutput = document.getElementById('jsonOutput');
    
    jsonOutput.textContent = JSON.stringify(data, null, 2);
    outputSection.style.display = 'block';
}

/**
 * Show success message
 */
function showSuccessMessage(message) {
    const existingMessage = document.querySelector('.success-message');
    if (existingMessage) {
        existingMessage.remove();
    }

    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.textContent = '✓ ' + message;
    
    const form = document.getElementById('committeeForm');
    form.parentNode.insertBefore(successDiv, form);

    // Remove after 5 seconds
    setTimeout(() => {
        successDiv.remove();
    }, 5000);
}

/**
 * Handle form reset
 */
function handleFormReset() {
    if (confirm('Are you sure you want to reset the form? All entered data will be lost.')) {
        const form = document.getElementById('committeeForm');
        form.reset();
        
        // Reset form state
        formState.otpSent = false;
        formState.otpVerified = false;
        formState.otpCode = null;
        
        // Hide optional fields
        document.getElementById('otherPositionGroup').style.display = 'none';
        document.getElementById('candidatePositionGroup').style.display = 'none';
        document.getElementById('otpGroup').style.display = 'none';
        document.getElementById('otpInputGroup').style.display = 'none';
        document.getElementById('outputSection').style.display = 'none';
        
        // Clear all errors
        const errorMessages = form.querySelectorAll('.error-message');
        errorMessages.forEach(error => {
            error.textContent = '';
            error.style.display = 'none';
        });
        
        // Remove error classes
        const errorFields = form.querySelectorAll('.form-group.error');
        errorFields.forEach(field => {
            field.classList.remove('error');
        });

        // Reset OTP button
        document.getElementById('sendOTP').textContent = 'Send OTP';
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

/**
 * Handle copy JSON to clipboard
 */
function handleCopyJSON() {
    const jsonOutput = document.getElementById('jsonOutput');
    const jsonText = jsonOutput.textContent;
    
    navigator.clipboard.writeText(jsonText).then(() => {
        const copyBtn = document.getElementById('copyJSON');
        const originalText = copyBtn.textContent;
        copyBtn.textContent = '✓ Copied!';
        
        setTimeout(() => {
            copyBtn.textContent = originalText;
        }, 2000);
    }).catch(err => {
        alert('Failed to copy to clipboard: ' + err);
    });
}

/**
 * Handle download JSON file
 */
function handleDownloadJSON() {
    const jsonOutput = document.getElementById('jsonOutput');
    const jsonText = jsonOutput.textContent;
    
    // Create blob and download
    const blob = new Blob([jsonText], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `committee-member-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

/**
 * Utility: Sanitize input to prevent XSS
 */
function sanitizeInput(input) {
    const div = document.createElement('div');
    div.textContent = input;
    return div.innerHTML;
}

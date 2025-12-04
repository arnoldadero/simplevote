# Education Committee Member Registration Form Documentation

## Overview

This is a secure, accessible digital form designed to collect education-committee member data. The form follows web accessibility standards (WCAG 2.1 Level AA) and implements security best practices to ensure data integrity and user privacy.

## Features

### 1. Personal Information Collection
- **Full Name**: Required field with minimum 2 characters validation
- **Phone Number**: Required field with E.164 international format validation (e.g., +1234567890)
- **Email Address**: Required field with email format validation
- **Member ID**: Required unique identifier (5-20 characters, uppercase letters, numbers, hyphens)

### 2. Role Information
- **Position Dropdown**: Required selection from predefined positions:
  - Chairperson
  - Vice Chairperson
  - Secretary
  - Treasurer
  - Committee Member
  - Advisor
  - Other (with text field for specification)
- **Optional Fields**:
  - Department/Faculty affiliation
  - Years of Service in education

### 3. Election Eligibility
- **Voter Status**: Checkbox to indicate eligibility to vote
- **Candidate Status**: Checkbox to indicate running as candidate
  - If selected, additional required field for "Position Running For"
- **Validation**: At least one option must be selected

### 4. Verification Methods
- **OTP Verification**: One-Time Password via SMS/Email
  - Send OTP button
  - 6-digit code verification
  - Demo mode shows OTP (remove in production)
- **Admin Verification**: Manual verification by administrator

### 5. Confirmation Checkboxes
- **Accuracy Confirmation**: Required checkbox confirming data accuracy
- **Agreement Confirmation**: Required checkbox agreeing to terms and conditions

### 6. Output
- **Structured JSON**: DB-ready format following schema specification
- **Copy to Clipboard**: One-click JSON copy functionality
- **Download JSON**: Download as file with timestamp

## Security Features

### Input Validation
- Client-side validation with regex patterns
- Real-time field validation on blur
- Required field enforcement
- Pattern matching for phone, email, and member ID

### Data Sanitization
- HTML entity encoding for user inputs
- XSS prevention through proper DOM manipulation
- No direct innerHTML usage with user data

### OTP Implementation
- Random 6-digit code generation
- Verification required before submission
- Time-based expiry (implement server-side in production)
- Secure transmission (use HTTPS in production)

### CSRF Protection
- Implement CSRF tokens in production
- Use secure session management
- Validate origin and referrer headers

## Accessibility Features

### WCAG 2.1 Level AA Compliance
- Semantic HTML structure with proper landmarks
- ARIA labels and descriptions for screen readers
- Required field indicators (*) with aria-required
- Error messages linked with aria-describedby
- Focus management and visible focus indicators
- Keyboard navigation support

### Form Accessibility
- Proper label associations (for/id)
- Fieldset and legend for grouped inputs
- Help text for complex inputs
- Error messages with role="alert"
- Autocomplete attributes for personal data

### Visual Accessibility
- High contrast color scheme (4.5:1 minimum ratio)
- Clear visual hierarchy
- Adequate font sizes (16px base)
- Focus visible indicators
- Color-independent error states

### Responsive Design
- Mobile-first approach
- Breakpoints at 768px and 480px
- Touch-friendly targets (minimum 44x44px)
- Readable text at all sizes

### Additional Accessibility
- Reduced motion support (@prefers-reduced-motion)
- High contrast mode support (@prefers-contrast)
- Print-friendly styles
- Screen reader only content support

## UX Best Practices

### Progressive Disclosure
- Conditional fields shown only when relevant
- Smooth animations for field appearance
- Clear visual feedback for interactions

### Form Validation
- Real-time validation after field interaction
- Clear, actionable error messages
- Success indicators for valid fields
- Scroll to first error on submission

### User Feedback
- Loading states for async operations
- Success messages after submission
- Confirmation dialogs for destructive actions
- Progress indicators for multi-step processes

### Error Handling
- Inline error messages near fields
- Error summary at form level
- Prevention of form submission with errors
- Helpful validation messages

### Performance
- Minimal JavaScript dependencies (vanilla JS)
- Efficient DOM manipulation
- Debounced validation where appropriate
- Lazy loading for optional content

## Database Schema

The form outputs data in a structured format ready for database insertion. See `database-schema.json` for the complete JSON Schema specification.

### Data Structure

```json
{
  "personalInfo": {
    "fullName": "string",
    "phone": "string (E.164 format)",
    "email": "string (email format)",
    "memberId": "string (5-20 chars)"
  },
  "roleInfo": {
    "position": "string (enum)",
    "otherPosition": "string|null",
    "department": "string|null",
    "yearsOfService": "integer|null"
  },
  "electionEligibility": {
    "isVoter": "boolean",
    "isCandidate": "boolean",
    "candidatePosition": "string|null"
  },
  "verification": {
    "method": "string (otp|admin)",
    "otpVerified": "boolean|null",
    "accuracyConfirmed": "boolean",
    "agreementConfirmed": "boolean"
  },
  "metadata": {
    "submissionTimestamp": "string (ISO 8601)",
    "formVersion": "string (semver)",
    "status": "string (enum)"
  }
}
```

### Database Table Recommendations

#### Members Table
```sql
CREATE TABLE committee_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name VARCHAR(100) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  member_id VARCHAR(20) NOT NULL UNIQUE,
  position VARCHAR(50) NOT NULL,
  other_position VARCHAR(100),
  department VARCHAR(100),
  years_of_service INTEGER,
  is_voter BOOLEAN DEFAULT FALSE,
  is_candidate BOOLEAN DEFAULT FALSE,
  candidate_position VARCHAR(50),
  verification_method VARCHAR(20) NOT NULL,
  otp_verified BOOLEAN,
  accuracy_confirmed BOOLEAN NOT NULL DEFAULT TRUE,
  agreement_confirmed BOOLEAN NOT NULL DEFAULT TRUE,
  submission_timestamp TIMESTAMP WITH TIME ZONE NOT NULL,
  form_version VARCHAR(20) NOT NULL,
  status VARCHAR(30) NOT NULL DEFAULT 'pending_verification',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  
  CONSTRAINT check_eligibility CHECK (is_voter = TRUE OR is_candidate = TRUE),
  CONSTRAINT check_candidate_position CHECK (
    (is_candidate = FALSE AND candidate_position IS NULL) OR
    (is_candidate = TRUE AND candidate_position IS NOT NULL)
  ),
  CONSTRAINT check_otp_verification CHECK (
    (verification_method != 'otp') OR 
    (verification_method = 'otp' AND otp_verified = TRUE)
  )
);

CREATE INDEX idx_member_id ON committee_members(member_id);
CREATE INDEX idx_email ON committee_members(email);
CREATE INDEX idx_status ON committee_members(status);
CREATE INDEX idx_submission_timestamp ON committee_members(submission_timestamp);
```

## Implementation Guide

### Basic Setup

1. **File Structure**:
   ```
   /
   ├── education-committee-form.html
   ├── styles.css
   ├── form-validation.js
   ├── database-schema.json
   └── FORM-DOCUMENTATION.md
   ```

2. **Deployment**:
   - Serve files via HTTPS (required for security)
   - Configure Content Security Policy headers
   - Enable CORS if needed for API calls
   - Set up rate limiting for OTP endpoints

3. **Environment Configuration**:
   ```javascript
   const CONFIG = {
     API_ENDPOINT: 'https://api.example.com',
     OTP_TIMEOUT: 300, // 5 minutes
     MAX_ATTEMPTS: 3,
     ENABLE_DEMO_MODE: false // Set to false in production
   };
   ```

### Production Considerations

#### Backend Integration

1. **OTP Generation and Sending**:
   ```javascript
   async function sendOTP(phone, email) {
     const response = await fetch('/api/otp/send', {
       method: 'POST',
       headers: {
         'Content-Type': 'application/json',
         'X-CSRF-Token': getCsrfToken()
       },
       body: JSON.stringify({ phone, email })
     });
     return response.json();
   }
   ```

2. **OTP Verification**:
   ```javascript
   async function verifyOTP(phone, code) {
     const response = await fetch('/api/otp/verify', {
       method: 'POST',
       headers: {
         'Content-Type': 'application/json',
         'X-CSRF-Token': getCsrfToken()
       },
       body: JSON.stringify({ phone, code })
     });
     return response.json();
   }
   ```

3. **Form Submission**:
   ```javascript
   async function submitForm(formData) {
     const response = await fetch('/api/committee/register', {
       method: 'POST',
       headers: {
         'Content-Type': 'application/json',
         'X-CSRF-Token': getCsrfToken()
       },
       body: JSON.stringify(formData)
     });
     return response.json();
   }
   ```

#### Security Hardening

1. **Remove Demo Mode**:
   - Remove OTP display from `otpMessage`
   - Implement server-side OTP generation
   - Add rate limiting (max 3 attempts per hour)

2. **Add CSRF Protection**:
   - Generate CSRF tokens on page load
   - Include tokens in all API requests
   - Validate tokens server-side

3. **Implement Server-Side Validation**:
   - Duplicate all client-side validation on server
   - Sanitize inputs before database insertion
   - Use parameterized queries to prevent SQL injection

4. **Add Audit Logging**:
   - Log all form submissions
   - Track OTP attempts and failures
   - Monitor for suspicious patterns

#### Performance Optimization

1. **Minification**:
   - Minify CSS and JavaScript files
   - Use compression (gzip/brotli)
   - Implement caching headers

2. **CDN Integration**:
   - Serve static assets via CDN
   - Implement edge caching
   - Use HTTP/2 or HTTP/3

3. **Monitoring**:
   - Track form completion rates
   - Monitor error rates
   - Set up alerts for failures

## Testing Guidelines

### Manual Testing Checklist

- [ ] All required fields show errors when empty
- [ ] Phone number validates E.164 format
- [ ] Email validates proper format
- [ ] Member ID validates pattern
- [ ] Position dropdown shows/hides other position field
- [ ] Candidate checkbox shows/hides position field
- [ ] OTP verification method shows OTP controls
- [ ] Admin verification method hides OTP controls
- [ ] OTP can be sent and verified
- [ ] At least one eligibility option must be selected
- [ ] Both confirmation checkboxes are required
- [ ] Form submits with valid data
- [ ] JSON output matches schema
- [ ] Copy JSON button works
- [ ] Download JSON button works
- [ ] Reset button clears form
- [ ] Form is keyboard navigable
- [ ] Screen reader announces errors
- [ ] Form works on mobile devices
- [ ] Form works in different browsers

### Automated Testing

Implement automated tests using testing frameworks:

```javascript
// Example test with Jest
describe('Form Validation', () => {
  test('validates required fields', () => {
    const form = document.getElementById('committeeForm');
    const event = new Event('submit');
    form.dispatchEvent(event);
    
    expect(document.querySelector('#fullName-error')).toHaveTextContent('This field is required');
  });

  test('validates phone format', () => {
    const phoneInput = document.getElementById('phone');
    phoneInput.value = 'invalid';
    validateField(phoneInput);
    
    expect(document.querySelector('#phone-error')).toHaveTextContent('valid phone number');
  });
});
```

## Browser Support

- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions
- Mobile browsers: iOS Safari, Chrome Mobile

## License

This form implementation follows open-source principles. Customize as needed for your organization.

## Support and Contributions

For issues, improvements, or questions, please contact your development team or refer to the repository documentation.

## Version History

- **1.0.0** (2024-12-04): Initial release
  - Complete form implementation
  - Security features
  - Accessibility compliance
  - Database schema
  - Documentation

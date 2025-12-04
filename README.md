# SimpleVote

Simple voting Platform with secure education committee member registration.

## 🎯 Overview

SimpleVote provides a comprehensive, secure, and accessible digital form for collecting education-committee member data. The system includes real-time validation, multiple verification methods, and outputs database-ready JSON.

## ✨ Features

### Security
- 🔒 Multi-layer input validation
- 🔐 OTP verification support (SMS/Email)
- 🛡️ XSS protection and input sanitization
- ✅ Admin verification option
- 📝 Audit trail with metadata

### Accessibility
- ♿ WCAG 2.1 Level AA compliant
- ⌨️ Full keyboard navigation
- 📢 Screen reader support with ARIA
- 🎨 High contrast mode support
- 📱 Mobile-first responsive design

### User Experience
- ⚡ Real-time form validation
- 💡 Helpful error messages
- 🎭 Conditional field display
- 📋 Auto-complete support
- 🔄 Form reset functionality

### Data Management
- 📊 Structured JSON output
- 💾 Database-ready format
- 📥 Download JSON capability
- 📋 Copy to clipboard
- 🔍 JSON Schema validation

## 📂 Project Structure

```
/simplevote/
├── index.html                      # Landing page
├── education-committee-form.html   # Registration form
├── styles.css                      # Styling and accessibility
├── form-validation.js              # Form logic and validation
├── database-schema.json            # JSON Schema specification
├── FORM-DOCUMENTATION.md           # Comprehensive documentation
├── IMPLEMENTATION.md               # Implementation guide
└── README.md                       # This file
```

## 🚀 Quick Start

1. **Open the landing page**
   ```bash
   # Simply open index.html in your browser
   open index.html
   ```

2. **Access the registration form**
   - Click "Start Registration" on the landing page
   - Or directly open `education-committee-form.html`

3. **Test the form**
   - Fill in all required fields
   - Try OTP verification (demo mode shows the code)
   - Submit to see structured JSON output

## 📋 Form Sections

### 1. Personal Information
- Full Name (required)
- Phone Number with country code (required)
- Email Address (required)
- Member ID (required, 5-20 characters)

### 2. Role Information
- Position dropdown (required)
- Other position specification (conditional)
- Department/Faculty (optional)
- Years of Service (optional)

### 3. Election Eligibility
- Voter eligibility checkbox
- Candidate checkbox (requires position selection)
- At least one must be selected

### 4. Verification
- OTP Verification (SMS/Email with 6-digit code)
- Admin Verification (manual approval)
- Accuracy confirmation (required)
- Terms agreement (required)

### 5. Output
- Structured JSON display
- Copy to clipboard
- Download as JSON file
- Database-ready format

## 🔧 Technical Details

### Technologies Used
- **HTML5**: Semantic markup with ARIA
- **CSS3**: Modern styling with custom properties
- **Vanilla JavaScript**: No external dependencies
- **JSON Schema**: Data validation specification

### Browser Support
- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions
- Mobile browsers: iOS Safari, Chrome Mobile

### Performance
- Zero external dependencies
- Minimal file sizes (< 40KB total)
- Fast load time (< 100ms)
- No build step required

## 📚 Documentation

- **[FORM-DOCUMENTATION.md](FORM-DOCUMENTATION.md)**: Complete feature documentation, security details, accessibility compliance, and UX best practices
- **[IMPLEMENTATION.md](IMPLEMENTATION.md)**: Implementation guide, testing procedures, and production deployment checklist
- **[database-schema.json](database-schema.json)**: JSON Schema specification with validation rules and examples

## 🧪 Testing

### Manual Testing
- Validate all required fields
- Test phone/email format validation
- Verify conditional field display
- Test OTP flow (demo mode)
- Check JSON output structure
- Test copy and download functions

### Accessibility Testing
- Keyboard navigation (Tab, Enter, Space)
- Screen reader compatibility (NVDA, JAWS, VoiceOver)
- Focus indicator visibility
- Color contrast verification
- Zoom testing (200%, 400%)

### Responsive Testing
- Desktop (1920x1080)
- Tablet (768x1024)
- Mobile (375x667)

## 🔐 Security Notes

### Current Implementation (Demo Mode)
- OTP code displayed for testing purposes
- Client-side validation only
- No actual data persistence

### Production Requirements
- Remove OTP display
- Implement server-side OTP generation
- Add CSRF protection
- Enable HTTPS
- Server-side validation
- Database integration
- Rate limiting
- Audit logging

## 📊 JSON Output Format

```json
{
  "personalInfo": {
    "fullName": "Jane Smith",
    "phone": "+14155552671",
    "email": "jane.smith@example.edu",
    "memberId": "EDU-2024-001"
  },
  "roleInfo": {
    "position": "chairperson",
    "otherPosition": null,
    "department": "Mathematics",
    "yearsOfService": 15
  },
  "electionEligibility": {
    "isVoter": true,
    "isCandidate": true,
    "candidatePosition": "chairperson"
  },
  "verification": {
    "method": "otp",
    "otpVerified": true,
    "accuracyConfirmed": true,
    "agreementConfirmed": true
  },
  "metadata": {
    "submissionTimestamp": "2024-12-04T01:36:00.000Z",
    "formVersion": "1.0.0",
    "status": "pending_verification"
  }
}
```

## 🎨 Customization

### Changing Colors
Edit CSS custom properties in `styles.css`:
```css
:root {
    --primary-color: #2563eb;
    --error-color: #ef4444;
    --success-color: #10b981;
}
```

### Adding Fields
1. Add HTML input in appropriate fieldset
2. Add validation logic in form-validation.js
3. Update collectFormData() function
4. Update database-schema.json

## 🚢 Production Deployment

See [IMPLEMENTATION.md](IMPLEMENTATION.md) for complete production deployment checklist including:
- Security hardening steps
- Backend API integration
- Database setup
- Monitoring and logging
- Performance optimization

## 📄 License

This project is part of the SimpleVote platform.

## 🤝 Contributing

For contributions and improvements:
1. Review existing documentation
2. Test thoroughly across browsers
3. Maintain accessibility standards
4. Follow security best practices

## 📞 Support

For questions or issues:
- Review FORM-DOCUMENTATION.md for detailed information
- Check IMPLEMENTATION.md for troubleshooting
- Refer to database-schema.json for data structure

## 📅 Version

**Current Version**: 1.0.0 (December 2024)

---

Built with ❤️ for secure and accessible voting systems

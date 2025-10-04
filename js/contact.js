document.addEventListener('DOMContentLoaded', function () {
    // === CONSTANTS (Contact specific) ===
    const VALIDATION_LIMITS = {
        name: 50,
        subject: 100,
        message: 250
    };

    // === FORM VALIDATION ===
    class ContactFormValidator {
        constructor(formId) {
            this.form = document.getElementById(formId);
            this.validationConfig = this.setupValidationRules();
            this.init();
        }

        setupValidationRules() {
            return [
                {
                    id: 'contact-name',
                    rules: [
                        { check: (val) => val.trim(), message: 'Name is required' },
                        { check: (val) => val.length <= VALIDATION_LIMITS.name, message: `Name must be ${VALIDATION_LIMITS.name} characters or less` },
                        { check: (val) => VALIDATION_PATTERNS.text.test(val), message: 'Name can only contain letters, spaces, and hyphens' }
                    ]
                },
                {
                    id: 'contact-email',
                    rules: [
                        { check: (val) => val.trim(), message: 'Email is required' },
                        { check: (val) => VALIDATION_PATTERNS.email.test(val), message: 'Please enter a valid email address' }
                    ]
                },
                {
                    id: 'contact-subject',
                    rules: [
                        { check: (val) => val.trim(), message: 'Subject is required' },
                        { check: (val) => val.length <= VALIDATION_LIMITS.subject, message: `Subject must be ${VALIDATION_LIMITS.subject} characters or less` },
                        { check: (val) => VALIDATION_PATTERNS.text.test(val), message: 'Subject can only contain letters, spaces, and hyphens' }
                    ]
                },
                {
                    id: 'contact-message',
                    rules: [
                        { check: (val) => val.trim(), message: 'Message is required' },
                        { check: (val) => val.length <= VALIDATION_LIMITS.message, message: `Message must be ${VALIDATION_LIMITS.message} characters or less` },
                        { check: (val) => VALIDATION_PATTERNS.text.test(val), message: 'Message can only contain letters, spaces, and hyphens' }
                    ]
                }
            ];
        }

        clearErrors() {
            document.querySelectorAll('.form-input').forEach(input => input.classList.remove('error'));
            document.querySelectorAll('.error-message').forEach(error => {
                error.style.display = 'none';
                error.textContent = '';
            });
        }

        showError(fieldId, message) {
            const input = document.getElementById(fieldId);
            const errorEl = document.getElementById(`${fieldId}-error`);
            
            if (input && errorEl) {
                errorEl.textContent = message;
                errorEl.style.display = 'block';
                input.classList.add('error');
            }
            return false;
        }

        validateField(field) {
            const input = document.getElementById(field.id);
            if (!input) return true;

            for (const rule of field.rules) {
                if (!rule.check(input.value)) {
                    return this.showError(field.id, rule.message);
                }
            }
            return true;
        }

        validateForm() {
            this.clearErrors();
            let isValid = true;
            
            // Validate all fields and collect all errors
            this.validationConfig.forEach(field => {
                if (!this.validateField(field)) {
                    isValid = false;
                }
            });
            
            return isValid;
        }

        showSuccessMessage() {
            showSuccessDialog('Message Sent!', 'Thank you for contacting us. We will reply shortly.');
        }

        handleSubmit(e) {
            e.preventDefault();
            
            if (this.validateForm()) {
                this.showSuccessMessage();
                this.form.reset();
            }
        }

        init() {
            if (this.form) {
                this.form.addEventListener('submit', (e) => this.handleSubmit(e));
            }
        }
    }

    // === INITIALIZATION ===
    new ContactFormValidator('contactForm');
    // Note: ScrollManager is initialized in common.js
});
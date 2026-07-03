/**
 * Form Validation - Reusable Component
 */

class FormValidator {
    constructor(formId, options = {}) {
        this.form = document.getElementById(formId);
        if (!this.form) return;
        
        this.options = {
            showSuccess: options.showSuccess || true,
            showErrors: options.showErrors || true,
            ...options
        };
        
        this.errors = {};
        this.init();
    }

    init() {
        // Add validation on submit
        this.form.addEventListener('submit', (e) => {
            if (!this.validate()) {
                e.preventDefault();
            }
        });

        // Add real-time validation on blur
        this.form.querySelectorAll('input, select, textarea').forEach(field => {
            field.addEventListener('blur', () => {
                this.validateField(field);
            });
            field.addEventListener('input', () => {
                // Clear error on input
                this.clearFieldError(field);
            });
        });
    }

    validate() {
        let isValid = true;
        const fields = this.form.querySelectorAll('input, select, textarea');
        
        fields.forEach(field => {
            if (!this.validateField(field)) {
                isValid = false;
            }
        });

        if (isValid && this.options.showSuccess) {
            this.showFormSuccess();
        }

        return isValid;
    }

    validateField(field) {
        const rules = this.getFieldRules(field);
        let isValid = true;
        let errorMessage = '';

        // Required
        if (rules.required && !field.value.trim()) {
            isValid = false;
            errorMessage = 'This field is required';
        }

        // Phone number
        if (rules.phone && field.value.trim()) {
            const phone = field.value.trim().replace(/\s/g, '');
            if (!/^\d{10}$/.test(phone)) {
                isValid = false;
                errorMessage = 'Enter a valid 10-digit phone number';
            }
        }

        // Email
        if (rules.email && field.value.trim()) {
            const email = field.value.trim();
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                isValid = false;
                errorMessage = 'Enter a valid email address';
            }
        }

        // Number with min value
        if (rules.min && field.value.trim()) {
            const val = parseInt(field.value);
            if (isNaN(val) || val < rules.min) {
                isValid = false;
                errorMessage = `Value must be at least ${rules.min}`;
            }
        }

        // Date not in past
        if (rules.noPastDate && field.value) {
            const selectedDate = new Date(field.value);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            if (selectedDate < today) {
                isValid = false;
                errorMessage = 'Date cannot be in the past';
            }
        }

        if (!isValid && this.options.showErrors) {
            this.showFieldError(field, errorMessage);
        } else {
            this.clearFieldError(field);
        }

        return isValid;
    }

    getFieldRules(field) {
        const rules = {};
        
        // Check for validation attributes
        if (field.hasAttribute('required') || field.dataset.required === 'true') {
            rules.required = true;
        }
        
        if (field.type === 'tel' || field.dataset.type === 'phone') {
            rules.phone = true;
        }
        
        if (field.type === 'email') {
            rules.email = true;
        }
        
        if (field.dataset.min) {
            rules.min = parseInt(field.dataset.min);
        }
        
        if (field.dataset.noPastDate === 'true') {
            rules.noPastDate = true;
        }

        return rules;
    }

    showFieldError(field, message) {
        const wrapper = field.closest('.form-group');
        if (!wrapper) return;

        // Remove existing error
        const existingError = wrapper.querySelector('.field-error');
        if (existingError) existingError.remove();

        // Add error class
        field.classList.add('field-error-input');

        // Create error message
        const error = document.createElement('span');
        error.className = 'field-error';
        error.style.cssText = `
            display: block;
            margin-top: 4px;
            font-size: 13px;
            color: #ef4444;
            font-weight: 500;
        `;
        error.innerHTML = `<i class="fas fa-exclamation-circle" style="margin-right: 6px;"></i>${message}`;
        wrapper.appendChild(error);
    }

    clearFieldError(field) {
        const wrapper = field.closest('.form-group');
        if (!wrapper) return;

        field.classList.remove('field-error-input');
        const error = wrapper.querySelector('.field-error');
        if (error) error.remove();
    }

    showFormSuccess() {
        // Remove existing success message
        const existing = this.form.querySelector('.form-success');
        if (existing) existing.remove();

        const success = document.createElement('div');
        success.className = 'form-success';
        success.style.cssText = `
            margin-top: 16px;
            padding: 12px 16px;
            border-radius: 12px;
            background: rgba(16, 185, 129, 0.1);
            border: 1px solid #10b981;
            color: #10b981;
            font-weight: 600;
            display: flex;
            align-items: center;
            gap: 10px;
        `;
        success.innerHTML = `<i class="fas fa-check-circle"></i> Form submitted successfully!`;
        this.form.appendChild(success);

        setTimeout(() => {
            success.style.opacity = '0';
            success.style.transition = 'opacity 0.3s ease';
            setTimeout(() => success.remove(), 300);
        }, 3000);
    }
}

// Initialize validators for all forms
document.addEventListener('DOMContentLoaded', () => {
    // Main forms
    const forms = [
        'printOrderForm',
        'appointmentForm',
        'contactForm',
        'aboutContactForm'
    ];

    forms.forEach(formId => {
        const form = document.getElementById(formId);
        if (form) {
            new FormValidator(formId);
        }
    });

    // CV Form - custom validation
    const cvForm = document.getElementById('cvForm');
    if (cvForm) {
        cvForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // CV form is handled by the CV generator
        });
    }
});
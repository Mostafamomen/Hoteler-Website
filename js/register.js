// Registration page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('company-registration-form');
    const otpSection = document.getElementById('otp-section');
    const otpInputs = document.querySelectorAll('.otp-input');
    const resendOtpBtn = document.getElementById('resend-otp');
    const otpTimer = document.getElementById('otp-timer');
    
    let otpTimerInterval;
    let timeLeft = 150; // 2:30 minutes

    // File upload handling
    const fileInputs = document.querySelectorAll('input[type="file"]');
    fileInputs.forEach(input => {
        input.addEventListener('change', function(e) {
            const file = e.target.files[0];
            if (file) {
                // Validate file size (max 5MB)
                if (file.size > 5 * 1024 * 1024) {
                    HotelerUtils.showNotification('حجم الملف يجب أن يكون أقل من 5 ميجابايت', 'error');
                    this.value = '';
                    return;
                }

                // Validate file type
                const allowedTypes = this.accept.split(',');
                const fileType = file.type;
                const fileExtension = '.' + file.name.split('.').pop().toLowerCase();
                
                const isValidType = allowedTypes.some(type => {
                    return fileType === type || fileExtension === type;
                });

                if (!isValidType) {
                    HotelerUtils.showNotification('نوع الملف غير مدعوم', 'error');
                    this.value = '';
                    return;
                }

                // Show success message
                const label = this.parentElement.querySelector('label');
                const originalText = label.innerHTML;
                label.innerHTML = `
                    <i class="fas fa-check-circle text-green-500 text-3xl mb-2"></i>
                    <p class="text-green-600">تم رفع الملف بنجاح</p>
                    <p class="text-sm text-gray-500">${file.name}</p>
                `;

                // Reset after 3 seconds
                setTimeout(() => {
                    label.innerHTML = originalText;
                }, 3000);
            }
        });
    });

    // Authentication method selection
    const authMethods = document.querySelectorAll('input[name="auth_method"]');
    authMethods.forEach(method => {
        method.addEventListener('change', function() {
            if (this.value === 'nafath') {
                // Show OTP section for Nafath
                otpSection.classList.remove('hidden');
                startOtpTimer();
                HotelerUtils.showNotification('تم إرسال رمز التحقق إلى جوالك', 'success');
            } else {
                // Hide OTP section for manual
                otpSection.classList.add('hidden');
                stopOtpTimer();
            }
        });
    });

    // OTP input handling
    otpInputs.forEach((input, index) => {
        input.addEventListener('input', function(e) {
            const value = e.target.value;
            
            // Only allow numbers
            if (!/^\d*$/.test(value)) {
                this.value = '';
                return;
            }

            // Move to next input
            if (value && index < otpInputs.length - 1) {
                otpInputs[index + 1].focus();
            }

            // Check if all inputs are filled
            const allFilled = Array.from(otpInputs).every(input => input.value.length === 1);
            if (allFilled) {
                verifyOtp();
            }
        });

        input.addEventListener('keydown', function(e) {
            // Move to previous input on backspace
            if (e.key === 'Backspace' && !this.value && index > 0) {
                otpInputs[index - 1].focus();
            }
        });
    });

    // Resend OTP
    if (resendOtpBtn) {
        resendOtpBtn.addEventListener('click', function() {
            if (timeLeft > 0) return;
            
            startOtpTimer();
            HotelerUtils.showNotification('تم إرسال رمز تحقق جديد', 'success');
        });
    }

    // Form submission
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validate form
            if (!validateForm()) {
                return;
            }

            // Show loading state
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin ml-2"></i>جاري الإرسال...';
            submitBtn.disabled = true;

            // Simulate API call
            setTimeout(() => {
                HotelerUtils.showNotification('تم إرسال طلب التسجيل بنجاح! سيتم مراجعته خلال 24 ساعة', 'success');
                
                // Reset form
                form.reset();
                otpSection.classList.add('hidden');
                stopOtpTimer();
                
                // Reset submit button
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                
                // Redirect to success page or show success message
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 2000);
            }, 2000);
        });
    }

    // Timer functions
    function startOtpTimer() {
        timeLeft = 150;
        updateTimerDisplay();
        
        otpTimerInterval = setInterval(() => {
            timeLeft--;
            updateTimerDisplay();
            
            if (timeLeft <= 0) {
                stopOtpTimer();
            }
        }, 1000);
    }

    function stopOtpTimer() {
        if (otpTimerInterval) {
            clearInterval(otpTimerInterval);
        }
        timeLeft = 0;
        updateTimerDisplay();
    }

    function updateTimerDisplay() {
        if (otpTimer) {
            const minutes = Math.floor(timeLeft / 60);
            const seconds = timeLeft % 60;
            otpTimer.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
            
            // Enable/disable resend button
            if (resendOtpBtn) {
                resendOtpBtn.disabled = timeLeft > 0;
                resendOtpBtn.style.opacity = timeLeft > 0 ? '0.5' : '1';
            }
        }
    }

    // OTP verification
    function verifyOtp() {
        const otp = Array.from(otpInputs).map(input => input.value).join('');
        
        // Simulate OTP verification
        if (otp === '123456') { // Demo OTP
            HotelerUtils.showNotification('تم التحقق من الرمز بنجاح', 'success');
            otpInputs.forEach(input => input.style.borderColor = '#10b981');
        } else {
            HotelerUtils.showNotification('رمز التحقق غير صحيح', 'error');
            otpInputs.forEach(input => {
                input.style.borderColor = '#ef4444';
                input.value = '';
            });
            otpInputs[0].focus();
        }
    }

    // Form validation
    function validateForm() {
        const requiredFields = form.querySelectorAll('[required]');
        let isValid = true;

        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                field.style.borderColor = '#ef4444';
                isValid = false;
            } else {
                field.style.borderColor = '#d1d5db';
            }
        });

        // Validate email format
        const emailField = form.querySelector('input[name="official_email"]');
        if (emailField && emailField.value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailField.value)) {
                emailField.style.borderColor = '#ef4444';
                HotelerUtils.showNotification('البريد الإلكتروني غير صحيح', 'error');
                isValid = false;
            }
        }

        // Validate phone number
        const phoneField = form.querySelector('input[name="authorized_phone"]');
        if (phoneField && phoneField.value) {
            const phoneRegex = /^05\d{8}$/;
            if (!phoneRegex.test(phoneField.value)) {
                phoneField.style.borderColor = '#ef4444';
                HotelerUtils.showNotification('رقم الجوال يجب أن يبدأ بـ 05 ويتكون من 10 أرقام', 'error');
                isValid = false;
            }
        }

        if (!isValid) {
            HotelerUtils.showNotification('يرجى ملء جميع الحقول المطلوبة بشكل صحيح', 'error');
        }

        return isValid;
    }

    // Set today's date as default
    const today = new Date().toISOString().split('T')[0];
    const dateInputs = document.querySelectorAll('input[type="date"]');
    dateInputs.forEach(input => {
        if (!input.value) {
            input.value = today;
        }
    });
}); 
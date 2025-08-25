# منصة Hoteler لإدارة سلسلة التوريد في قطاع الضيافة

## نظرة عامة على المشروع

### الهدف من المنصة
منصة Hoteler هي نظام متكامل لإدارة سلسلة التوريد في قطاع الضيافة، مصممة لتوفير حلول ذكية وفعالة لإدارة طلبات الشراء للمنشآت الفندقية والمطاعم. المنصة تدعم تدفق موافقات رسمي وتوثيق إلكتروني آمن مع واجهات سهلة الاستخدام.

### الميزات الرئيسية
- **توثيق آمن**: توثيق إلكتروني عبر نفاذ مع توقيع رسمي
- **إدارة الطلبات**: إنشاء وإدارة طلبات الشراء الداخلية
- **صلاحيات متقدمة**: نظام صلاحيات متعدد المستويات
- **تتبع الطلبات**: مراقبة حالة الطلبات من الإنشاء حتى التنفيذ
- **واجهة متجاوبة**: تصميم متوافق مع جميع الأجهزة

### هيكل الملفات والمجلدات

```
hoteler-platform/
├── index.html              # الصفحة الرئيسية
├── register.html           # صفحة تسجيل حساب الشركة
├── create-order.html       # صفحة إنشاء طلب شراء
├── contact.html            # صفحة التواصل معنا
├── css/
│   └── style.css          # ملف CSS المخصص
├── js/
│   ├── main.js            # الملف المركزي للوظائف العامة
│   ├── register.js        # منطق صفحة التسجيل
│   ├── create-order.js    # منطق إنشاء الطلبات
│   └── contact.js         # منطق صفحة التواصل
├── img/                   # مجلد الصور
└── README.md              # هذا الملف
```

## شرح صفحات HTML

### 1. index.html - الصفحة الرئيسية
**الوظيفة**: الصفحة الترحيبية التي تعرض نظرة عامة على المنصة وميزاتها.

**المكونات الرئيسية**:
- **Header**: شريط التنقل مع روابط للصفحات الرئيسية وزر تغيير اللغة
- **Hero Section**: قسم رئيسي مع عنوان جذاب وأزرار الدعوة للعمل
- **Features Section**: عرض الميزات الرئيسية للمنصة
- **Workflow Section**: شرح سير العمل من التسجيل حتى التنفيذ
- **Footer**: معلومات الشركة والروابط المهمة

**الميزات التفاعلية**:
- زر تغيير اللغة (عربي/إنجليزي)
- قائمة تنقل متجاوبة للهواتف المحمولة
- روابط سلسة للصفحات الأخرى

### 2. register.html - صفحة تسجيل حساب الشركة
**الوظيفة**: تتيح للشركات الجديدة التسجيل في المنصة مع إجراءات توثيق شاملة.

**المكونات الرئيسية**:
- **Progress Bar**: شريط تقدم يوضح مراحل التسجيل (3 مراحل)
- **Company Information Form**: حقول معلومات الشركة الأساسية
- **Document Upload Section**: رفع الوثائق المطلوبة
- **Authentication Methods**: اختيار طريقة التوثيق (نفاذ/يدوي)
- **OTP Section**: قسم رمز التحقق (يظهر عند اختيار نفاذ)

**الحقول المطلوبة**:
- اسم المنشأة
- نوع النشاط (قائمة منسدلة)
- رقم السجل التجاري
- البريد الإلكتروني الرسمي
- اسم المفوض بالتوقيع
- رقم جوال المفوض
- الوثائق المطلوبة (السجل التجاري، شهادة VAT، العنوان الوطني)

### 3. create-order.html - صفحة إنشاء طلب شراء
**الوظيفة**: واجهة للشيف أو مدير الأغذية لإنشاء طلبات شراء داخلية.

**المكونات الرئيسية**:
- **Alert Section**: تنبيه حول ضرورة موافقة مدير المشتريات
- **Order Information**: معلومات الطلب الأساسية
- **Products Section**: إضافة وإدارة المنتجات المطلوبة
- **Notes Section**: ملاحظات إضافية للطلب
- **Order Summary**: ملخص الطلب مع الإحصائيات
- **Action Buttons**: أزرار الإرسال والحفظ كمسودة

**الميزات التفاعلية**:
- إضافة/حذف منتجات ديناميكي
- حساب تلقائي لإجمالي المنتجات والكميات
- حفظ الطلب كمسودة في localStorage
- تحقق من صحة البيانات

### 4. contact.html - صفحة التواصل معنا
**الوظيفة**: صفحة شاملة للتواصل مع فريق الدعم والحصول على المساعدة.

**المكونات الرئيسية**:
- **Contact Methods Grid**: طرق التواصل المختلفة (هاتف، إيميل، واتساب)
- **Contact Form**: نموذج إرسال الرسائل
- **Office Locations**: عناوين المكاتب الرئيسية والفرعية
- **Social Media**: روابط وسائل التواصل الاجتماعي
- **FAQ Section**: الأسئلة الشائعة مع إمكانية التوسيع
- **Working Hours**: أوقات العمل والخدمة

## شرح CSS (style.css)

### الدور العام
ملف `style.css` يحتوي على التصميمات المخصصة التي تكمل Tailwind CSS، ويوفر:
- دعم RTL (Right-to-Left) للغة العربية
- تأثيرات حركية مخصصة
- أنماط مكونات خاصة بالمنصة
- تحسينات للتصميم المتجاوب

### استخدام Tailwind CSS
المنصة تستخدم Tailwind CSS كإطار عمل أساسي للتصميم:
- **Utility-First Approach**: استخدام classes جاهزة للتصميم السريع
- **Responsive Design**: تصميم متجاوب باستخدام breakpoints
- **Custom Configuration**: إعداد ألوان مخصصة (primary, secondary, accent)
- **Component Classes**: إنشاء classes مخصصة بناءً على Tailwind

### Custom CSS Components

#### 1. RTL Support
```css
[dir="rtl"] {
    direction: rtl;
    text-align: right;
}
```

#### 2. Custom Animations
```css
@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(30px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}
```

#### 3. Button Styles
```css
.btn-primary {
    @apply bg-primary hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105;
}
```

#### 4. Form Components
```css
.form-input {
    @apply w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all duration-300;
}
```

#### 5. File Upload Areas
```css
.file-upload-area {
    @apply border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-primary transition-colors cursor-pointer;
}
```

#### 6. OTP Input Styling
```css
.otp-input {
    @apply w-12 h-12 text-center border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent;
}
```

## شرح JavaScript بالتفصيل

### main.js (الملف المركزي)

#### إعداد اللغة والاتجاه
```javascript
// Language/Direction setup on page load
(function() {
    const preferredLang = localStorage.getItem('preferred-language');
    if (preferredLang) {
        document.documentElement.lang = preferredLang;
        document.documentElement.dir = preferredLang === 'ar' ? 'rtl' : 'ltr';
    }
})();
```

#### منطق تبديل اللغة
```javascript
function switchLanguage() {
    const currentLang = document.documentElement.lang;
    const newLang = currentLang === 'ar' ? 'en' : 'ar';
    localStorage.setItem('preferred-language', newLang);
    window.location.reload();
}
```

#### تحديث نص أزرار اللغة
```javascript
function updateLanguageButtonText() {
    const lang = document.documentElement.lang;
    const btns = [languageSwitcher, languageSwitcherMobile];
    btns.forEach(btn => {
        if (btn) {
            btn.querySelector('span').textContent = lang === 'ar' ? 'English' : 'العربية';
        }
    });
}
```

#### كائن HotelerUtils
```javascript
const HotelerUtils = {
    // عرض الإشعارات
    showNotification: function(message, type = 'info') {
        // إنشاء عنصر الإشعار ديناميكيًا
        // تطبيق التأثيرات الحركية
        // إزالة تلقائية بعد 5 ثوانٍ
    },

    // تنسيق التاريخ
    formatDate: function(date) {
        return new Intl.DateTimeFormat('ar-SA', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        }).format(date);
    },

    // توليد رقم الطلب
    generateOrderNumber: function() {
        const date = new Date();
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
        return `ORD-${year}${month}${day}-${random}`;
    }
};
```

### register.js - منطق صفحة التسجيل

#### إدارة رفع الملفات
```javascript
// معالجة أحداث رفع الملفات
fileInputs.forEach(input => {
    input.addEventListener('change', function(e) {
        const file = e.target.files[0];
        if (file) {
            // التحقق من نوع وحجم الملف
            // عرض اسم الملف المرفوع
            // تحديث واجهة المستخدم
        }
    });
});
```

#### منطق OTP
```javascript
// إدارة حقول إدخال OTP
otpInputs.forEach((input, index) => {
    input.addEventListener('input', function(e) {
        const value = e.target.value;
        if (!/^\d*$/.test(value)) { 
            this.value = ''; 
            return; 
        }
        if (value && index < otpInputs.length - 1) { 
            otpInputs[index + 1].focus(); 
        }
        const allFilled = Array.from(otpInputs).every(input => input.value.length === 1);
        if (allFilled) { 
            verifyOtp(); 
        }
    });
});
```

#### التحقق من صحة النموذج
```javascript
function validateForm() {
    let isValid = true;
    
    // التحقق من الحقول المطلوبة
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            showFieldError(field, 'هذا الحقل مطلوب');
            isValid = false;
        }
    });
    
    // التحقق من صحة البريد الإلكتروني
    const emailField = form.querySelector('input[name="official_email"]');
    if (emailField.value && !isValidEmail(emailField.value)) {
        showFieldError(emailField, 'البريد الإلكتروني غير صحيح');
        isValid = false;
    }
    
    return isValid;
}
```

### create-order.js - منطق إنشاء الطلبات

#### إضافة المنتجات ديناميكيًا
```javascript
function addProductRow() {
    productCounter++;
    const productRow = document.createElement('div');
    productRow.className = 'bg-gray-50 rounded-lg p-4 border border-gray-200';
    productRow.id = `product-${productCounter}`;
    
    // إنشاء HTML للمنتج
    productRow.innerHTML = `
        <div class="grid md:grid-cols-4 gap-4 items-end">
            <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">المنتج *</label>
                <select name="products[${productCounter}][product_id]" required class="product-select">
                    <option value="">اختر المنتج</option>
                    ${sampleProducts.map(product => 
                        `<option value="${product.id}" data-unit="${product.unit}">${product.name}</option>`
                    ).join('')}
                </select>
            </div>
            <!-- المزيد من الحقول -->
        </div>
    `;
    
    productsContainer.appendChild(productRow);
    updateOrderSummary();
}
```

#### تحديث ملخص الطلب
```javascript
function updateOrderSummary() {
    const products = document.querySelectorAll('.product-select');
    const quantities = document.querySelectorAll('.quantity-input');
    
    let totalProducts = 0;
    let totalQuantities = 0;
    
    products.forEach((product, index) => {
        if (product.value) {
            totalProducts++;
            const quantity = parseFloat(quantities[index]?.value) || 0;
            totalQuantities += quantity;
        }
    });
    
    document.getElementById('total-products').textContent = totalProducts;
    document.getElementById('total-quantities').textContent = totalQuantities;
}
```

#### حفظ كمسودة
```javascript
function saveAsDraft() {
    const formData = new FormData(document.getElementById('create-order-form'));
    const draftData = {
        order_date: formData.get('order_date'),
        chef_name: formData.get('chef_name'),
        phone: formData.get('phone'),
        notes: formData.get('notes'),
        products: []
    };
    
    // جمع بيانات المنتجات
    const productRows = document.querySelectorAll('[id^="product-"]');
    productRows.forEach(row => {
        const productId = row.querySelector('.product-select').value;
        const quantity = row.querySelector('.quantity-input').value;
        const notes = row.querySelector('input[name$="[notes]"]').value;
        
        if (productId && quantity) {
            draftData.products.push({ productId, quantity, notes });
        }
    });
    
    localStorage.setItem('order-draft', JSON.stringify(draftData));
    HotelerUtils.showNotification('تم حفظ الطلب كمسودة بنجاح', 'success');
}
```

### contact.js - منطق صفحة التواصل

#### إدارة نموذج التواصل
```javascript
function handleContactFormSubmit(e) {
    e.preventDefault();
    
    if (!validateContactForm()) {
        return;
    }
    
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    // عرض حالة التحميل
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin ml-2"></i>جاري الإرسال...';
    submitBtn.disabled = true;
    
    // محاكاة إرسال النموذج
    setTimeout(() => {
        HotelerUtils.showNotification('تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.', 'success');
        e.target.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // مسح المسودة المحفوظة
        localStorage.removeItem('contact-form-draft');
        
        // التمرير إلى أعلى الصفحة
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 2000);
}
```

#### إدارة الأسئلة الشائعة
```javascript
function initializeFAQ() {
    window.toggleFAQ = function(faqId) {
        const faqItem = document.getElementById(faqId);
        const answer = faqItem.querySelector('.faq-answer');
        const icon = faqItem.querySelector('.faq-icon');
        
        if (answer.classList.contains('hidden')) {
            // إظهار الإجابة
            answer.classList.remove('hidden');
            answer.style.maxHeight = answer.scrollHeight + 'px';
            icon.innerHTML = '<i class="fas fa-minus"></i>';
        } else {
            // إخفاء الإجابة
            answer.style.maxHeight = '0';
            setTimeout(() => {
                answer.classList.add('hidden');
            }, 300);
            icon.innerHTML = '<i class="fas fa-plus"></i>';
        }
    };
}
```

#### تفعيل طرق التواصل
```javascript
function initializeContactMethods() {
    // تفعيل أرقام الهواتف
    const phoneNumbers = document.querySelectorAll('.phone-number');
    phoneNumbers.forEach(phone => {
        phone.addEventListener('click', function() {
            const number = this.getAttribute('data-phone');
            window.open(`tel:${number}`, '_self');
        });
    });
    
    // تفعيل عناوين البريد الإلكتروني
    const emailAddresses = document.querySelectorAll('.email-address');
    emailAddresses.forEach(email => {
        email.addEventListener('click', function() {
            const address = this.getAttribute('data-email');
            window.open(`mailto:${address}`, '_self');
        });
    });
    
    // تفعيل روابط الواتساب
    const whatsappLinks = document.querySelectorAll('.whatsapp-link');
    whatsappLinks.forEach(link => {
        link.addEventListener('click', function() {
            const number = this.getAttribute('data-whatsapp');
            const message = encodeURIComponent('مرحباً، أود الاستفسار عن خدمات Hoteler');
            window.open(`https://wa.me/${number}?text=${message}`, '_blank');
        });
    });
}
```

## التكامل بين المكونات

### كيف تعمل الملفات معًا

1. **HTML + CSS**: 
   - HTML يوفر الهيكل والمحتوى
   - Tailwind CSS يوفر التصميم الأساسي
   - style.css يوفر التخصيصات والتأثيرات الإضافية

2. **HTML + JavaScript**:
   - HTML يحتوي على عناصر مع معرفات محددة (IDs)
   - JavaScript يستخدم هذه المعرفات للتفاعل مع العناصر
   - data attributes تستخدم لربط البيانات بالعناصر

3. **JavaScript Files Integration**:
   - main.js يوفر الوظائف العامة المستخدمة في جميع الصفحات
   - كل صفحة لها ملف JavaScript خاص يدير منطقها
   - جميع الملفات تستخدم HotelerUtils للوظائف المشتركة

### استخدام data-lang Attributes
```html
<!-- في HTML -->
<h1 data-lang="ar">تسجيل حساب الشركة</h1>
<h1 data-lang="en">Register Company Account</h1>

<!-- في JavaScript -->
function applyTranslations(lang) {
    document.querySelectorAll(`[data-lang="${lang}"]`).forEach(element => {
        element.style.display = 'block';
    });
    document.querySelectorAll(`[data-lang!="${lang}"]`).forEach(element => {
        element.style.display = 'none';
    });
}
```

## كيفية تشغيل المشروع

### المتطلبات
- متصفح ويب حديث (Chrome, Firefox, Safari, Edge)
- خادم ويب محلي (اختياري، للتطوير)

### خطوات التشغيل

#### الطريقة الأولى: فتح مباشر
1. قم بفك ضغط ملف المشروع
2. افتح `index.html` في المتصفح
3. استكشف الصفحات المختلفة عبر الروابط

#### الطريقة الثانية: خادم محلي (موصى به)
```bash
# باستخدام Python
python -m http.server 8000

# باستخدام Node.js
npx serve .

# باستخدام PHP
php -S localhost:8000
```

ثم افتح `http://localhost:8000` في المتصفح

### اختبار الوظائف
1. **تغيير اللغة**: اضغط على زر اللغة في شريط التنقل
2. **تسجيل شركة**: املأ النموذج واختبر رفع الملفات وOTP
3. **إنشاء طلب**: أضف منتجات واختبر الحفظ كمسودة
4. **التواصل**: املأ نموذج التواصل واختبر الإرسال

## ملاحظات إضافية

### التحسينات المستقبلية المقترحة

1. **دعم الترجمة الكامل**:
   - إضافة ملفات ترجمة منفصلة
   - دعم لغات إضافية
   - ترجمة ديناميكية للمحتوى

2. **تحسينات الأمان**:
   - تشفير البيانات المحفوظة في localStorage
   - التحقق من صحة الملفات المرفوعة
   - حماية من XSS وCSRF

3. **ميزات إضافية**:
   - نظام إشعارات متقدم
   - تصدير الطلبات كـ PDF
   - دعم الطباعة
   - وضع عدم الاتصال (Offline Mode)

4. **تحسينات الأداء**:
   - تحميل تدريجي للمحتوى
   - ضغط الصور
   - تحسين ملفات CSS وJavaScript

### نقاط يجب مراعاتها

1. **التوافق مع المتصفحات**: تم اختبار المنصة على المتصفحات الحديثة
2. **الأداء**: المنصة مصممة لتكون سريعة ومتجاوبة
3. **إمكانية الوصول**: تم مراعاة معايير إمكانية الوصول الأساسية
4. **التوسع**: الكود مصمم لسهولة التوسع وإضافة ميزات جديدة

### الدعم والمساهمة
للمساهمة في تطوير المشروع أو الإبلاغ عن مشاكل، يرجى التواصل عبر صفحة "تواصل معنا" في المنصة.

---

**Hoteler Platform** - منصة إدارة سلسلة التوريد للضيافة  
© 2024 جميع الحقوق محفوظة 
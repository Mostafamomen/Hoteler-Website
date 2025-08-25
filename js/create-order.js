// Create Order JavaScript

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('create-order-form');
    const addProductBtn = document.getElementById('add-product-btn');
    const productsContainer = document.getElementById('products-container');
    const totalProductsSpan = document.getElementById('total-products');
    const totalQuantitiesSpan = document.getElementById('total-quantities');
    const saveDraftBtn = document.getElementById('save-draft-btn');
    
    let productCounter = 0;
    let products = [];

    // Sample products data
    const sampleProducts = [
        { id: 1, name: 'لحم بقري طازج', category: 'لحوم', unit: 'كيلوغرام' },
        { id: 2, name: 'دجاج طازج', category: 'لحوم', unit: 'كيلوغرام' },
        { id: 3, name: 'سمك طازج', category: 'مأكولات بحرية', unit: 'كيلوغرام' },
        { id: 4, name: 'أرز بسمتي', category: 'حبوب', unit: 'كيلوغرام' },
        { id: 5, name: 'زيت زيتون', category: 'زيوت', unit: 'لتر' },
        { id: 6, name: 'طماطم طازجة', category: 'خضروات', unit: 'كيلوغرام' },
        { id: 7, name: 'بصل طازج', category: 'خضروات', unit: 'كيلوغرام' },
        { id: 8, name: 'بطاطس طازجة', category: 'خضروات', unit: 'كيلوغرام' },
        { id: 9, name: 'جبنة موزاريلا', category: 'ألبان', unit: 'كيلوغرام' },
        { id: 10, name: 'حليب طازج', category: 'ألبان', unit: 'لتر' },
        { id: 11, name: 'بيض طازج', category: 'ألبان', unit: 'صندوق' },
        { id: 12, name: 'خبز طازج', category: 'مخبوزات', unit: 'قطعة' },
        { id: 13, name: 'سكر أبيض', category: 'حلويات', unit: 'كيلوغرام' },
        { id: 14, name: 'طحين أبيض', category: 'حبوب', unit: 'كيلوغرام' },
        { id: 15, name: 'زيت طبخ', category: 'زيوت', unit: 'لتر' }
    ];

    // Set default order number
    const orderNumberInput = document.querySelector('input[value="ORD-2024-001"]');
    if (orderNumberInput) {
        orderNumberInput.value = HotelerUtils.generateOrderNumber();
    }

    // Set today's date as default
    const dateInput = document.querySelector('input[name="order_date"]');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.value = today;
    }

    // Add product button
    if (addProductBtn) {
        addProductBtn.addEventListener('click', function() {
            addProductRow();
        });
    }

    // Save draft button
    if (saveDraftBtn) {
        saveDraftBtn.addEventListener('click', function() {
            saveDraft();
        });
    }

    // Form submission
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            submitOrder();
        });
    }

    // Add initial product row
    addProductRow();

    // Functions
    function addProductRow() {
        productCounter++;
        const productRow = document.createElement('div');
        productRow.className = 'bg-gray-50 rounded-lg p-4 border border-gray-200';
        productRow.id = `product-${productCounter}`;
        
        productRow.innerHTML = `
            <div class="grid md:grid-cols-4 gap-4 items-end">
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">المنتج *</label>
                    <select name="products[${productCounter}][product_id]" required 
                            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent product-select">
                        <option value="">اختر المنتج</option>
                        ${sampleProducts.map(product => 
                            `<option value="${product.id}" data-unit="${product.unit}">${product.name} (${product.category})</option>`
                        ).join('')}
                    </select>
                </div>
                
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">الكمية المطلوبة *</label>
                    <div class="flex items-center">
                        <input type="number" name="products[${productCounter}][quantity]" required min="1" step="0.1"
                               class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent quantity-input"
                               placeholder="0">
                        <span class="mr-2 text-sm text-gray-600 unit-display">-</span>
                    </div>
                </div>
                
                <div>
                    <label class="block text-sm font-medium text-gray-700 mb-2">الملاحظات</label>
                    <input type="text" name="products[${productCounter}][notes]"
                           class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                           placeholder="ملاحظات خاصة">
                </div>
                
                <div class="flex items-center">
                    <button type="button" class="text-red-500 hover:text-red-700 transition-colors remove-product-btn"
                            onclick="removeProduct(${productCounter})">
                        <i class="fas fa-trash text-lg"></i>
                    </button>
                </div>
            </div>
        `;
        
        productsContainer.appendChild(productRow);
        
        // Add event listeners to new row
        const productSelect = productRow.querySelector('.product-select');
        const quantityInput = productRow.querySelector('.quantity-input');
        const unitDisplay = productRow.querySelector('.unit-display');
        
        productSelect.addEventListener('change', function() {
            const selectedOption = this.options[this.selectedIndex];
            const unit = selectedOption.getAttribute('data-unit');
            unitDisplay.textContent = unit || '-';
            updateOrderSummary();
        });
        
        quantityInput.addEventListener('input', function() {
            updateOrderSummary();
        });
        
        updateOrderSummary();
    }

    // Remove product row
    window.removeProduct = function(productId) {
        const productRow = document.getElementById(`product-${productId}`);
        if (productRow) {
            productRow.remove();
            updateOrderSummary();
        }
    };

    // Update order summary
    function updateOrderSummary() {
        const productRows = document.querySelectorAll('[id^="product-"]');
        let totalProducts = 0;
        let totalQuantities = 0;
        
        productRows.forEach(row => {
            const productSelect = row.querySelector('.product-select');
            const quantityInput = row.querySelector('.quantity-input');
            
            if (productSelect.value) {
                totalProducts++;
            }
            
            if (quantityInput.value) {
                totalQuantities += parseFloat(quantityInput.value) || 0;
            }
        });
        
        if (totalProductsSpan) {
            totalProductsSpan.textContent = totalProducts;
        }
        
        if (totalQuantitiesSpan) {
            totalQuantitiesSpan.textContent = totalQuantities.toFixed(1);
        }
    }

    // Save draft
    function saveDraft() {
        const formData = new FormData(form);
        const draftData = {
            orderNumber: formData.get('order_number') || HotelerUtils.generateOrderNumber(),
            orderDate: formData.get('order_date'),
            chefName: formData.get('chef_name'),
            phone: formData.get('phone'),
            notes: formData.get('notes'),
            products: [],
            timestamp: new Date().toISOString()
        };
        
        // Collect products data
        const productRows = document.querySelectorAll('[id^="product-"]');
        productRows.forEach(row => {
            const productSelect = row.querySelector('.product-select');
            const quantityInput = row.querySelector('.quantity-input');
            const notesInput = row.querySelector('input[name*="[notes]"]');
            
            if (productSelect.value && quantityInput.value) {
                draftData.products.push({
                    productId: productSelect.value,
                    productName: productSelect.options[productSelect.selectedIndex].text,
                    quantity: quantityInput.value,
                    notes: notesInput.value
                });
            }
        });
        
        // Save to localStorage
        const drafts = JSON.parse(localStorage.getItem('hoteler_drafts') || '[]');
        drafts.push(draftData);
        localStorage.setItem('hoteler_drafts', JSON.stringify(drafts));
        
        HotelerUtils.showNotification('تم حفظ الطلب كمسودة بنجاح', 'success');
    }

    // Submit order
    function submitOrder() {
        // Validate form
        if (!validateOrderForm()) {
            return;
        }
        
        // Show loading state
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin ml-2"></i>جاري الإرسال...';
        submitBtn.disabled = true;
        
        // Collect order data
        const formData = new FormData(form);
        const orderData = {
            orderNumber: formData.get('order_number') || HotelerUtils.generateOrderNumber(),
            orderDate: formData.get('order_date'),
            chefName: formData.get('chef_name'),
            phone: formData.get('phone'),
            notes: formData.get('notes'),
            products: [],
            status: 'pending_review',
            submittedAt: new Date().toISOString()
        };
        
        // Collect products data
        const productRows = document.querySelectorAll('[id^="product-"]');
        productRows.forEach(row => {
            const productSelect = row.querySelector('.product-select');
            const quantityInput = row.querySelector('.quantity-input');
            const notesInput = row.querySelector('input[name*="[notes]"]');
            
            if (productSelect.value && quantityInput.value) {
                orderData.products.push({
                    productId: productSelect.value,
                    productName: productSelect.options[productSelect.selectedIndex].text,
                    quantity: parseFloat(quantityInput.value),
                    notes: notesInput.value
                });
            }
        });
        
        // Simulate API call
        setTimeout(() => {
            // Save order to localStorage for demo
            const orders = JSON.parse(localStorage.getItem('hoteler_orders') || '[]');
            orders.push(orderData);
            localStorage.setItem('hoteler_orders', JSON.stringify(orders));
            
            HotelerUtils.showNotification('تم إرسال الطلب لمراجعة مدير المشتريات بنجاح!', 'success');
            
            // Reset form
            form.reset();
            productsContainer.innerHTML = '';
            addProductRow();
            updateOrderSummary();
            
            // Reset submit button
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            
            // Redirect after success
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 2000);
        }, 2000);
    }

    // Validate order form
    function validateOrderForm() {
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
        
        // Check if at least one product is selected
        const productRows = document.querySelectorAll('[id^="product-"]');
        let hasProducts = false;
        
        productRows.forEach(row => {
            const productSelect = row.querySelector('.product-select');
            const quantityInput = row.querySelector('.quantity-input');
            
            if (productSelect.value && quantityInput.value) {
                hasProducts = true;
            }
        });
        
        if (!hasProducts) {
            HotelerUtils.showNotification('يجب إضافة منتج واحد على الأقل', 'error');
            isValid = false;
        }
        
        if (!isValid) {
            HotelerUtils.showNotification('يرجى ملء جميع الحقول المطلوبة', 'error');
        }
        
        return isValid;
    }
}); 
document.addEventListener('DOMContentLoaded', function() {
    console.log('Reviews page loaded');

    // Sample reviews data
    const sampleReviews = [
        {
            id: 1,
            name: "أحمد محمد",
            company: "فندق الرياض",
            position: "مدير المشتريات",
            rating: 5,
            title: "تجربة ممتازة مع منصة Hoteler",
            content: "منصة Hoteler غيرت طريقة إدارة مشترياتنا بالكامل. أصبحنا نوفر 30% من وقتنا و20% من تكاليفنا. الواجهة سهلة الاستخدام والدعم الفني ممتاز.",
            date: "2024-01-15",
            bestFeature: "time-saving",
            improvementArea: "none",
            recommend: true,
            experienceDuration: "6-12-months"
        },
        {
            id: 2,
            name: "سارة أحمد",
            company: "مطعم الشرق",
            position: "مديرة المطعم",
            rating: 5,
            title: "واجهة سهلة الاستخدام",
            content: "الواجهة سهلة الاستخدام والدعم الفني ممتاز. أنصح جميع المطاعم باستخدام هذه المنصة. ساعدتنا في تنظيم مشترياتنا بشكل أفضل.",
            date: "2024-01-10",
            bestFeature: "ease-of-use",
            improvementArea: "mobile-app",
            recommend: true,
            experienceDuration: "3-6-months"
        },
        {
            id: 3,
            name: "محمد علي",
            company: "مجموعة فنادق الخليج",
            position: "المدير العام",
            rating: 4,
            title: "التكامل مع الأنظمة كان سلساً",
            content: "التكامل مع أنظمتنا الحالية كان سلساً. الآن نحصل على تقارير مفصلة عن جميع مشترياتنا. نتمنى المزيد من الميزات المتقدمة.",
            date: "2024-01-08",
            bestFeature: "integration",
            improvementArea: "features",
            recommend: true,
            experienceDuration: "more-than-1-year"
        },
        {
            id: 4,
            name: "فاطمة حسن",
            company: "مقهى الأصالة",
            position: "مديرة العمليات",
            rating: 5,
            title: "توفير كبير في التكاليف",
            content: "لاحظنا توفيراً كبيراً في تكاليف المشتريات بعد استخدام المنصة. التفاوض الجماعي مع الموردين ساعدنا كثيراً.",
            date: "2024-01-05",
            bestFeature: "cost-saving",
            improvementArea: "none",
            recommend: true,
            experienceDuration: "1-3-months"
        },
        {
            id: 5,
            name: "علي محمود",
            company: "منتجع البحر الأحمر",
            position: "مدير الأغذية والمشروبات",
            rating: 4,
            title: "تقارير مفصلة ومفيدة",
            content: "التقارير التي نحصل عليها مفصلة ومفيدة جداً. تساعدنا في اتخاذ قرارات أفضل. نتمنى تحسين سرعة التطبيق قليلاً.",
            date: "2024-01-03",
            bestFeature: "reports",
            improvementArea: "performance",
            recommend: true,
            experienceDuration: "6-12-months"
        }
    ];

    // Initialize reviews
    let currentReviews = [...sampleReviews];
    let currentFilter = 'all';
    let displayedCount = 3;

    // DOM elements
    const reviewForm = document.getElementById('review-form');
    const reviewsContainer = document.getElementById('reviews-container');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const loadMoreBtn = document.getElementById('load-more-btn');
    const ratingInputs = document.querySelectorAll('input[name="rating"]');
    const ratingText = document.getElementById('rating-text');

    // Star rating functionality
    ratingInputs.forEach(input => {
        input.addEventListener('change', function() {
            const rating = this.value;
            updateStarDisplay(rating);
            updateRatingText(rating);
        });
    });

    function updateStarDisplay(rating) {
        const stars = document.querySelectorAll('label[for^="star"]');
        stars.forEach((star, index) => {
            if (index < rating) {
                star.classList.remove('text-gray-300');
                star.classList.add('text-yellow-400');
            } else {
                star.classList.remove('text-yellow-400');
                star.classList.add('text-gray-300');
            }
        });
    }

    function updateRatingText(rating) {
        const ratingTexts = {
            1: 'سيء جداً',
            2: 'سيء',
            3: 'جيد',
            4: 'جيد جداً',
            5: 'ممتاز'
        };
        ratingText.textContent = ratingTexts[rating] || 'اختر التقييم';
    }

    // Filter functionality
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Update active button
            filterButtons.forEach(btn => {
                btn.classList.remove('active', 'bg-primary', 'text-white');
                btn.classList.add('bg-gray-200', 'text-gray-700');
            });
            this.classList.add('active', 'bg-primary', 'text-white');
            this.classList.remove('bg-gray-200', 'text-gray-700');
            
            // Apply filter
            currentFilter = filter;
            displayedCount = 3;
            displayReviews();
        });
    });

    // Load more functionality
    loadMoreBtn.addEventListener('click', function() {
        displayedCount += 3;
        displayReviews();
    });

    // Display reviews
    function displayReviews() {
        let filteredReviews = currentReviews;
        
        if (currentFilter !== 'all') {
            filteredReviews = currentReviews.filter(review => review.rating == currentFilter);
        }
        
        const reviewsToShow = filteredReviews.slice(0, displayedCount);
        
        reviewsContainer.innerHTML = reviewsToShow.map(review => createReviewHTML(review)).join('');
        
        // Show/hide load more button
        if (displayedCount >= filteredReviews.length) {
            loadMoreBtn.style.display = 'none';
        } else {
            loadMoreBtn.style.display = 'block';
        }
    }

    // Create review HTML
    function createReviewHTML(review) {
        const stars = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);
        const date = new Date(review.date).toLocaleDateString('ar-SA');
        
        return `
            <div class="bg-gray-50 rounded-lg p-6 border border-gray-200">
                <div class="flex justify-between items-start mb-4">
                    <div class="flex items-center">
                        <div class="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold ml-3">
                            ${review.name.charAt(0)}
                        </div>
                        <div>
                            <div class="font-semibold text-gray-900">${review.name}</div>
                            <div class="text-sm text-gray-600">${review.position} - ${review.company}</div>
                        </div>
                    </div>
                    <div class="text-right">
                        <div class="text-yellow-400 text-lg mb-1">${stars}</div>
                        <div class="text-sm text-gray-500">${date}</div>
                    </div>
                </div>
                
                <h3 class="font-semibold text-gray-900 mb-2">${review.title}</h3>
                <p class="text-gray-600 mb-4">${review.content}</p>
                
                <div class="flex flex-wrap gap-2 text-sm">
                    <span class="bg-blue-100 text-blue-800 px-2 py-1 rounded">مدة الاستخدام: ${getDurationText(review.experienceDuration)}</span>
                    <span class="bg-green-100 text-green-800 px-2 py-1 rounded">أفضل ميزة: ${getFeatureText(review.bestFeature)}</span>
                    ${review.improvementArea !== 'none' ? `<span class="bg-orange-100 text-orange-800 px-2 py-1 rounded">تحسين: ${getImprovementText(review.improvementArea)}</span>` : ''}
                    ${review.recommend ? '<span class="bg-purple-100 text-purple-800 px-2 py-1 rounded">يوصي بالمنصة</span>' : ''}
                </div>
            </div>
        `;
    }

    // Helper functions
    function getDurationText(duration) {
        const durations = {
            'less-than-1-month': 'أقل من شهر',
            '1-3-months': '1-3 أشهر',
            '3-6-months': '3-6 أشهر',
            '6-12-months': '6-12 شهر',
            'more-than-1-year': 'أكثر من سنة'
        };
        return durations[duration] || duration;
    }

    function getFeatureText(feature) {
        const features = {
            'ease-of-use': 'سهولة الاستخدام',
            'time-saving': 'توفير الوقت',
            'cost-saving': 'توفير التكاليف',
            'transparency': 'الشفافية',
            'support': 'الدعم الفني',
            'reports': 'التقارير',
            'integration': 'التكامل مع الأنظمة'
        };
        return features[feature] || feature;
    }

    function getImprovementText(improvement) {
        const improvements = {
            'user-interface': 'واجهة المستخدم',
            'features': 'الميزات',
            'performance': 'الأداء',
            'support': 'الدعم الفني',
            'pricing': 'الأسعار',
            'mobile-app': 'التطبيق المحمول'
        };
        return improvements[improvement] || improvement;
    }

    // Form submission
    reviewForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const reviewData = {
            id: Date.now(),
            name: formData.get('reviewer-name'),
            company: formData.get('company-name'),
            position: formData.get('position'),
            rating: parseInt(formData.get('rating')),
            title: formData.get('review-title'),
            content: formData.get('review-content'),
            date: new Date().toISOString().split('T')[0],
            bestFeature: formData.get('best-feature'),
            improvementArea: formData.get('improvement-area'),
            recommend: formData.has('recommend'),
            experienceDuration: formData.get('experience-duration')
        };

        // Add to reviews
        currentReviews.unshift(reviewData);
        
        // Reset form
        this.reset();
        updateStarDisplay(0);
        updateRatingText('');
        
        // Refresh display
        displayedCount = 3;
        displayReviews();
        
        // Show success message
        if (typeof HotelerUtils !== 'undefined') {
            HotelerUtils.showNotification('تم إرسال رأيك بنجاح! شكراً لك على مشاركة تجربتك معنا.', 'success');
        } else {
            alert('تم إرسال رأيك بنجاح! شكراً لك على مشاركة تجربتك معنا.');
        }
    });

    // Mobile menu toggle
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    
    if (mobileMenuButton && mobileMenu) {
        mobileMenuButton.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // Initialize display
    displayReviews();
}); 
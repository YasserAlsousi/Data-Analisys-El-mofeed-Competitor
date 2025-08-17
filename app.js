// Educational Platform Presentation App - Fixed Version

class PresentationApp {
    constructor() {
        this.currentSlide = 0;
        this.totalSlides = 10;
        this.charts = {};
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updateSlideCounter();
        this.updateNavigationState();
        this.setupFeatureTabs();
        
        // Initialize charts after a short delay to ensure DOM is ready
        setTimeout(() => {
            this.initializeCharts();
        }, 500);
    }

    setupEventListeners() {
        // Navigation controls - Fixed event binding
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        
        if (prevBtn) {
            prevBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.previousSlide();
            });
        }
        
        if (nextBtn) {
            nextBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.nextSlide();
            });
        }
        
        // Navigation menu items
        document.querySelectorAll('.nav-item').forEach((item, index) => {
            item.addEventListener('click', (e) => {
                e.preventDefault();
                this.goToSlide(index);
            });
        });
        
        // Mobile menu toggle - Fixed implementation
        const navToggle = document.getElementById('navToggle');
        const navMenu = document.getElementById('navMenu');
        
        if (navToggle && navMenu) {
            navToggle.addEventListener('click', (e) => {
                e.preventDefault();
                navMenu.classList.toggle('active');
            });
            
            // Close mobile menu when clicking outside
            document.addEventListener('click', (e) => {
                if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
                    navMenu.classList.remove('active');
                }
            });
        }
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            switch(e.key) {
                case 'ArrowLeft':
                case 'ArrowUp':
                    e.preventDefault();
                    this.previousSlide();
                    break;
                case 'ArrowRight':
                case 'ArrowDown':
                    e.preventDefault();
                    this.nextSlide();
                    break;
                default:
                    if (e.key >= '1' && e.key <= '9') {
                        e.preventDefault();
                        this.goToSlide(parseInt(e.key) - 1);
                    } else if (e.key === '0') {
                        e.preventDefault();
                        this.goToSlide(9);
                    }
            }
        });
    }

    goToSlide(slideIndex) {
        if (slideIndex < 0 || slideIndex >= this.totalSlides) return;
        
        // Hide current slide
        const currentSlideElement = document.getElementById(`slide-${this.currentSlide}`);
        if (currentSlideElement) {
            currentSlideElement.classList.remove('active');
        }
        
        // Update current slide
        this.currentSlide = slideIndex;
        
        // Show new slide
        const newSlideElement = document.getElementById(`slide-${this.currentSlide}`);
        if (newSlideElement) {
            newSlideElement.classList.add('active');
        }
        
        // Update navigation
        this.updateNavigationState();
        this.updateSlideCounter();
        
        // Close mobile menu if open
        const navMenu = document.getElementById('navMenu');
        if (navMenu) {
            navMenu.classList.remove('active');
        }
        
        // Initialize charts for current slide if needed
        setTimeout(() => {
            this.initializeChartsForCurrentSlide();
        }, 300);
        
        // Track slide view
        this.trackSlideView(slideIndex);
    }

    nextSlide() {
        if (this.currentSlide < this.totalSlides - 1) {
            this.goToSlide(this.currentSlide + 1);
        }
    }

    previousSlide() {
        if (this.currentSlide > 0) {
            this.goToSlide(this.currentSlide - 1);
        }
    }

    updateNavigationState() {
        // Update navigation menu active state
        document.querySelectorAll('.nav-item').forEach((item, index) => {
            if (index === this.currentSlide) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
        
        // Update control buttons
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        
        if (prevBtn) {
            prevBtn.disabled = this.currentSlide === 0;
            prevBtn.style.opacity = this.currentSlide === 0 ? '0.5' : '1';
        }
        
        if (nextBtn) {
            nextBtn.disabled = this.currentSlide === this.totalSlides - 1;
            nextBtn.style.opacity = this.currentSlide === this.totalSlides - 1 ? '0.5' : '1';
        }
    }

    updateSlideCounter() {
        const slideCounter = document.getElementById('slideCounter');
        if (slideCounter) {
            slideCounter.textContent = `${this.currentSlide + 1} من ${this.totalSlides}`;
        }
    }

    setupFeatureTabs() {
        // Fixed tab functionality
        const tabButtons = document.querySelectorAll('.tab-btn');
        const tabContents = document.querySelectorAll('.tab-content');
        
        tabButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                const targetTab = button.dataset.tab;
                
                console.log('Tab clicked:', targetTab); // Debug log
                
                // Remove active class from all buttons and contents
                tabButtons.forEach(btn => btn.classList.remove('active'));
                tabContents.forEach(content => {
                    content.classList.remove('active');
                    content.style.display = 'none';
                });
                
                // Add active class to clicked button and corresponding content
                button.classList.add('active');
                const targetContent = document.getElementById(targetTab);
                if (targetContent) {
                    targetContent.classList.add('active');
                    targetContent.style.display = 'block';
                }
                
                console.log('Active tab set to:', targetTab); // Debug log
            });
        });
        
        // Ensure first tab is active by default
        setTimeout(() => {
            const firstTabBtn = document.querySelector('.tab-btn');
            if (firstTabBtn) {
                firstTabBtn.click();
            }
        }, 100);
    }

    initializeCharts() {
        // Wait for Chart.js to load
        if (typeof Chart !== 'undefined') {
            console.log('Chart.js loaded, initializing charts...');
            this.createMarketChart();
            this.createCostChart();
            this.createRevenueChart();
        } else {
            console.log('Chart.js not loaded yet, retrying...');
            setTimeout(() => this.initializeCharts(), 200);
        }
    }

    initializeChartsForCurrentSlide() {
        console.log('Initializing charts for slide:', this.currentSlide);
        
        switch (this.currentSlide) {
            case 1: // Market slide
                if (!this.charts.market) {
                    this.createMarketChart();
                }
                break;
            case 6: // Cost slide
                if (!this.charts.cost) {
                    this.createCostChart();
                }
                break;
            case 7: // Revenue slide
                if (!this.charts.revenue) {
                    this.createRevenueChart();
                }
                break;
        }
    }

    createMarketChart() {
        const ctx = document.getElementById('marketChart');
        if (!ctx) {
            console.log('Market chart canvas not found');
            return;
        }

        const chartContext = ctx.getContext('2d');
        
        if (this.charts.market) {
            this.charts.market.destroy();
        }

        try {
            this.charts.market = new Chart(chartContext, {
                type: 'line',
                data: {
                    labels: ['2024', '2025', '2026', '2027', '2028'],
                    datasets: [{
                        label: 'حجم السوق (مليار ريال)',
                        data: [2.5, 2.9, 3.3, 3.8, 4.4],
                        borderColor: '#1FB8CD',
                        backgroundColor: 'rgba(31, 184, 205, 0.1)',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4,
                        pointBackgroundColor: '#1FB8CD',
                        pointBorderColor: '#ffffff',
                        pointBorderWidth: 2,
                        pointRadius: 6
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            display: true,
                            labels: {
                                font: {
                                    family: 'FKGroteskNeue',
                                    size: 14
                                },
                                color: '#626c71'
                            }
                        },
                        tooltip: {
                            backgroundColor: 'rgba(255, 255, 255, 0.95)',
                            titleColor: '#134252',
                            bodyColor: '#626c71',
                            borderColor: '#1FB8CD',
                            borderWidth: 1
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            grid: {
                                color: 'rgba(98, 108, 113, 0.1)'
                            },
                            ticks: {
                                color: '#626c71'
                            }
                        },
                        x: {
                            grid: {
                                color: 'rgba(98, 108, 113, 0.1)'
                            },
                            ticks: {
                                color: '#626c71'
                            }
                        }
                    }
                }
            });
            console.log('Market chart created successfully');
        } catch (error) {
            console.error('Error creating market chart:', error);
        }
    }

    createCostChart() {
        const ctx = document.getElementById('costChart');
        if (!ctx) {
            console.log('Cost chart canvas not found');
            return;
        }

        const chartContext = ctx.getContext('2d');
        
        if (this.charts.cost) {
            this.charts.cost.destroy();
        }

        try {
            this.charts.cost = new Chart(chartContext, {
                type: 'doughnut',
                data: {
                    labels: ['تكاليف التطوير (280K)', 'البنية التحتية (47K)', 'تكاليف إضافية (53K)'],
                    datasets: [{
                        data: [280000, 47000, 53000],
                        backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C'],
                        borderColor: ['#ffffff', '#ffffff', '#ffffff'],
                        borderWidth: 3
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            position: 'bottom',
                            labels: {
                                padding: 20,
                                font: {
                                    family: 'FKGroteskNeue',
                                    size: 12
                                },
                                color: '#626c71',
                                usePointStyle: true,
                                pointStyle: 'circle'
                            }
                        },
                        tooltip: {
                            backgroundColor: 'rgba(255, 255, 255, 0.95)',
                            titleColor: '#134252',
                            bodyColor: '#626c71',
                            borderColor: '#1FB8CD',
                            borderWidth: 1,
                            callbacks: {
                                label: function(context) {
                                    const value = context.parsed;
                                    const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                    const percentage = ((value / total) * 100).toFixed(1);
                                    return `${context.label}: ${value.toLocaleString()} ريال (${percentage}%)`;
                                }
                            }
                        }
                    },
                    cutout: '60%'
                }
            });
            console.log('Cost chart created successfully');
        } catch (error) {
            console.error('Error creating cost chart:', error);
        }
    }

    createRevenueChart() {
        const ctx = document.getElementById('revenueChart');
        if (!ctx) {
            console.log('Revenue chart canvas not found');
            return;
        }

        const chartContext = ctx.getContext('2d');
        
        if (this.charts.revenue) {
            this.charts.revenue.destroy();
        }

        try {
            this.charts.revenue = new Chart(chartContext, {
                type: 'bar',
                data: {
                    labels: ['السنة الأولى', 'السنة الثانية', 'السنة الثالثة'],
                    datasets: [
                        {
                            label: 'عدد المشتركين',
                            data: [2000, 8000, 15000],
                            backgroundColor: '#FFC185',
                            borderColor: '#DB9441',
                            borderWidth: 2,
                            yAxisID: 'y1'
                        },
                        {
                            label: 'الإيرادات (مليون ريال)',
                            data: [1.8, 7.2, 13.5],
                            backgroundColor: '#1FB8CD',
                            borderColor: '#1DA5B8',
                            borderWidth: 2,
                            yAxisID: 'y'
                        }
                    ]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    interaction: {
                        mode: 'index',
                        intersect: false
                    },
                    plugins: {
                        legend: {
                            display: true,
                            position: 'top',
                            labels: {
                                padding: 20,
                                font: {
                                    family: 'FKGroteskNeue',
                                    size: 14
                                },
                                color: '#626c71',
                                usePointStyle: true
                            }
                        },
                        tooltip: {
                            backgroundColor: 'rgba(255, 255, 255, 0.95)',
                            titleColor: '#134252',
                            bodyColor: '#626c71',
                            borderColor: '#1FB8CD',
                            borderWidth: 1
                        }
                    },
                    scales: {
                        x: {
                            grid: {
                                color: 'rgba(98, 108, 113, 0.1)'
                            },
                            ticks: {
                                color: '#626c71'
                            }
                        },
                        y: {
                            type: 'linear',
                            display: true,
                            position: 'left',
                            beginAtZero: true,
                            title: {
                                display: true,
                                text: 'الإيرادات (مليون ريال)',
                                color: '#1FB8CD',
                                font: {
                                    family: 'FKGroteskNeue',
                                    size: 12
                                }
                            },
                            grid: {
                                color: 'rgba(98, 108, 113, 0.1)'
                            },
                            ticks: {
                                color: '#1FB8CD'
                            }
                        },
                        y1: {
                            type: 'linear',
                            display: true,
                            position: 'right',
                            beginAtZero: true,
                            title: {
                                display: true,
                                text: 'عدد المشتركين',
                                color: '#FFC185',
                                font: {
                                    family: 'FKGroteskNeue',
                                    size: 12
                                }
                            },
                            grid: {
                                drawOnChartArea: false,
                            },
                            ticks: {
                                color: '#FFC185'
                            }
                        }
                    }
                }
            });
            console.log('Revenue chart created successfully');
        } catch (error) {
            console.error('Error creating revenue chart:', error);
        }
    }

    // Touch/swipe support for mobile
    setupTouchControls() {
        let startX = 0;
        let startY = 0;
        let isSwipe = false;
        
        document.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
            isSwipe = false;
        }, { passive: true });
        
        document.addEventListener('touchmove', (e) => {
            const currentX = e.touches[0].clientX;
            const currentY = e.touches[0].clientY;
            
            const deltaX = Math.abs(currentX - startX);
            const deltaY = Math.abs(currentY - startY);
            
            if (deltaX > 10 || deltaY > 10) {
                isSwipe = true;
            }
        }, { passive: true });
        
        document.addEventListener('touchend', (e) => {
            if (!isSwipe) return;
            
            const endX = e.changedTouches[0].clientX;
            const endY = e.changedTouches[0].clientY;
            
            const deltaX = endX - startX;
            const deltaY = endY - startY;
            
            // Check if it's a horizontal swipe (not vertical scroll)
            if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
                e.preventDefault();
                if (deltaX > 0) {
                    this.previousSlide(); // Swipe right (RTL: previous)
                } else {
                    this.nextSlide(); // Swipe left (RTL: next)
                }
            }
        });
    }

    // Utility methods
    trackSlideView(slideIndex) {
        const titles = [
            'الترحيب والعنوان',
            'نظرة على السوق',
            'تحليل المنافسة',
            'المواصفات التقنية',
            'الميزات والخدمات',
            'خطة التطوير',
            'التكلفة المفصلة',
            'توقعات الإيرادات',
            'المخاطر والتحديات',
            'الخلاصة والدعوة للعمل'
        ];
        
        console.log(`عرض الشريحة ${slideIndex + 1}: ${titles[slideIndex] || 'Unknown Slide'}`);
    }

    // Auto-presentation mode
    startAutoPresentation(interval = 15000) {
        this.stopAutoPresentation(); // Clear any existing interval
        
        this.autoInterval = setInterval(() => {
            if (this.currentSlide < this.totalSlides - 1) {
                this.nextSlide();
            } else {
                this.goToSlide(0); // Loop back to start
            }
        }, interval);
        
        console.log('تم بدء العرض التلقائي');
    }

    stopAutoPresentation() {
        if (this.autoInterval) {
            clearInterval(this.autoInterval);
            this.autoInterval = null;
            console.log('تم إيقاف العرض التلقائي');
        }
    }

    // Export functionality
    exportToPDF() {
        window.print();
    }

    // Presentation mode
    enterFullScreen() {
        const elem = document.documentElement;
        if (elem.requestFullscreen) {
            elem.requestFullscreen();
        } else if (elem.webkitRequestFullscreen) {
            elem.webkitRequestFullscreen();
        } else if (elem.msRequestFullscreen) {
            elem.msRequestFullscreen();
        }
    }

    exitFullScreen() {
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        } else if (document.msExitFullscreen) {
            document.msExitFullscreen();
        }
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing presentation app...');
    
    const app = new PresentationApp();
    
    // Setup touch controls for mobile
    app.setupTouchControls();
    
    // Add keyboard shortcut hints for desktop users
    if (window.innerWidth > 768) {
        console.log('اختصارات لوحة المفاتيح: أسهم التنقل، 1-9 للانتقال المباشر، 0 للشريحة العاشرة');
    }
    
    // Add resize handler for responsive charts
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            Object.values(app.charts).forEach(chart => {
                if (chart && typeof chart.resize === 'function') {
                    try {
                        chart.resize();
                    } catch (error) {
                        console.error('Error resizing chart:', error);
                    }
                }
            });
        }, 250);
    });
    
    // Global app reference for debugging
    window.presentationApp = app;
    
    console.log('تم تحميل تطبيق العرض التقديمي بنجاح');
});

// Export for potential external use
window.PresentationApp = PresentationApp;
(function() {
    'use strict';

    // ----- Service Data with actual URLs and images -----
    const etmServices = {
        visa: {
            title: "Streamline your visa application process",
            ctaText: "Apply for Visa →",
            points: [
                "Expert guidance through complex visa requirements",
                "Document verification and preparation assistance",
                "Fast-track processing for urgent travel needs",
                "Real-time application status tracking",
                "Comprehensive support for all visa categories"
            ],
            mainLink: "../services/visa/visa.html",
            // Images instead of panels
            images: [
                { src: "assets/img/holidaypackages/f5.png", alt: "Visa application dashboard" },
              
            ],
            // panels property can be removed or kept for reference
        },
        travel: {
            title: "Complete travel documentation made simple",
            ctaText: "Explore Travel Services →",
            hasSubNav: true,
            mainLink: "../services/travel-documentation/traveldoc.html",
            subServices: {
                flights: {
                    title: "Flight Bookings",
                    description: "Find and book flights to destinations worldwide with competitive prices and flexible options.",
                    features: [" ✓ Compare multiple airlines", "✓ Flexible date search", " ✓ Seat selection", " ✓ Instant confirmation"],
                    bookLink: "../services/travel-documentation/flight.html",
                    learnLink: "../services/travel-documentation/traveldoc.html"
                },
                hotels: {
                    title: "Hotel Reservations",
                    description: "Discover and book accommodations ranging from budget-friendly to luxury stays.",
                    features: ["✓ Verified reviews", "✓ Price match guarantee", "✓ Free cancellation", "✓ Exclusive deals"],
                    bookLink: "../services/travel-documentation/hotel.html",
                    learnLink: "../services/travel-documentation/traveldoc.html"
                },
                insurance: {
                    title: "Travel Insurance",
                    description: "Protect your journey with comprehensive coverage for medical emergencies and trip cancellations.",
                    features: ["✓ Medical coverage", "✓ Trip cancellation", "✓ Baggage protection", "✓ 24/7 assistance"],
                    bookLink: "../services/travel-documentation/insurance.html",
                    learnLink: "../services/travel-documentation/traveldoc.html"
                }
            },
            images: [
                { src: "assets/img/holidaypackages/visa3.png", alt: "Travel booking interface" },
                
            ]
        },
        holiday: {
            title: "Discover unforgettable holiday experiences",
            ctaText: "View Holiday Packages →",
            points: [
                "Curated packages for every travel style",
                "Exclusive deals on popular destinations",
                "Customizable itineraries with local experiences",
                "All-inclusive pricing with no hidden costs",
                "Expert travel guides and 24/7 concierge service"
            ],
            mainLink: "../services/holidayPackages/holiday.html",
            images: [
                { src: "assets/img/holidaypackages/ca2.jpg", alt: "Event planning dashboard" },

            ]
        },
        events: {
            title: "Celebrate life’s special moments with us",
            ctaText: "Plan Your Event →",
            points: [
                "Tailored event planning for birthdays, anniversaries & private parties",
                "Exclusive venue selection & thematic decor",
                "Catering, entertainment & photography coordination",
                "Stress‑free execution with dedicated event manager",
                "Custom packages for destination celebrations"
            ],
            mainLink: "../services/events/events.html",
            images: [
                { src: "assets/img/holidaypackages/wed2.jpg", alt: "Event planning dashboard" },
            ]
        }
    };

    const etmServiceKeys = ['visa', 'travel', 'holiday', 'events'];
    let etmCurrentIndex = 0;
    let etmCurrentSubIndex = 0;
    let etmAutoPlayTimer;
    let etmSubAutoPlayTimer;
    const AUTO_DELAY = 5000;

    // New helper: render images for the visual mockup
    function etmRenderImages(images) {
        if (!images || images.length === 0) return '';
        return images.map(img => `
            <div class="image-item">
                <img src="${img.src}" alt="${img.alt}" loading="lazy">
            </div>
        `).join('');
    }

    // Render sub‑service detail (for Travel) – with real links
    function etmRenderSubService(subService) {
        return `
            <div class="service-detail">
                <h3>${subService.title}</h3>
                <p>${subService.description}</p>
                <div class="feature-list">
                    ${subService.features.map(f => `<div class="feature-item">${f}</div>`).join('')}
                </div>
                <div class="action-buttons">
                    <a href="${subService.bookLink}" class="btn btn-primary">Book Now</a>
                    <a href="${subService.learnLink}" class="btn btn-secondary">Learn More</a>
                </div>
            </div>
        `;
    }

    // Main render function
    function etmRenderContent(serviceKey, skipFade = false) {
        const service = etmServices[serviceKey];
        const contentDiv = document.getElementById('etmContentArea');
        if (!contentDiv) return;

        if (!skipFade) contentDiv.style.opacity = '0';

        setTimeout(() => {
            let html = '';
            if (service.hasSubNav) {
                const subKeys = Object.keys(service.subServices);
                const firstSubKey = subKeys[0];
                html = `
                    <div class="content-wrapper">
                        <div class="text-content">
                            <h2>${service.title}</h2>
                            <div class="sub-navigation">
                                ${subKeys.map((key, idx) => `
                                    <button class="sub-nav-btn ${idx === 0 ? 'active' : ''}" data-sub="${key}">
                                        ${key === 'flights' ? '✈️' : key === 'hotels' ? '🏨' : '🛡️'} 
                                        ${service.subServices[key].title}
                                    </button>
                                `).join('')}
                            </div>
                            <div id="etmSubServiceContent">
                                ${etmRenderSubService(service.subServices[firstSubKey])}
                            </div>
                            <a href="${service.mainLink}" class="cta-link">${service.ctaText}</a>
                        </div>
                        <div class="visual-content">
                            <div class="blob-bg"></div>
                            <div class="interface-mockup">
                                ${etmRenderImages(service.images)}
                            </div>
                        </div>
                    </div>
                `;
            } else {
                html = `
                    <div class="content-wrapper">
                        <div class="text-content">
                            <h2>${service.title}</h2>
                            <ul>
                                ${service.points.map(p => `<li>${p}</li>`).join('')}
                            </ul>
                            <a href="${service.mainLink}" class="cta-link">${service.ctaText}</a>
                        </div>
                        <div class="visual-content">
                            <div class="blob-bg"></div>
                            <div class="interface-mockup">
                                ${etmRenderImages(service.images)}
                            </div>
                        </div>
                    </div>
                `;
            }
            contentDiv.innerHTML = html;
            contentDiv.style.opacity = '1';

            if (service.hasSubNav) {
                etmBindSubNav(serviceKey);
                etmStartSubAutoPlay(serviceKey);
            }
        }, skipFade ? 0 : 300);
    }

    // Bind sub‑navigation buttons (unchanged)
    function etmBindSubNav(serviceKey) {
        const service = etmServices[serviceKey];
        const btns = document.querySelectorAll('.etm-service-showcase .sub-nav-btn');
        btns.forEach(btn => {
            btn.removeEventListener('click', etmSubNavHandler);
            btn.addEventListener('click', etmSubNavHandler);
        });

        function etmSubNavHandler(e) {
            clearInterval(etmSubAutoPlayTimer);
            const subKey = e.currentTarget.dataset.sub;
            const subKeys = Object.keys(service.subServices);
            etmCurrentSubIndex = subKeys.indexOf(subKey);
            etmSwitchSubService(serviceKey, subKey);
            etmStartSubAutoPlay(serviceKey);
        }
    }

    function etmSwitchSubService(serviceKey, subKey) {
        const service = etmServices[serviceKey];
        document.querySelectorAll('.etm-service-showcase .sub-nav-btn').forEach(b => b.classList.remove('active'));
        const activeBtn = document.querySelector(`.etm-service-showcase .sub-nav-btn[data-sub="${subKey}"]`);
        if (activeBtn) activeBtn.classList.add('active');
        const subContent = document.getElementById('etmSubServiceContent');
        if (subContent) {
            subContent.style.opacity = '0';
            setTimeout(() => {
                subContent.innerHTML = etmRenderSubService(service.subServices[subKey]);
                subContent.style.opacity = '1';
            }, 200);
        }
    }

    function etmStartSubAutoPlay(serviceKey) {
        clearInterval(etmSubAutoPlayTimer);
        const service = etmServices[serviceKey];
        const subKeys = Object.keys(service.subServices);
        etmSubAutoPlayTimer = setInterval(() => {
            etmCurrentSubIndex = (etmCurrentSubIndex + 1) % subKeys.length;
            if (etmCurrentSubIndex === 0) {
                clearInterval(etmSubAutoPlayTimer);
                setTimeout(() => { etmNextService(); }, AUTO_DELAY);
            } else {
                etmSwitchSubService(serviceKey, subKeys[etmCurrentSubIndex]);
            }
        }, AUTO_DELAY);
    }

    // Switch main service
    function etmSwitchService(index) {
        clearInterval(etmAutoPlayTimer);
        clearInterval(etmSubAutoPlayTimer);
        etmCurrentIndex = index;
        etmCurrentSubIndex = 0;
        const serviceKey = etmServiceKeys[index];

        document.querySelectorAll('.etm-service-showcase .tab').forEach(t => t.classList.remove('active'));
        const activeTab = document.querySelector(`.etm-service-showcase .tab[data-tab="${serviceKey}"]`);
        if (activeTab) activeTab.classList.add('active');

        const progress = ((index + 1) / etmServiceKeys.length) * 100;
        const bar = document.getElementById('etmProgressBar');
        if (bar) bar.style.width = progress + '%';

        etmRenderContent(serviceKey);
    }

    function etmNextService() {
        etmCurrentIndex = (etmCurrentIndex + 1) % etmServiceKeys.length;
        etmSwitchService(etmCurrentIndex);
        etmStartAutoPlay();
    }

    function etmStartAutoPlay() {
        clearInterval(etmAutoPlayTimer);
        etmAutoPlayTimer = setInterval(() => {
            const currentKey = etmServiceKeys[etmCurrentIndex];
            if (etmServices[currentKey].hasSubNav) {
                // handled by sub‑auto‑play
            } else {
                etmNextService();
            }
        }, AUTO_DELAY);
    }

    // Initialise
    function etmInit() {
        const wrapper = document.querySelector('.etm-service-showcase');
        if (!wrapper) return;
        wrapper.querySelectorAll('.tab').forEach(tab => {
            tab.addEventListener('click', function(e) {
                e.preventDefault();
                clearInterval(etmAutoPlayTimer);
                clearInterval(etmSubAutoPlayTimer);
                const index = etmServiceKeys.indexOf(this.dataset.tab);
                if (index !== -1) {
                    etmSwitchService(index);
                    etmStartAutoPlay();
                }
            });
        });
        etmSwitchService(0);
        etmStartAutoPlay();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', etmInit);
    } else {
        etmInit();
    }
})();
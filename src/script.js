// ==========================================
// Initialize AOS (Animate On Scroll)
// ==========================================
AOS.init({
    duration: 800,
    once: true,
    offset: 100
});

// ==========================================
// Data Arrays
// ==========================================
const reasons = [
    {
        icon: '🏝️',
        title: 'Stunning Scenery',
        description: 'Crystal clear waters and pristine white sand beaches',
        image: 'https://images.unsplash.com/photo-1684214536027-dddc53dd5efa?w=600',
        gradient: 'linear-gradient(to right, #22d3ee, #3b82f6)'
    },
    {
        icon: '🏨',
        title: 'Luxury Villas & Resorts',
        description: 'Overwater bungalows and beachfront luxury',
        image: 'https://images.unsplash.com/photo-1601701119533-fde20cecbf4e?w=600',
        gradient: 'linear-gradient(to right, #a855f7, #ec4899)'
    },
    {
        icon: '🐠',
        title: 'Marine Adventures',
        description: 'Vibrant coral reefs and tropical marine life',
        image: 'https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?w=600',
        gradient: 'linear-gradient(to right, #34d399, #14b8a6)'
    },
    {
        icon: '🏄‍♂️',
        title: 'Water Sports',
        description: 'Jet skiing, parasailing, and surfing',
        image: 'https://images.unsplash.com/photo-1619382677319-1286c1233622?w=600',
        gradient: 'linear-gradient(to right, #fb923c, #ef4444)'
    },
    {
        icon: '🌌',
        title: 'Bioluminescent Beaches',
        description: 'Magical glowing waters at night',
        image: 'https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?w=600',
        gradient: 'linear-gradient(to right, #818cf8, #a855f7)'
    },
    {
        icon: '🍽️',
        title: 'Culinary Experiences',
        description: 'Fresh seafood and tropical cuisine',
        image: 'https://images.unsplash.com/photo-1639415150124-07aac77d812a?w=600',
        gradient: 'linear-gradient(to right, #facc15, #f97316)'
    },
    {
        icon: '💑',
        title: 'Romantic Escapes',
        description: 'Perfect honeymoon destination',
        image: 'https://images.unsplash.com/photo-1648538923547-074724ca7a18?w=600',
        gradient: 'linear-gradient(to right, #f472b6, #fb7185)'
    },
    {
        icon: '🧘',
        title: 'Relaxation & Wellness',
        description: 'Spa treatments and yoga sessions',
        image: 'https://images.unsplash.com/photo-1639415150124-07aac77d812a?w=600',
        gradient: 'linear-gradient(to right, #34d399, #06b6d4)'
    },
    {
        icon: '🎭',
        title: 'Local Culture',
        description: 'Traditional music and dance',
        image: 'https://images.unsplash.com/photo-1720238281730-6247b6d51a3b?w=600',
        gradient: 'linear-gradient(to right, #a78bfa, #6366f1)'
    },
    {
        icon: '🌱',
        title: 'Eco-Friendly Tourism',
        description: 'Sustainable and responsible travel',
        image: 'https://images.unsplash.com/photo-1666845523040-16642a476b49?w=600',
        gradient: 'linear-gradient(to right, #84cc16, #22c55e)'
    }
];

const experiences = [
    {
        icon: '🤿',
        title: 'Snorkeling',
        description: 'Explore vibrant coral reefs teeming with tropical fish',
        image: 'https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?w=600',
        price: 'From $85',
        gradient: 'linear-gradient(to right, #3b82f6, #06b6d4)'
    },
    {
        icon: '🐢',
        title: 'Diving',
        description: 'Dive deep into crystal waters with manta rays and whale sharks',
        image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600',
        price: 'From $120',
        gradient: 'linear-gradient(to right, #14b8a6, #10b981)'
    },
    {
        icon: '🏄‍♀️',
        title: 'Water Sports',
        description: 'Jet skiing, windsurfing, and parasailing adventures',
        image: 'https://images.unsplash.com/photo-1619382677319-1286c1233622?w=600',
        price: 'From $150',
        gradient: 'linear-gradient(to right, #f97316, #ec4899)'
    },
    {
        icon: '💆‍♀️',
        title: 'Spa & Wellness',
        description: 'Rejuvenating treatments in overwater spa pavilions',
        image: 'https://images.unsplash.com/photo-1639415150124-07aac77d812a?w=600',
        price: 'From $200',
        gradient: 'linear-gradient(to right, #a855f7, #ec4899)'
    },
    {
        icon: '🚤',
        title: 'Island Hopping',
        description: 'Discover pristine islands and hidden lagoons',
        image: 'https://images.unsplash.com/photo-1666845523040-16642a476b49?w=600',
        price: 'From $180',
        gradient: 'linear-gradient(to right, #06b6d4, #3b82f6)'
    },
    {
        icon: '🎶',
        title: 'Local Culture',
        description: 'Traditional music, dance, and cultural experiences',
        image: 'https://images.unsplash.com/photo-1720238281730-6247b6d51a3b?w=600',
        price: 'From $65',
        gradient: 'linear-gradient(to right, #eab308, #f97316)'
    }
];

const accommodations = [
    {
        name: 'Soneva Jani',
        type: 'Overwater Villas',
        image: 'https://images.unsplash.com/photo-1620483829646-8fb1d8162108?w=600',
        rating: 4.9,
        price: '$2,500',
        location: 'Noonu Atoll',
        guests: '8 guests',
        features: ['Private Pool', 'Butler Service', 'Observatory'],
        description: 'Luxurious overwater villas with retractable roofs for stargazing',
        gradient: 'linear-gradient(to right, #3b82f6, #06b6d4)',
        badge: 'Most Popular'
    },
    {
        name: 'Conrad Maldives',
        type: 'Private Islands',
        image: 'https://images.unsplash.com/photo-1601701119533-fde20cecbf4e?w=600',
        rating: 4.8,
        price: '$1,800',
        location: 'South Ari Atoll',
        guests: '6 guests',
        features: ['Private Beach', 'Spa', 'Diving Center'],
        description: 'Twin-island resort with underwater dining',
        gradient: 'linear-gradient(to right, #a855f7, #ec4899)',
        badge: 'Luxury'
    },
    {
        name: 'COMO Cocoa Island',
        type: 'Eco-Friendly',
        image: 'https://images.unsplash.com/photo-1666845523040-16642a476b49?w=600',
        rating: 4.7,
        price: '$1,200',
        location: 'South Malé Atoll',
        guests: '4 guests',
        features: ['Eco-Luxury', 'Yoga', 'Snorkeling'],
        description: 'Sustainable luxury with dhoni-inspired suites',
        gradient: 'linear-gradient(to right, #22c55e, #14b8a6)',
        badge: 'Eco-Friendly'
    },
    {
        name: 'St. Regis Maldives',
        type: 'Luxury Resorts',
        image: 'https://images.unsplash.com/photo-1639415150124-07aac77d812a?w=600',
        rating: 4.9,
        price: '$3,200',
        location: 'Vommuli Island',
        guests: '10 guests',
        features: ['Butler Service', 'Private Jet', 'Michelin Dining'],
        description: 'Ultra-luxury resort with bespoke experiences',
        gradient: 'linear-gradient(to right, #f97316, #ef4444)',
        badge: 'Ultra Luxury'
    },
    {
        name: 'Anantara Kihavah',
        type: 'Overwater Villas',
        image: 'https://images.unsplash.com/photo-1684214536027-dddc53dd5efa?w=600',
        rating: 4.8,
        price: '$2,000',
        location: 'Baa Atoll',
        guests: '6 guests',
        features: ['Glass Floor', 'Sea.Fire.Salt.Sky', 'Manta Rays'],
        description: 'UNESCO Biosphere Reserve location with world-class dining',
        gradient: 'linear-gradient(to right, #06b6d4, #3b82f6)',
        badge: 'Award Winner'
    },
    {
        name: 'Gili Lankanfushi',
        type: 'Eco-Friendly',
        image: 'https://images.unsplash.com/photo-1648538923547-074724ca7a18?w=600',
        rating: 4.7,
        price: '$1,500',
        location: 'North Malé Atoll',
        guests: '8 guests',
        features: ['No Shoes No News', 'Sustainable', 'Crusoe Residences'],
        description: 'Rustic luxury with no-shoes policy and eco-consciousness',
        gradient: 'linear-gradient(to right, #10b981, #22c55e)',
        badge: 'Sustainable'
    }
];

const galleryImages = [
    { src: 'https://images.unsplash.com/photo-1620483829646-8fb1d8162108?w=800', title: 'Sunset Paradise', span: 'span-2x2' },
    { src: 'https://images.unsplash.com/photo-1684214536027-dddc53dd5efa?w=800', title: 'Turquoise Dreams', span: 'span-1x1' },
    { src: 'https://images.unsplash.com/photo-1544551763-77ef2d0cfc6c?w=800', title: 'Marine Wonderland', span: 'span-1x1' },
    { src: 'https://images.unsplash.com/photo-1648538923547-074724ca7a18?w=800', title: 'Romance & Love', span: 'span-1x2' },
    { src: 'https://images.unsplash.com/photo-1601701119533-fde20cecbf4e?w=800', title: 'Ultimate Luxury', span: 'span-2x1' },
    { src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800', title: 'Vibrant Reefs', span: 'span-1x1' },
    { src: 'https://images.unsplash.com/photo-1666845523040-16642a476b49?w=800', title: 'Island Adventures', span: 'span-1x1' },
    { src: 'https://images.unsplash.com/photo-1639415150124-07aac77d812a?w=800', title: 'Serene Wellness', span: 'span-2x1' }
];

const testimonials = [
    {
        name: 'Sarah & Michael Johnson',
        location: 'New York, USA',
        rating: 5,
        text: 'Our honeymoon in the Maldives was absolutely magical! The overwater villa, the crystal-clear waters, and the incredible service made it the trip of a lifetime.',
        avatar: '💑',
        trip: 'Honeymoon • 7 days',
        highlight: 'Overwater Villa',
        gradient: 'linear-gradient(to right, #f472b6, #fb7185)'
    },
    {
        name: 'David Chen',
        location: 'Singapore',
        rating: 5,
        text: 'The diving experience was phenomenal! Swimming with manta rays and whale sharks was a dream come true. The marine biodiversity is unbelievable.',
        avatar: '🤿',
        trip: 'Solo Adventure • 10 days',
        highlight: 'Diving Experience',
        gradient: 'linear-gradient(to right, #3b82f6, #06b6d4)'
    },
    {
        name: 'Emma Thompson',
        location: 'London, UK',
        rating: 5,
        text: 'Pure paradise! The spa treatments, the private beach, and the sunset views from our villa were incredible. Already planning our next visit!',
        avatar: '🧘‍♀️',
        trip: 'Wellness Retreat • 5 days',
        highlight: 'Spa & Wellness',
        gradient: 'linear-gradient(to right, #34d399, #14b8a6)'
    },
    {
        name: 'The Rodriguez Family',
        location: 'Madrid, Spain',
        rating: 5,
        text: 'Perfect family vacation! The kids loved snorkeling and the dolphin excursions. The resort staff was amazing with children. Unforgettable memories!',
        avatar: '👨‍👩‍👧‍👦',
        trip: 'Family Vacation • 8 days',
        highlight: 'Family Activities',
        gradient: 'linear-gradient(to right, #fb923c, #facc15)'
    },
    {
        name: 'Lisa Park',
        location: 'Seoul, South Korea',
        rating: 5,
        text: 'The bioluminescent beach at night was absolutely breathtaking! Like swimming in a sea of stars. The photography opportunities were endless.',
        avatar: '📸',
        trip: 'Photography Tour • 6 days',
        highlight: 'Bioluminescent Beach',
        gradient: 'linear-gradient(to right, #a78bfa, #6366f1)'
    },
    {
        name: 'James & Patricia Wilson',
        location: 'Sydney, Australia',
        rating: 5,
        text: 'Celebrated our 25th anniversary here and it exceeded all expectations. The private island experience and the underwater restaurant were phenomenal!',
        avatar: '💍',
        trip: 'Anniversary • 9 days',
        highlight: 'Private Island',
        gradient: 'linear-gradient(to right, #a78bfa, #a855f7)'
    }
];

const packages = [
    {
        id: 'luxury',
        title: 'Luxury Escape',
        price: '$4,999',
        duration: '7 days',
        icon: '✨',
        features: ['Overwater Villa', 'Private Butler', 'Seaplane Transfers', 'Michelin Dining'],
        gradient: 'linear-gradient(to right, #a855f7, #ec4899)',
        popular: true
    },
    {
        id: 'honeymoon',
        title: 'Romantic Honeymoon',
        price: '$3,499',
        duration: '6 days',
        icon: '💑',
        features: ['Couples Villa', 'Spa Treatments', 'Sunset Cruise', 'Private Dinners'],
        gradient: 'linear-gradient(to right, #ec4899, #fb7185)',
        popular: false
    },
    {
        id: 'adventure',
        title: 'Family Adventure',
        price: '$2,999',
        duration: '8 days',
        icon: '👨‍👩‍👧‍👦',
        features: ['Family Villas', 'Kids Club', 'Dolphin Tours', 'Snorkeling Gear'],
        gradient: 'linear-gradient(to right, #f97316, #facc15)',
        popular: false
    }
];

// ==========================================
// Floating Icons Animation
// ==========================================
function createFloatingIcons() {
    const container = $('.floating-icons-container');
    const icons = ['🌺', '🐠', '🌴', '🏝️', '🐬', '🍹', '🌊', '⭐'];
    
    icons.forEach((icon, index) => {
        const x = (Math.random() * 90) + '%';
        const y = (Math.random() * 90) + '%';
        const delay = index * 0.5;
        
        const iconEl = $('<div>')
            .addClass('floating-icon')
            .text(icon)
            .css({
                left: x,
                top: y,
                animationDelay: `${delay}s`
            });
        
        container.append(iconEl);
    });
}

// ==========================================
// Load Why Maldives Section
// ==========================================
function loadReasons() {
    const grid = $('#reasons-grid');
    
    reasons.forEach((reason, index) => {
        const card = $(`
            <div class="col-md-6 col-lg-4 col-xl-3" data-aos="fade-up" data-aos-delay="${index * 100}">
                <div class="card reason-card rounded-4">
                    <div class="reason-img-wrapper">
                        <img src="${reason.image}" alt="${reason.title}" class="reason-img">
                        <div class="reason-overlay" style="background: ${reason.gradient}"></div>
                        <div class="reason-icon-badge">${reason.icon}</div>
                    </div>
                    <div class="card-body p-4">
                        <h3 class="h5 mb-2">${reason.title}</h3>
                        <p class="text-muted mb-0">${reason.description}</p>
                    </div>
                </div>
            </div>
        `);
        
        grid.append(card);
    });
}

// ==========================================
// Load Experiences Section
// ==========================================
let currentExpIndex = 0;

function loadExperiences() {
    const carousel = $('#experiences-carousel');
    const dotsContainer = $('#exp-dots');
    
    experiences.forEach((exp, index) => {
        const card = $(`
            <div class="experience-card">
                <div class="experience-img-wrapper">
                    <img src="${exp.image}" alt="${exp.title}" class="experience-img">
                    <div class="reason-overlay" style="background: ${exp.gradient}"></div>
                    <div class="reason-icon-badge" style="left: 1rem; right: auto;">${exp.icon}</div>
                    <div class="experience-price">${exp.price}</div>
                </div>
                <div class="p-4">
                    <h3 class="h4 mb-3">${exp.title}</h3>
                    <p class="text-muted mb-4">${exp.description}</p>
                    <button class="btn btn-gradient w-100">Book Experience</button>
                </div>
            </div>
        `);
        
        carousel.append(card);
        
        const dot = $('<button>').addClass('carousel-dot').attr('data-index', index);
        if (index === 0) dot.addClass('active');
        dotsContainer.append(dot);
    });
    
    // Carousel navigation
    $('#exp-prev').on('click', () => {
        currentExpIndex = Math.max(0, currentExpIndex - 1);
        updateCarousel();
    });
    
    $('#exp-next').on('click', () => {
        const maxIndex = Math.max(0, experiences.length - 3);
        currentExpIndex = Math.min(maxIndex, currentExpIndex + 1);
        updateCarousel();
    });
    
    $('.carousel-dot').on('click', function() {
        currentExpIndex = parseInt($(this).attr('data-index'));
        updateCarousel();
    });
}

function updateCarousel() {
    const scrollAmount = currentExpIndex * 400;
    $('#experiences-carousel').animate({ scrollLeft: scrollAmount }, 300);
    
    $('.carousel-dot').removeClass('active');
    $(`.carousel-dot[data-index="${currentExpIndex}"]`).addClass('active');
}

// ==========================================
// Load Accommodations Section
// ==========================================
let currentFilter = 'All';

function loadAccommodations() {
    renderAccommodations();
    
    $('.filter-btn').on('click', function() {
        $('.filter-btn').removeClass('active');
        $(this).addClass('active');
        currentFilter = $(this).attr('data-filter');
        renderAccommodations();
    });
}

function renderAccommodations() {
    const grid = $('#accommodations-grid');
    grid.empty();
    
    const filtered = currentFilter === 'All' 
        ? accommodations 
        : accommodations.filter(acc => acc.type === currentFilter);
    
    filtered.forEach((acc, index) => {
        const card = $(`
            <div class="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay="${index * 100}">
                <div class="card accommodation-card rounded-4">
                    <div class="accommodation-img-wrapper">
                        <img src="${acc.image}" alt="${acc.name}" class="accommodation-img">
                        <div class="reason-overlay" style="background: ${acc.gradient}"></div>
                        <div class="accommodation-badge" style="background: ${acc.gradient}">${acc.badge}</div>
                        <div class="accommodation-rating">
                            <i class="fas fa-star text-warning"></i>
                            <span class="fw-bold">${acc.rating}</span>
                        </div>
                        <div class="accommodation-price">${acc.price}/night</div>
                    </div>
                    <div class="card-body p-4">
                        <h3 class="h5 mb-2">${acc.name}</h3>
                        <div class="d-flex gap-3 mb-3 small text-muted">
                            <span><i class="fas fa-map-marker-alt"></i> ${acc.location}</span>
                            <span><i class="fas fa-users"></i> ${acc.guests}</span>
                        </div>
                        <p class="text-muted mb-3">${acc.description}</p>
                        <div class="d-flex flex-wrap gap-2 mb-3">
                            ${acc.features.map(f => `
                                <span class="badge bg-secondary bg-opacity-10 text-primary">${f}</span>
                            `).join('')}
                        </div>
                        <button class="btn btn-gradient w-100">Book Now</button>
                    </div>
                </div>
            </div>
        `);
        
        grid.append(card);
    });
    
    AOS.refresh();
}

// ==========================================
// Load Gallery Section
// ==========================================
function loadGallery() {
    const grid = $('#gallery-grid');
    
    galleryImages.forEach((img, index) => {
        const item = $(`
            <div class="gallery-item ${img.span}" data-aos="zoom-in" data-aos-delay="${index * 100}">
                <img src="${img.src}" alt="${img.title}" class="gallery-img">
                <div class="gallery-overlay">
                    <h3 class="gallery-title">${img.title}</h3>
                    <div class="gallery-subtitle">
                        <span class="badge bg-primary bg-opacity-75">Click to view</span>
                    </div>
                </div>
            </div>
        `);
        
        item.on('click', function() {
            openLightbox(img.src);
        });
        
        grid.append(item);
    });
    
    $('#lightbox-close').on('click', closeLightbox);
    $('#lightbox-modal').on('click', function(e) {
        if (e.target === this) closeLightbox();
    });
}

function openLightbox(src) {
    $('#lightbox-img').attr('src', src);
    $('#lightbox-modal').addClass('active').fadeIn(300);
}

function closeLightbox() {
    $('#lightbox-modal').removeClass('active').fadeOut(300);
}

// ==========================================
// Load Testimonials Section
// ==========================================
function loadTestimonials() {
    const grid = $('#testimonials-grid');
    
    testimonials.forEach((testimonial, index) => {
        const stars = Array(testimonial.rating).fill('<i class="fas fa-star star-icon"></i>').join('');
        
        const card = $(`
            <div class="col-md-6 col-lg-4" data-aos="fade-up" data-aos-delay="${index * 100}">
                <div class="card testimonial-card rounded-4">
                    <div class="card-body p-4">
                        <div class="star-rating mb-3">${stars}</div>
                        <blockquote class="testimonial-quote">${testimonial.text}</blockquote>
                        <div class="testimonial-highlight mb-3" style="background: ${testimonial.gradient}">
                            <span>✨</span>
                            <span>${testimonial.highlight}</span>
                        </div>
                        <div class="testimonial-author">
                            <div class="author-avatar">
                                ${testimonial.avatar}
                                <div class="online-indicator"></div>
                            </div>
                            <div>
                                <h4 class="mb-0 h6">${testimonial.name}</h4>
                                <p class="small text-muted mb-0">${testimonial.location}</p>
                                <p class="small text-primary mb-0">${testimonial.trip}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `);
        
        grid.append(card);
    });
}

// ==========================================
// Load Packages Section
// ==========================================
let selectedPackageId = null;

function loadPackages() {
    const packagesList = $('#packages-list');
    
    packages.forEach(pkg => {
        const card = $(`
            <div class="package-card" data-package-id="${pkg.id}">
                ${pkg.popular ? '<div class="package-popular-badge">🔥 Most Popular</div>' : ''}
                <div class="package-header">
                    <div class="d-flex align-items-center gap-3">
                        <div class="package-icon" style="background: ${pkg.gradient}">${pkg.icon}</div>
                        <div>
                            <h4 class="h5 text-white mb-0">${pkg.title}</h4>
                            <p class="text-cyan-light small mb-0">${pkg.duration}</p>
                        </div>
                    </div>
                    <div class="text-end">
                        <div class="h4 text-white mb-0">${pkg.price}</div>
                        <small class="text-cyan-light">per person</small>
                    </div>
                </div>
                <div class="package-features">
                    ${pkg.features.map(f => `
                        <div class="package-feature">
                            <div class="package-feature-dot"></div>
                            <span>${f}</span>
                        </div>
                    `).join('')}
                </div>
                <div class="package-selected-indicator">
                    <span>✓</span>
                    <span class="small">Selected - Complete booking below</span>
                </div>
            </div>
        `);
        
        card.on('click', function() {
            selectPackage(pkg.id, pkg.title);
        });
        
        packagesList.append(card);
    });
}

function selectPackage(id, title) {
    selectedPackageId = id;
    
    $('.package-card').removeClass('selected');
    $(`.package-card[data-package-id="${id}"]`).addClass('selected');
    
    $('#selected-package-display').show();
    $('#selected-package-display .package-name').text(title);
}

// ==========================================
// Form Submission
// ==========================================
$('#booking-form').on('submit', function(e) {
    e.preventDefault();
    
    // Show success message (you can replace this with AJAX call)
    alert('Thank you for your booking request! We will contact you shortly to confirm your Maldives adventure. 🌴✨');
    
    // Reset form
    this.reset();
    $('#selected-package-display').hide();
    $('.package-card').removeClass('selected');
    selectedPackageId = null;
    
    // You can add AJAX call here:
    // $.ajax({
    //     url: 'your-backend-endpoint.php',
    //     method: 'POST',
    //     data: $(this).serialize(),
    //     success: function(response) {
    //         // Handle success
    //     }
    // });
});

// ==========================================
// Smooth Scroll for Anchor Links
// ==========================================
$('a[href^="#"]').on('click', function(e) {
    const target = $(this.getAttribute('href'));
    if (target.length) {
        e.preventDefault();
        $('html, body').stop().animate({
            scrollTop: target.offset().top - 80
        }, 1000);
    }
});

// ==========================================
// Initialize Everything on Document Ready
// ==========================================
$(document).ready(function() {
    createFloatingIcons();
    loadReasons();
    loadExperiences();
    loadAccommodations();
    loadGallery();
    loadTestimonials();
    loadPackages();
    
    console.log('🌴 Maldives Tourism Website Loaded Successfully! ✨');
});
/* ============================================
   GoExplore - Main Application JavaScript
   Shared utilities and navigation handling
   ============================================ */

// ============================================
// Navigation & Header
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initScrollEffects();
    initPageTransitions();
    initSearchBar();
});

function initNavigation() {
    const header = document.querySelector('.header');
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Mobile menu toggle
    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!menuToggle.contains(e.target) && !navMenu.contains(e.target)) {
                navMenu.classList.remove('active');
                menuToggle.classList.remove('active');
            }
        });
    }

    // Set active nav link based on current page
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });

    // Header scroll effect
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }
}

function initScrollEffects() {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // Reveal animations on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal-on-scroll').forEach(el => {
        observer.observe(el);
    });
}

function initPageTransitions() {
    // Add page transition class on navigation
    document.querySelectorAll('a:not([target="_blank"])').forEach(link => {
        const href = link.getAttribute('href');
        if (href && !href.startsWith('#') && !href.startsWith('javascript')) {
            link.addEventListener('click', function(e) {
                const target = this.getAttribute('href');
                if (target && !target.startsWith('http')) {
                    e.preventDefault();
                    document.body.classList.add('page-transition-exit-active');
                    setTimeout(() => {
                        window.location.href = target;
                    }, 300);
                }
            });
        }
    });

    // Page load animation
    document.body.classList.add('page-transition-enter');
    requestAnimationFrame(() => {
        document.body.classList.add('page-transition-enter-active');
        document.body.classList.remove('page-transition-enter');
    });
}

function initSearchBar() {
    const searchBar = document.querySelector('.search-bar');
    const searchInput = searchBar?.querySelector('input');
    const searchBtn = searchBar?.querySelector('button');

    if (searchInput && searchBtn) {
        searchBtn.addEventListener('click', () => {
            const query = searchInput.value.trim();
            if (query) {
                // Navigate to places page with search query
                window.location.href = `places.html?search=${encodeURIComponent(query)}`;
            }
        });

        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                searchBtn.click();
            }
        });
    }
}

// ============================================
// Utility Functions
// ============================================

// Format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(amount);
}

// Format date
function formatDate(date) {
    return new Intl.DateTimeFormat('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
    }).format(new Date(date));
}

// Format time
function formatTime(time) {
    return new Intl.DateTimeFormat('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
    }).format(new Date(`2000-01-01T${time}`));
}

// Generate unique ID
function generateId() {
    return 'GO' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).substring(2, 7).toUpperCase();
}

// Local storage helpers
const storage = {
    set: (key, value) => {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (e) {
            console.error('Error saving to localStorage:', e);
        }
    },
    get: (key) => {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : null;
        } catch (e) {
            console.error('Error reading from localStorage:', e);
            return null;
        }
    },
    remove: (key) => {
        try {
            localStorage.removeItem(key);
        } catch (e) {
            console.error('Error removing from localStorage:', e);
        }
    }
};

// Debounce function
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Create element helper
function createElement(tag, className = '', innerHTML = '') {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (innerHTML) element.innerHTML = innerHTML;
    return element;
}

// Loading state
function showLoading(container) {
    const loader = createElement('div', 'loading', `
        <div class="loading-spinner"></div>
        <span>Loading...</span>
    `);
    container.appendChild(loader);
    return loader;
}

function hideLoading(loader) {
    if (loader && loader.parentNode) {
        loader.parentNode.removeChild(loader);
    }
}

// Toast notifications
function showToast(message, type = 'info') {
    const toast = createElement('div', `toast toast-${type}`, message);
    toast.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        padding: 16px 24px;
        background: ${type === 'success' ? '#0a8270' : type === 'error' ? '#ff6b6b' : '#495057'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 9999;
        animation: fadeInUp 0.3s ease;
    `;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'fadeInUp 0.3s ease reverse';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ============================================
// Popular Places Data for Home Page
// ============================================
const popularPlacesIndia = [
    {
        id: 1,
        name: "Taj Mahal",
        location: "Agra, Uttar Pradesh",
        image: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800",
        description: "A magnificent ivory-white marble mausoleum, one of the Seven Wonders of the World.",
        rating: 4.9,
        badge: "UNESCO Heritage"
    },
    {
        id: 2,
        name: "Jaipur",
        location: "Rajasthan",
        image: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800",
        description: "The Pink City, known for its stunning palaces, forts, and vibrant culture.",
        rating: 4.8,
        badge: "Popular"
    },
    {
        id: 3,
        name: "Kerala Backwaters",
        location: "Kerala",
        image: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800",
        description: "Serene network of lagoons, lakes, and canals parallel to the Arabian Sea coast.",
        rating: 4.7,
        badge: "Nature"
    },
    {
        id: 4,
        name: "Goa Beaches",
        location: "Goa",
        image: "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800",
        description: "Beautiful golden beaches, Portuguese heritage, and vibrant nightlife.",
        rating: 4.6,
        badge: "Beach"
    },
    {
        id: 5,
        name: "Varanasi Ghats",
        location: "Uttar Pradesh",
        image: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=800",
        description: "One of the oldest living cities, spiritual capital of India on the Ganges.",
        rating: 4.8,
        badge: "Spiritual"
    },
    {
        id: 6,
        name: "Ladakh",
        location: "Ladakh",
        image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800",
        description: "Land of high passes with breathtaking landscapes and Buddhist monasteries.",
        rating: 4.9,
        badge: "Adventure"
    },
    {
        id: 7,
        name: "Udaipur",
        location: "Rajasthan",
        image: "https://images.unsplash.com/photo-1595658658481-d53d3f999875?w=800",
        description: "The City of Lakes, known for its royal palaces and romantic ambiance.",
        rating: 4.7,
        badge: "Romantic"
    },
    {
        id: 8,
        name: "Hampi",
        location: "Karnataka",
        image: "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcR84cRS4SKYMlaMUq-zC2UCFQlMfpFJisYzQI5l2t8IZMti6aLd5AHk23qfPWhMTW0GmYKRmrJUDxVPwkFIacuBvds&s=19",
        description: "Ancient ruins of Vijayanagara Empire, a UNESCO World Heritage Site.",
        rating: 4.6,
        badge: "Heritage"
    }
];

// Render popular places
function renderPopularPlaces(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = popularPlacesIndia.map((place, index) => `
        <div class="place-card reveal-on-scroll" style="animation-delay: ${index * 0.1}s">
            <div class="place-card-image">
                <img src="${place.image}" alt="${place.name}" loading="lazy">
                <div class="place-card-overlay"></div>
                <span class="place-card-badge">${place.badge}</span>
            </div>
            <div class="place-card-content">
                <div class="place-card-location">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                        <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                    ${place.location}
                </div>
                <h3 class="place-card-title">${place.name}</h3>
                <p class="place-card-description">${place.description}</p>
                <div class="place-card-footer">
                    <div class="place-card-rating">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                        </svg>
                        ${place.rating}
                    </div>
                    <a href="places.html?place=${encodeURIComponent(place.name)}" class="place-card-link">
                        Explore
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                            <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                    </a>
                </div>
            </div>
        </div>
    `).join('');

    // Re-initialize scroll animations
    initScrollEffects();
}

// Export for module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        formatCurrency,
        formatDate,
        formatTime,
        generateId,
        storage,
        debounce,
        createElement,
        showLoading,
        hideLoading,
        showToast,
        popularPlacesIndia,
        renderPopularPlaces
    };
}

// =============================================================================
// COMMON JAVASCRIPT FUNCTIONALITY
// Shared across multiple pages (home.js, contact.js)
// =============================================================================

// === CONSTANTS ===
const SCROLL_THRESHOLDS = {
    scrollToTop: 100,
    navbarTransparency: 50
};

// === SCROLL BEHAVIORS (Shared) ===
class ScrollManager {
    constructor() {
        this.scrollTopBtn = document.getElementById('scrollToTopBtn');
        this.navbar = document.querySelector('.navbar');
        this.init();
    }

    updateScrollTopButton() {
        if (this.scrollTopBtn) {
            const scrolled = document.body.scrollTop > SCROLL_THRESHOLDS.scrollToTop || 
                            document.documentElement.scrollTop > SCROLL_THRESHOLDS.scrollToTop;
            this.scrollTopBtn.style.display = scrolled ? "flex" : "none";
        }
    }

    updateNavbarTransparency() {
        if (this.navbar) {
            const method = window.scrollY > SCROLL_THRESHOLDS.navbarTransparency ? 'add' : 'remove';
            this.navbar.classList[method]('scrolled');
        }
    }

    scrollToTop() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    handleScroll() {
        this.updateScrollTopButton();
        this.updateNavbarTransparency();
    }

    init() {
        window.addEventListener('scroll', () => this.handleScroll());
        if (this.scrollTopBtn) {
            this.scrollTopBtn.addEventListener('click', () => this.scrollToTop());
        }
    }
}

// === FORM VALIDATION PATTERNS (Shared) ===
const VALIDATION_PATTERNS = {
    text: /^[A-Za-z\s\-]+$/,
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
};

// === SWAL SUCCESS DIALOG (Shared) ===
const showSuccessDialog = (title, text) => {
    Swal.fire({
        title: title,
        text: text,
        icon: 'success',
        timer: 3000,
        timerProgressBar: true,
        showConfirmButton: false,
        background: '#FFFFFF',
        color: '#0F172B',
        customClass: {
            popup: 'booking-success-popup'
        }
    });
};

// === AUTO-INITIALIZE COMMON FUNCTIONALITY ===
document.addEventListener('DOMContentLoaded', function () {
    // Initialize scroll manager on every page
    new ScrollManager();
});
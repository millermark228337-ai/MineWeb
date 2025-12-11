// Minecraft Guides & Facts - JavaScript functionality

document.addEventListener('DOMContentLoaded', function() {
    // Highlight active navigation link
    highlightActiveNav();
    
    // Add smooth scrolling for anchor links
    addSmoothScrolling();
    
    // Add hover effects to cards
    enhanceCardInteractions();
    
    // Add loading animation
    addLoadingAnimation();
});

// Function to highlight active navigation link
function highlightActiveNav() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('nav a');
    
    navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        if (linkHref === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// Function to add smooth scrolling
function addSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Function to enhance card interactions
function enhanceCardInteractions() {
    const cards = document.querySelectorAll('.feature-card, .guide-item, .fact-item');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
            this.style.transition = 'all 0.3s ease';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
        
        // Add click effect
        card.addEventListener('click', function() {
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });
}

// Function to add loading animation
function addLoadingAnimation() {
    // Create loading element
    const loadingEl = document.createElement('div');
    loadingEl.id = 'page-loader';
    loadingEl.innerHTML = `
        <div class="loader-content">
            <div class="minecraft-block"></div>
            <p>Загрузка Minecraft мира...</p>
        </div>
    `;
    loadingEl.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(135deg, #4CAF50, #388E3C);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 9999;
        color: white;
        font-family: inherit;
    `;
    
    const loaderContent = loadingEl.querySelector('.loader-content');
    loaderContent.style.cssText = `
        text-align: center;
    `;
    
    const minecraftBlock = loadingEl.querySelector('.minecraft-block');
    minecraftBlock.style.cssText = `
        width: 50px;
        height: 50px;
        background: #8B4513;
        border: 2px solid #654321;
        margin: 0 auto 20px;
        animation: blockRotate 2s infinite linear;
    `;
    
    // Add CSS for animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes blockRotate {
            0% { transform: rotate(0deg) scale(1); }
            50% { transform: rotate(180deg) scale(1.1); }
            100% { transform: rotate(360deg) scale(1); }
        }
        
        .pulse {
            animation: pulse 2s infinite;
        }
        
        @keyframes pulse {
            0% { opacity: 1; }
            50% { opacity: 0.7; }
            100% { opacity: 1; }
        }
    `;
    document.head.appendChild(style);
    
    // Show loading animation
    document.body.appendChild(loadingEl);
    
    // Hide loading animation after page load
    window.addEventListener('load', function() {
        setTimeout(() => {
            loadingEl.style.opacity = '0';
            loadingEl.style.transition = 'opacity 0.5s ease';
            setTimeout(() => {
                loadingEl.remove();
            }, 500);
        }, 1000);
    });
}

// Function to add search functionality (for future expansion)
function initSearch() {
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = 'Поиск гайдов и фактов...';
    searchInput.id = 'search-input';
    searchInput.style.cssText = `
        padding: 10px;
        border: 2px solid #4CAF50;
        border-radius: 5px;
        width: 300px;
        max-width: 100%;
        margin: 20px auto;
        display: block;
        font-size: 16px;
    `;
    
    // Add search input to navigation if needed
    // This can be implemented when adding search functionality
}

// Function to add dark mode toggle (for future expansion)
function initDarkMode() {
    const darkModeToggle = document.createElement('button');
    darkModeToggle.textContent = '🌙';
    darkModeToggle.id = 'dark-mode-toggle';
    darkModeToggle.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: #4CAF50;
        color: white;
        border: none;
        border-radius: 50%;
        width: 50px;
        height: 50px;
        font-size: 20px;
        cursor: pointer;
        z-index: 1000;
        box-shadow: 0 2px 10px rgba(0,0,0,0.2);
    `;
    
    darkModeToggle.addEventListener('click', function() {
        document.body.classList.toggle('dark-mode');
        this.textContent = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
    });
    
    // Add dark mode styles
    const darkModeStyles = document.createElement('style');
    darkModeStyles.textContent = `
        .dark-mode {
            background-color: #1a1a1a;
            color: #ffffff;
        }
        
        .dark-mode .feature-card,
        .dark-mode .guide-item,
        .dark-mode .fact-item,
        .dark-mode .content-section,
        .dark-mode .hero {
            background: #2d2d2d;
            color: #ffffff;
        }
        
        .dark-mode .feature-card p,
        .dark-mode .guide-item p,
        .dark-mode .fact-item p {
            color: #cccccc;
        }
    `;
    
    document.head.appendChild(darkModeStyles);
    document.body.appendChild(darkModeToggle);
}

// Initialize additional features when needed
// initSearch();
// initDarkMode();

// Utility function to format dates
function formatDate(date) {
    return new Date(date).toLocaleDateString('ru-RU', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// Export functions for future use (if needed)
window.MinecraftSite = {
    highlightActiveNav,
    addSmoothScrolling,
    enhanceCardInteractions,
    formatDate
};

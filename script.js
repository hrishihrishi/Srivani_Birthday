// ========================================
// CONFETTI ANIMATION ON PAGE LOAD
// ========================================
window.addEventListener('load', () => {
    // Massive pink and gold confetti burst
    const duration = 5 * 1000; // 5 seconds
    const animationEnd = Date.now() + duration;
    const defaults = { 
        startVelocity: 30, 
        spread: 360, 
        ticks: 60, 
        zIndex: 9999 
    };

    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }

    // Create confetti burst interval
    const interval = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        
        // Pink and gold confetti from left side
        confetti({
            ...defaults,
            particleCount,
            origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
            colors: ['#FFB6C1', '#FF69B4', '#880E4F', '#FFD700', '#FFC0CB']
        });
        
        // Pink and gold confetti from right side
        confetti({
            ...defaults,
            particleCount,
            origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
            colors: ['#FFB6C1', '#FF69B4', '#880E4F', '#FFD700', '#FFC0CB']
        });
    }, 250);
});

// ========================================
// FALLING PETALS BACKGROUND ANIMATION
// ========================================
function createFallingPetals() {
    const petalsContainer = document.getElementById('petals-container');
    const petalCount = 30; // Number of petals

    for (let i = 0; i < petalCount; i++) {
        const petal = document.createElement('div');
        petal.classList.add('petal');
        
        // Random positioning and animation duration
        petal.style.left = Math.random() * 100 + '%';
        petal.style.animationDuration = (Math.random() * 10 + 10) + 's'; // 10-20 seconds
        petal.style.animationDelay = Math.random() * 5 + 's';
        petal.style.width = (Math.random() * 8 + 6) + 'px';
        petal.style.height = petal.style.width;
        
        // Random pink shades
        const pinkShades = ['#FFB6C1', '#FF69B4', '#FFC0CB', '#FFE4E1'];
        petal.style.background = pinkShades[Math.floor(Math.random() * pinkShades.length)];
        
        petalsContainer.appendChild(petal);
    }
}

// Initialize falling petals
createFallingPetals();

// ========================================
// SCROLL ANIMATIONS (Intersection Observer)
// ========================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all elements with scroll-animate class
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.scroll-animate');
    animatedElements.forEach(element => {
        observer.observe(element);
    });
});

// ========================================
// MUSIC PLAYER FUNCTIONALITY
// ========================================
const audio = document.getElementById('background-music');
const playBtn = document.getElementById('play-btn');
const playIcon = playBtn.querySelector('.play-icon');
const pauseIcon = playBtn.querySelector('.pause-icon');
const volumeSlider = document.getElementById('volume-slider');
const minimizeBtn = document.getElementById('minimize-btn');
const playerControls = document.getElementById('player-controls');

// Set initial volume
audio.volume = volumeSlider.value / 100;

// Play/Pause functionality
playBtn.addEventListener('click', () => {
    if (audio.paused) {
        audio.play();
        playIcon.style.display = 'none';
        pauseIcon.style.display = 'block';
    } else {
        audio.pause();
        playIcon.style.display = 'block';
        pauseIcon.style.display = 'none';
    }
});

// Volume control
volumeSlider.addEventListener('input', (e) => {
    audio.volume = e.target.value / 100;
});

// Minimize/Maximize player
let isMinimized = false;
minimizeBtn.addEventListener('click', () => {
    isMinimized = !isMinimized;
    
    if (isMinimized) {
        playerControls.classList.add('minimized');
        minimizeBtn.textContent = '+';
    } else {
        playerControls.classList.remove('minimized');
        minimizeBtn.textContent = '−';
    }
});

// ========================================
// SMOOTH SCROLL FOR ANCHOR LINKS
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========================================
// DYNAMIC GRADIENT BACKGROUND ON SCROLL
// ========================================
let lastScrollTop = 0;
window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    
    // Optional: Add dynamic effects based on scroll position
    // Example: Change hero section opacity
    const hero = document.querySelector('.hero');
    if (hero) {
        const opacity = 1 - (scrollTop / window.innerHeight);
        hero.style.opacity = Math.max(opacity, 0);
    }
    
    lastScrollTop = scrollTop;
});

// ========================================
// PHOTO CARD HOVER EFFECTS
// ========================================
const photoCards = document.querySelectorAll('.polaroid');
photoCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        // Add subtle tilt effect on hover
        const randomRotation = (Math.random() - 0.5) * 4; // -2 to 2 degrees
        card.style.transform = `rotate(${randomRotation}deg) scale(1.05)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
    });
});

// ========================================
// VIDEO PLAYER ENHANCEMENTS
// ========================================
const videos = document.querySelectorAll('video');
videos.forEach(video => {
    // Pause other videos when one starts playing
    video.addEventListener('play', () => {
        videos.forEach(otherVideo => {
            if (otherVideo !== video) {
                otherVideo.pause();
            }
        });
        
        // Pause background music when video plays
        if (!audio.paused) {
            audio.pause();
            playIcon.style.display = 'block';
            pauseIcon.style.display = 'none';
        }
    });
});

// ========================================
// RESPONSIVE MOBILE MENU (if needed)
// ========================================
// Add any mobile-specific interactions here

// ========================================
// PERFORMANCE OPTIMIZATION
// ========================================
// Lazy load images for better performance
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    // Observe all images (optional - currently using placeholder URLs)
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        // imageObserver.observe(img);
    });
}

// ========================================
// CONSOLE MESSAGE
// ========================================
console.log('%c✨ Welcome to Srivani\'s Tribute Page! ✨', 'color: #FF69B4; font-size: 20px; font-weight: bold;');
console.log('%cMade with 💖 and JavaScript magic', 'color: #880E4F; font-size: 14px;');

// ========================================
// INSTRUCTIONS FOR CUSTOMIZATION
// ========================================
/*
 * HOW TO CUSTOMIZE THIS WEBSITE:
 * 
 * 1. REPLACE PLACEHOLDER IMAGES:
 *    - Find all instances of 'https://via.placeholder.com/...' in index.html
 *    - Replace with actual image URLs or local file paths
 *    - Recommended: Use images sized around 400x400px for best quality
 * 
 * 2. REPLACE PLACEHOLDER VIDEOS:
 *    - Find video <source> tags in index.html
 *    - Replace 'https://www.w3schools.com/html/...' with actual video URLs
 *    - Supported formats: MP4, WebM, Ogg
 *    - Recommended: Use videos under 50MB for faster loading
 * 
 * 3. REPLACE BACKGROUND MUSIC:
 *    - Find the <audio> tag in index.html
 *    - Replace 'https://www.bensound.com/...' with your piano track URL
 *    - Recommended: Use royalty-free music from:
 *      - Bensound.com
 *      - Incompetech.com
 *      - YouTube Audio Library
 * 
 * 4. CUSTOMIZE PHOTO CAPTIONS:
 *    - Edit the <p class="photo-caption"> text in index.html
 *    - Make them personal and meaningful!
 * 
 * 5. CUSTOMIZE VIDEO CAPTIONS:
 *    - Edit the <p class="video-caption"> text in index.html
 * 
 * 6. CHANGE COLORS (Optional):
 *    - Edit CSS variables in styles.css under :root
 *    - Modify --light-pink, --hot-pink, --deep-wine values
 * 
 * 7. ADJUST CONFETTI COLORS:
 *    - Edit the colors array in the confetti function above
 *    - Add or remove color hex codes as desired
 * 
 * 8. MODIFY FOOTER QUOTE:
 *    - Edit the <blockquote> text in index.html footer section
 * 
 * 9. ADD MORE PHOTOS:
 *    - Copy a .photo-card div in index.html
 *    - Paste it in the .photo-grid section
 *    - Update the image src and caption
 * 
 * 10. ADD MORE VIDEOS:
 *     - Copy a .video-card div in index.html
 *     - Paste it in the .video-grid section
 *     - Update the video source and caption
 */

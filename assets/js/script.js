document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initCanvas();
    loadArticles();
    handleScroll();
    initCursorFollower();
});

// --- Cursor Follower ---
function initCursorFollower() {
    const cursor = document.getElementById('cursor-follower');

    document.addEventListener('mousemove', (e) => {
        cursor.style.left = `${e.clientX}px`;
        cursor.style.top = `${e.clientY}px`;
    });

    // Add hover effect for links and buttons
    const interactiveElements = document.querySelectorAll('a, button, .article-card');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(2)';
            cursor.style.background = 'rgba(255, 235, 59, 0.2)';
        });
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(1)';
            cursor.style.background = 'rgba(255, 235, 59, 0.5)';
        });
    });
}

// --- Theme Management ---
function initTheme() {
    const toggleBtn = document.getElementById('theme-toggle');
    const savedTheme = localStorage.getItem('theme') || 'dark';

    document.documentElement.setAttribute('data-theme', savedTheme);
    updateToggleButton(savedTheme);

    toggleBtn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateToggleButton(newTheme);

        // Trigger canvas update
        window.dispatchEvent(new Event('themeChanged'));
    });
}

function updateToggleButton(theme) {
    const toggleBtn = document.getElementById('theme-toggle');
    toggleBtn.textContent = theme === 'dark' ? '☀️' : '🌙';
}

// --- Articles Data ---
const articles = [
    {
        title: "AI for Good, Not Doom",
        date: "2025 Breakthrough",
        excerpt: "<strong>Problem:</strong> Educational gaps & disaster risks. <br><strong>Development:</strong> AI predicting floods & teaching millions. <br><strong>Upside:</strong> Fewer lives lost, more people skilled up.",
        image: "assets/images/letters.jpg",
        link: "#"
    },
    {
        title: "Medicine Finally Gets Personal",
        date: "2025 Breakthrough",
        excerpt: "<strong>Problem:</strong> One-size-fits-all treatments fail many. <br><strong>Development:</strong> mRNA cancer vaccines reducing recurrence. <br><strong>Upside:</strong> Cancer becomes more preventable & treatable.",
        image: "assets/images/portrait.jpg",
        link: "#"
    },
    {
        title: "Organs We Can Print",
        date: "2025 Breakthrough",
        excerpt: "<strong>Problem:</strong> Agonizing transplant waiting lists. <br><strong>Development:</strong> 3D-printed functional kidney prototypes. <br><strong>Upside:</strong> Shorter queues, longer healthy lives.",
        image: "assets/images/letters.jpg",
        link: "#"
    },
    {
        title: "Climate Tech That Scales",
        date: "2025 Breakthrough",
        excerpt: "<strong>Problem:</strong> Green energy intermittency. <br><strong>Development:</strong> Next-gen grid batteries & cleaner industry. <br><strong>Upside:</strong> Clean energy becomes cheaper & reliable.",
        image: "assets/images/portrait.jpg",
        link: "#"
    },
    {
        title: "Computing at Light Speed",
        date: "2025 Breakthrough",
        excerpt: "<strong>Problem:</strong> Traditional computing hitting limits. <br><strong>Development:</strong> Photonic chips using light, not electrons. <br><strong>Upside:</strong> Faster cures & climate models.",
        image: "assets/images/letters.jpg",
        link: "#"
    }
];

function loadArticles() {
    const grid = document.getElementById('articles-grid');
    if (!grid) return;

    articles.forEach((article, index) => {
        const card = document.createElement('div');
        card.className = 'article-card fade-in-up';
        card.style.animationDelay = `${index * 0.1}s`; // Staggered animation

        card.innerHTML = `
            <div style="overflow: hidden;">
                <img src="${article.image}" alt="${article.title}" class="article-image">
            </div>
            <div class="article-content">
                <span class="article-date">${article.date}</span>
                <h3 class="article-title">${article.title}</h3>
                <p class="article-excerpt">${article.excerpt}</p>
                <a href="${article.link}" class="read-more">Read Article</a>
            </div>
        `;

        grid.appendChild(card);
    });
}

// --- Header Scroll Effect ---
function handleScroll() {
    const header = document.querySelector('.site-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// --- Mesmerizing Background Canvas ---
function initCanvas() {
    const canvas = document.getElementById('background-canvas');
    // Enable P3 Color Space if supported, otherwise fallback to sRGB
    const ctx = canvas.getContext('2d', { colorSpace: 'display-p3' });

    let width, height;
    let particles = [];

    function resize() {
        width = window.innerWidth;
        height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;
        initParticles();
    }

    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.vx = (Math.random() - 0.5) * 0.2; // Slower movement
            this.vy = (Math.random() - 0.5) * 0.2;
            this.size = Math.random() * 3;
            this.alpha = Math.random() * 0.8 + 0.2;
            this.setThemeColors();
        }

        setThemeColors() {
            const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
            const isP3 = window.matchMedia("(color-gamut: p3)").matches;

            if (isDark) {
                // Starry Night Colors
                if (isP3) {
                    this.color = Math.random() > 0.8
                        ? 'color(display-p3 1 0.9 0.1)'
                        : 'color(display-p3 0.9 0.95 1)';
                } else {
                    this.color = Math.random() > 0.8 ? '#ffcc00' : '#ffffff';
                }
            } else {
                // Sunny Day / Paper Colors
                if (isP3) {
                    this.color = Math.random() > 0.8
                        ? 'color(display-p3 0.85 0.46 0.02)' // Amber
                        : 'color(display-p3 0.29 0.33 0.41)'; // Slate
                } else {
                    this.color = Math.random() > 0.8 ? '#d97706' : '#4a5568';
                }
            }
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;

            if (this.x < 0) this.x = width;
            if (this.x > width) this.x = 0;
            if (this.y < 0) this.y = height;
            if (this.y > height) this.y = 0;

            // Twinkle effect
            this.alpha += (Math.random() - 0.5) * 0.05;
            if (this.alpha < 0.1) this.alpha = 0.1;
            if (this.alpha > 1) this.alpha = 1;
        }

        draw() {
            ctx.fillStyle = this.color;
            ctx.globalAlpha = this.alpha;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();

            // Glow effect
            ctx.shadowBlur = 10;
            ctx.shadowColor = this.color;
        }
    }

    function initParticles() {
        particles = [];
        const particleCount = Math.floor((width * height) / 10000); // More stars
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }
    }

    // Listen for theme changes to update existing particles
    window.addEventListener('themeChanged', () => {
        particles.forEach(p => p.setThemeColors());
    });

    function animate() {
        ctx.clearRect(0, 0, width, height);

        particles.forEach(p => {
            p.update();
            p.draw();
        });

        // Connect particles (constellations)
        connectParticles();

        requestAnimationFrame(animate);
    }

    function connectParticles() {
        const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
        const baseColor = isDark ? '255, 255, 255' : '0, 0, 0'; // White for dark mode, Black for light mode

        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 80) {
                    ctx.strokeStyle = `rgba(${baseColor}, ${0.1 * (1 - distance / 80)})`;
                    ctx.lineWidth = 0.5;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
    }

    window.addEventListener('resize', resize);
    resize();
    animate();
}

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

// --- Publications Data ---
const publications = [
    {
        title: "AI for Good, Not Doom: Predictive Modeling for Disaster Relief",
        authors: "P. Pradhan, C. Abram",
        date: "2025",
        journal: "Journal of Optimistic Science",
        doi: "10.1038/s41586-025-0001-x",
        abstract: "Artificial Intelligence is often framed as an existential risk. This paper demonstrates its immediate utility in predicting flood patterns and optimizing resource allocation for disaster relief, potentially saving thousands of lives annually.",
        image: "assets/images/letters.jpg",
        pdfLink: "#",
        citation: "Pradhan, P., & Abram, C. (2025). AI for Good, Not Doom. Journal of Optimistic Science."
    },
    {
        title: "Personalized mRNA Vaccines: A Longitudinal Study",
        authors: "P. Pradhan, et al.",
        date: "2025",
        journal: "Nature Medicine Future",
        doi: "10.1038/s41591-025-0002-y",
        abstract: "We present findings from a 3-year study on personalized mRNA cancer vaccines, showing a 40% reduction in recurrence rates for high-risk melanoma patients compared to standard of care.",
        image: "assets/images/portrait.jpg",
        pdfLink: "#",
        citation: "Pradhan, P., et al. (2025). Personalized mRNA Vaccines. Nature Medicine Future."
    },
    {
        title: "3D Bioprinting: From Prototypes to Functional Transplants",
        authors: "C. Abram, P. Pradhan",
        date: "2025",
        journal: "BioEngineering Today",
        doi: "10.1126/science.ade0003",
        abstract: "This review analyzes the viability of 3D-printed kidney prototypes. We discuss the remaining challenges in vascularization and the regulatory pathway to human trials.",
        image: "assets/images/letters.jpg",
        pdfLink: "#",
        citation: "Abram, C., & Pradhan, P. (2025). 3D Bioprinting Viability. BioEngineering Today."
    },
    {
        title: "Scalable Energy Storage for Next-Gen Grids",
        authors: "P. Pradhan",
        date: "2025",
        journal: "Energy & Environmental Science",
        doi: "10.1039/d3ee0004",
        abstract: "Intermittency remains the primary bottleneck for renewable energy. We propose a novel iron-air battery architecture that offers 100-hour storage at 1/10th the cost of lithium-ion.",
        image: "assets/images/portrait.jpg",
        pdfLink: "#",
        citation: "Pradhan, P. (2025). Scalable Energy Storage. Energy & Environmental Science."
    },
    {
        title: "Photonic Computing: Breaking Moore's Law",
        authors: "P. Pradhan, Research Team Alpha",
        date: "2025",
        journal: "Nature Photonics",
        doi: "10.1038/s41566-025-0005-z",
        abstract: "By replacing electrons with photons for data transmission within chips, we demonstrate a 50x increase in processing speed for specific matrix multiplication tasks relevant to climate modeling.",
        image: "assets/images/letters.jpg",
        pdfLink: "#",
        citation: "Pradhan, P. (2025). Photonic Computing. Nature Photonics."
    }
];

function loadArticles() {
    const grid = document.getElementById('articles-grid');
    if (!grid) return;

    publications.forEach((pub, index) => {
        const card = document.createElement('div');
        card.className = 'article-card fade-in-up';
        card.style.animationDelay = `${index * 0.1}s`;

        card.innerHTML = `
            <div style="overflow: hidden;">
                <img src="${pub.image}" alt="${pub.title}" class="article-image">
            </div>
            <div class="article-content">
                <div class="pub-meta">
                    <span class="pub-journal">${pub.journal}</span>
                    <span class="pub-date">${pub.date}</span>
                </div>
                <h3 class="article-title">${pub.title}</h3>
                <p class="pub-authors">${pub.authors}</p>
                <p class="article-excerpt">${pub.abstract}</p>
                
                <div class="pub-actions">
                    <a href="${pub.pdfLink}" class="action-btn pdf-btn">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                        PDF
                    </a>
                    <button class="action-btn cite-btn" onclick="copyCitation('${pub.citation.replace(/'/g, "\\'")}')">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>
                        Cite
                    </button>
                </div>
            </div>
        `;

        grid.appendChild(card);
    });
}

function copyCitation(text) {
    navigator.clipboard.writeText(text).then(() => {
        alert("Citation copied to clipboard!");
    }).catch(err => {
        console.error('Failed to copy: ', err);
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

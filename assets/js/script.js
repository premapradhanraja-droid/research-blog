document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initCanvas();
    loadArticles();
    handleScroll();
    initCursorFollower();
    initAuth();
});

// --- Authentication ---
function initAuth() {
    const loginBtn = document.getElementById('login-btn');

    // Check if user is already logged in
    const currentUser = netlifyIdentity.currentUser();
    if (currentUser) {
        if (loginBtn) loginBtn.textContent = 'Dashboard';
    }

    if (loginBtn) {
        loginBtn.addEventListener('click', (e) => {
            e.preventDefault();
            // If already logged in, go straight there, otherwise open widget
            if (netlifyIdentity.currentUser()) {
                window.location.href = 'https://truthexplorer.com/#';
            } else {
                netlifyIdentity.open();
            }
        });
    }

    // Handle Login Success
    netlifyIdentity.on('login', user => {
        netlifyIdentity.close();
        window.location.href = 'https://truthexplorer.com/#';
    });
}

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
    },
    {
        title: "The Cognitive and Neurological Architecture of Multilingualism",
        authors: "P. Pradhan",
        date: "2024",
        journal: "University Thesis",
        doi: "",
        abstract: "A comprehensive examination of language's transformative power on the brain, exploring the cognitive and neurological architecture of multilingualism.",
        image: "assets/images/letters.jpg",
        pdfLink: "assets/pdfs/multilingualism.pdf",
        citation: "Pradhan, P. (2024). The Cognitive and Neurological Architecture of Multilingualism. University Thesis."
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
            this.vx = (Math.random() - 0.5) * 0.1; // Very slow, stable movement
            this.vy = (Math.random() - 0.5) * 0.1;
            this.size = Math.random() * 15 + 5; // Larger, tile-like sizes
            this.alpha = Math.random() * 0.5 + 0.3; // More solid
            this.rotation = Math.random() * Math.PI * 2;
            this.setThemeColors();
        }

        setThemeColors() {
            const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
            const isP3 = window.matchMedia("(color-gamut: p3)").matches;

            if (isDark) {
                // Mosaic Starry Night Colors
                const rand = Math.random();
                if (isP3) {
                    if (rand > 0.9) this.color = 'color(display-p3 1 0.95 0.8)'; // Light/White
                    else if (rand > 0.7) this.color = 'color(display-p3 1 0.7 0)'; // Gold
                    else if (rand > 0.5) this.color = 'color(display-p3 1 0.44 0)'; // Amber
                    else if (rand > 0.3) this.color = 'color(display-p3 0.1 0.4 0.8)'; // Mosaic Blue
                    else this.color = 'color(display-p3 0.05 0.1 0.25)'; // Dark Blue BG
                } else {
                    if (rand > 0.9) this.color = '#fffde7';
                    else if (rand > 0.7) this.color = '#ffb300';
                    else if (rand > 0.5) this.color = '#ff6f00';
                    else if (rand > 0.3) this.color = '#1565c0';
                    else this.color = '#0d193c';
                }
            } else {
                // Sunny Day Mosaic
                if (isP3) {
                    this.color = Math.random() > 0.5
                        ? 'color(display-p3 0.9 0.6 0.1)' // Warm
                        : 'color(display-p3 0.2 0.3 0.4)'; // Cool
                } else {
                    this.color = Math.random() > 0.5 ? '#d97706' : '#4a5568';
                }
            }
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;
            this.rotation += 0.002;

            if (this.x < -20) this.x = width + 20;
            if (this.x > width + 20) this.x = -20;
            if (this.y < -20) this.y = height + 20;
            if (this.y > height + 20) this.y = -20;

            // Subtle shimmer
            this.alpha += (Math.random() - 0.5) * 0.02;
            if (this.alpha < 0.2) this.alpha = 0.2;
            if (this.alpha > 0.8) this.alpha = 0.8;
        }

        draw() {
            ctx.fillStyle = this.color;
            ctx.globalAlpha = this.alpha;

            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.rotation);

            // Draw Mosaic Tile (Square/Rect)
            ctx.beginPath();
            ctx.rect(-this.size / 2, -this.size / 2, this.size, this.size);
            ctx.fill();

            // Subtle border for "grout" look
            ctx.strokeStyle = "rgba(0,0,0,0.1)";
            ctx.lineWidth = 0.5;
            ctx.stroke();

            ctx.restore();
        }
    }

    function initParticles() {
        particles = [];
        const particleCount = Math.floor((width * height) / 4000); // Dense mosaic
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

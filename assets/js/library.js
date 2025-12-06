document.addEventListener('DOMContentLoaded', () => {
    loadLibrary();
});

async function loadLibrary() {
    const container = document.getElementById('library-content');
    if (!container) return;

    try {
        const response = await fetch('assets/data/library.json');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();

        // Group by category
        const grouped = data.reduce((acc, item) => {
            if (!acc[item.category]) {
                acc[item.category] = [];
            }
            acc[item.category].push(item);
            return acc;
        }, {});

        // Clear loading message
        container.innerHTML = '';

        // Render categories
        Object.keys(grouped).sort().forEach(category => {
            const items = grouped[category];

            const groupDiv = document.createElement('div');
            groupDiv.className = 'category-group';

            const title = document.createElement('h2');
            title.className = 'category-title';
            // Clean up category name if needed
            title.textContent = category.toUpperCase().replace('DD', '');
            groupDiv.appendChild(title);

            const grid = document.createElement('div');
            grid.className = 'library-grid';

            items.forEach(item => {
                const card = document.createElement('div');
                card.className = 'doc-card';
                card.innerHTML = `
                    <div>
                        <div class="doc-icon">
                            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>
                        </div>
                        <h3 class="doc-title">${item.title}</h3>
                        <div class="doc-meta">${item.category}</div>
                    </div>
                    <div class="doc-actions">
                        <a href="${item.path}" class="view-btn" target="_blank" rel="noopener noreferrer">
                            <span>Open PDF</span>
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                        </a>
                    </div>
                `;
                grid.appendChild(card);
            });

            groupDiv.appendChild(grid);
            container.appendChild(groupDiv);
        });

    } catch (error) {
        console.error('Error loading library:', error);
        container.innerHTML = `<div style="text-align: center; color: var(--accent-color);">Error loading library data. Please try again later.</div>`;
    }
}

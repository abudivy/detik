document.addEventListener('DOMContentLoaded', () => {
    // Dynamic Date
    const dateElement = document.getElementById('current-date');
    if (dateElement) {
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        const today = new Date();
        dateElement.textContent = today.toLocaleDateString('id-ID', options);
    }

    // Mobile Menu Toggle with Overlay
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    const navContainer = document.querySelector('.nav-container .container');

    // Create overlay element if it doesn't exist
    let overlay = document.querySelector('.nav-menu-overlay');
    if (!overlay && menuBtn) {
        overlay = document.createElement('div');
        overlay.className = 'nav-menu-overlay';
        document.body.appendChild(overlay);
    }

    if (menuBtn && navMenu) {
        const toggleMenu = (open) => {
            const icon = menuBtn.querySelector('i');
            if (open) {
                navMenu.classList.add('active');
                overlay.classList.add('active');
                if (icon) {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-times');
                }
            } else {
                navMenu.classList.remove('active');
                overlay.classList.remove('active');
                if (icon) {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
        };

        // Menu button click (header)
        menuBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            toggleMenu(!navMenu.classList.contains('active'));
        });

        // Nav container click for pseudo-element button
        if (navContainer && window.innerWidth <= 768) {
            navContainer.addEventListener('click', (e) => {
                // Check if click is on left side (where pseudo-element is)
                const rect = navContainer.getBoundingClientRect();
                if (e.clientX - rect.left < 60) {
                    toggleMenu(!navMenu.classList.contains('active'));
                }
            });
        }

        // Overlay click
        if (overlay) {
            overlay.addEventListener('click', () => {
                toggleMenu(false);
            });
        }

        // Menu link click
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                toggleMenu(false);
            });
        });
    }

    // Sticky Nav Logic
    const navContainerSticky = document.querySelector('.nav-container');
    const headerMain = document.querySelector('.header-main');

    if (navContainerSticky && headerMain) {
        const stickyOffset = navContainerSticky.offsetTop;

        window.addEventListener('scroll', () => {
            if (window.scrollY >= stickyOffset) {
                navContainerSticky.classList.add('scrolled');
            } else {
                navContainerSticky.classList.remove('scrolled');
            }
        });
    }

    // Tabbed Widget Logic
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons and contents
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            // Add active class to clicked button
            btn.classList.add('active');

            // Show corresponding content
            const tabId = btn.getAttribute('data-tab');
            const content = document.getElementById(tabId);
            if (content) {
                content.classList.add('active');
            }
        });
    });

    // Load More Simulation
    const loadMoreBtn = document.getElementById('load-more-btn');
    const articleList = document.querySelector('.article-list');

    if (loadMoreBtn && articleList) {
        loadMoreBtn.addEventListener('click', (e) => {
            e.preventDefault();
            loadMoreBtn.textContent = 'Memuat...';

            // Simulate AJAX request
            setTimeout(() => {
                const newArticles = `
                    <article class="article-item">
                        <div class="article-thumb">
                            <a href="single.html"><img src="https://picsum.photos/300/200?random=101" alt="Thumb"></a>
                        </div>
                        <div class="article-content">
                            <a href="single.html"><h3 class="article-title">Investasi Emas Masih Menjanjikan di Tahun 2024</h3></a>
                            <div class="article-excerpt">Para ahli ekonomi memprediksi harga emas akan terus naik seiring dengan ketidakpastian ekonomi global.</div>
                            <div class="article-meta">
                                <span class="category-label">Finance</span>
                                <span><i class="far fa-clock"></i> 6 Jam yang lalu</span>
                            </div>
                        </div>
                    </article>
                    <article class="article-item">
                        <div class="article-thumb">
                            <a href="single.html"><img src="https://picsum.photos/300/200?random=102" alt="Thumb"></a>
                        </div>
                        <div class="article-content">
                            <a href="single.html"><h3 class="article-title">Tips Menjaga Kesehatan Mata di Era Digital</h3></a>
                            <div class="article-excerpt">Terlalu lama menatap layar gadget dapat merusak mata. Simak tips berikut untuk menjaga kesehatan mata Anda.</div>
                            <div class="article-meta">
                                <span class="category-label">Health</span>
                                <span><i class="far fa-clock"></i> 7 Jam yang lalu</span>
                            </div>
                        </div>
                    </article>
                `;
                articleList.insertAdjacentHTML('beforeend', newArticles);
                loadMoreBtn.textContent = 'Lihat Berita Lainnya';
            }, 1000);
        });
    }
});

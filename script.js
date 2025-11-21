document.addEventListener('DOMContentLoaded', () => {
    // Dynamic Date
    const dateElement = document.getElementById('current-date');
    if (dateElement) {
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        const today = new Date();
        dateElement.textContent = today.toLocaleDateString('id-ID', options);
    }

    // Mobile Menu Toggle
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navContainer = document.querySelector('.nav-container');

    if (menuBtn && navContainer) {
        menuBtn.addEventListener('click', () => {
            navContainer.classList.toggle('active');
            const icon = menuBtn.querySelector('i');
            if (icon) {
                if (navContainer.classList.contains('active')) {
                    icon.classList.remove('fa-bars');
                    icon.classList.add('fa-times');
                } else {
                    icon.classList.remove('fa-times');
                    icon.classList.add('fa-bars');
                }
            }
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

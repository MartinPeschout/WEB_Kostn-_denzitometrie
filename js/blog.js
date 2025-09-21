/**
 * Blog System JavaScript
 * JSON-based content management and blog functionality
 */

(function() {
    'use strict';

    // Blog state and configuration
    const blogState = {
        posts: [],
        categories: [],
        tags: [],
        filteredPosts: [],
        currentPage: 1,
        postsPerPage: 9,
        searchTerm: '',
        selectedCategory: '',
        sortBy: 'newest'
    };

    // DOM elements
    const elements = {
        featuredGrid: document.getElementById('featuredGrid'),
        postsGrid: document.getElementById('postsGrid'),
        categoryFilter: document.getElementById('categoryFilter'),
        sortFilter: document.getElementById('sortFilter'),
        searchInput: document.getElementById('searchInput'),
        searchForm: document.getElementById('searchForm'),
        loadMoreBtn: document.getElementById('loadMoreBtn'),
        categoriesList: document.getElementById('categoriesList'),
        popularPosts: document.getElementById('popularPosts'),
        tagsCloud: document.getElementById('tagsCloud'),
        sidebarNewsletterForm: document.getElementById('sidebarNewsletterForm'),
        footerNewsletterForm: document.getElementById('footerNewsletterForm')
    };

    // Initialize blog
    const blog = {
        async init() {
            try {
                await this.loadData();
                this.renderFeaturedPosts();
                this.renderCategories();
                this.renderTags();
                this.renderPopularPosts();
                this.initFilters();
                this.initSearch();
                this.initNewsletterForms();
                this.filterAndRenderPosts();
                
                console.log('Blog initialized successfully');
            } catch (error) {
                console.error('Failed to initialize blog:', error);
                this.showError('Nepodařilo se načíst články. Zkuste to prosím později.');
            }
        },

        async loadData() {
            try {
                // Load blog posts data
                const response = await fetch('data/blog-posts.json');
                if (!response.ok) {
                    throw new Error('Failed to fetch blog data');
                }
                
                const data = await response.json();
                blogState.posts = data.posts.filter(post => post.status === 'published');
                blogState.categories = data.categories;
                blogState.tags = data.tags;
                
                // Sort posts by date (newest first)
                blogState.posts.sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
                
            } catch (error) {
                console.error('Error loading blog data:', error);
                // Fallback to empty data
                blogState.posts = [];
                blogState.categories = [];
                blogState.tags = [];
            }
        },

        renderFeaturedPosts() {
            if (!elements.featuredGrid) return;

            const featuredPosts = blogState.posts.filter(post => post.featured).slice(0, 3);
            
            if (featuredPosts.length === 0) {
                elements.featuredGrid.innerHTML = '<p>Žádné doporučené články nejsou k dispozici.</p>';
                return;
            }

            elements.featuredGrid.innerHTML = featuredPosts.map((post, index) => {
                const isLarge = index === 0;
                const publishedDate = this.formatDate(post.publishedAt);
                const category = blogState.categories.find(cat => cat.slug === post.category.toLowerCase());
                
                return `
                    <article class="featured-post ${isLarge ? 'large' : ''}">
                        <div class="featured-image">
                            <img src="${post.image || 'img/blog/placeholder.jpg'}" 
                                 alt="${post.title}" 
                                 loading="lazy">
                            <span class="featured-badge">Doporučujeme</span>
                        </div>
                        <div class="featured-content">
                            <div class="featured-meta">
                                <a href="#" class="post-category ${category?.slug || ''}" 
                                   data-category="${post.category.toLowerCase()}">
                                    ${post.category}
                                </a>
                                <span class="post-date">${publishedDate}</span>
                                <span class="post-read-time">${post.readTime} min</span>
                            </div>
                            <h2 class="featured-title">
                                <a href="blog-post.html?slug=${post.slug}">${post.title}</a>
                            </h2>
                            <p class="featured-excerpt">${post.excerpt}</p>
                            <div class="featured-footer">
                                <div class="post-author">
                                    <div class="author-avatar">
                                        <img src="img/authors/${this.getAuthorSlug(post.author)}.jpg" 
                                             alt="${post.author}"
                                             onerror="this.src='img/authors/placeholder.jpg'">
                                    </div>
                                    <span>${post.author}</span>
                                </div>
                                <a href="blog-post.html?slug=${post.slug}" class="read-more">
                                    Číst více
                                </a>
                            </div>
                        </div>
                    </article>
                `;
            }).join('');

            // Add click handlers for category filtering
            elements.featuredGrid.addEventListener('click', (e) => {
                if (e.target.classList.contains('post-category')) {
                    e.preventDefault();
                    const category = e.target.dataset.category;
                    this.filterByCategory(category);
                }
            });
        },

        renderCategories() {
            if (!elements.categoriesList) return;

            const categoriesWithCounts = blogState.categories.map(category => {
                const count = blogState.posts.filter(post => 
                    post.category.toLowerCase() === category.slug
                ).length;
                return { ...category, count };
            }).filter(category => category.count > 0);

            elements.categoriesList.innerHTML = categoriesWithCounts.map(category => `
                <li>
                    <a href="#" data-category="${category.slug}" class="category-filter">
                        ${category.name}
                        <span class="category-count">${category.count}</span>
                    </a>
                </li>
            `).join('');

            // Add category filter click handlers
            elements.categoriesList.addEventListener('click', (e) => {
                e.preventDefault();
                if (e.target.classList.contains('category-filter')) {
                    const category = e.target.dataset.category;
                    this.filterByCategory(category);
                }
            });
        },

        renderTags() {
            if (!elements.tagsCloud) return;

            // Get unique tags from posts
            const tagsFromPosts = [...new Set(blogState.posts.flatMap(post => post.tags))];
            
            elements.tagsCloud.innerHTML = tagsFromPosts.slice(0, 15).map(tag => `
                <a href="#" class="tag" data-tag="${tag}">#${tag}</a>
            `).join('');

            // Add tag filter click handlers
            elements.tagsCloud.addEventListener('click', (e) => {
                e.preventDefault();
                if (e.target.classList.contains('tag')) {
                    const tag = e.target.dataset.tag;
                    this.searchByTag(tag);
                }
            });
        },

        renderPopularPosts() {
            if (!elements.popularPosts) return;

            const popularPosts = [...blogState.posts]
                .sort((a, b) => b.views - a.views)
                .slice(0, 5);

            elements.popularPosts.innerHTML = popularPosts.map(post => {
                const publishedDate = this.formatDate(post.publishedAt);
                return `
                    <div class="popular-post">
                        <div class="popular-post-image">
                            <img src="${post.image || 'img/blog/placeholder.jpg'}" 
                                 alt="${post.title}"
                                 loading="lazy">
                        </div>
                        <div class="popular-post-content">
                            <h4 class="popular-post-title">
                                <a href="blog-post.html?slug=${post.slug}">${post.title}</a>
                            </h4>
                            <div class="popular-post-meta">
                                <span>${publishedDate}</span>
                                <span>•</span>
                                <span>${post.views.toLocaleString()} zobrazení</span>
                            </div>
                        </div>
                    </div>
                `;
            }).join('');
        },

        initFilters() {
            if (elements.categoryFilter) {
                // Populate category filter dropdown
                const options = blogState.categories.map(category => 
                    `<option value="${category.slug}">${category.name}</option>`
                ).join('');
                elements.categoryFilter.innerHTML = 
                    '<option value="">Všechny kategorie</option>' + options;

                // Add change handler
                elements.categoryFilter.addEventListener('change', (e) => {
                    blogState.selectedCategory = e.target.value;
                    blogState.currentPage = 1;
                    this.filterAndRenderPosts();
                });
            }

            if (elements.sortFilter) {
                elements.sortFilter.addEventListener('change', (e) => {
                    blogState.sortBy = e.target.value;
                    blogState.currentPage = 1;
                    this.filterAndRenderPosts();
                });
            }

            if (elements.loadMoreBtn) {
                elements.loadMoreBtn.addEventListener('click', () => {
                    blogState.currentPage++;
                    this.renderMorePosts();
                });
            }
        },

        initSearch() {
            if (elements.searchForm && elements.searchInput) {
                elements.searchForm.addEventListener('submit', (e) => {
                    e.preventDefault();
                    blogState.searchTerm = elements.searchInput.value.trim();
                    blogState.currentPage = 1;
                    this.filterAndRenderPosts();
                });

                // Real-time search with debounce
                let searchTimeout;
                elements.searchInput.addEventListener('input', (e) => {
                    clearTimeout(searchTimeout);
                    searchTimeout = setTimeout(() => {
                        blogState.searchTerm = e.target.value.trim();
                        blogState.currentPage = 1;
                        this.filterAndRenderPosts();
                    }, 300);
                });
            }
        },

        initNewsletterForms() {
            [elements.sidebarNewsletterForm, elements.footerNewsletterForm].forEach(form => {
                if (form) {
                    form.addEventListener('submit', this.handleNewsletterSignup.bind(this));
                }
            });
        },

        filterAndRenderPosts() {
            // Apply filters
            let filtered = [...blogState.posts];

            // Category filter
            if (blogState.selectedCategory) {
                filtered = filtered.filter(post => 
                    post.category.toLowerCase() === blogState.selectedCategory
                );
            }

            // Search filter
            if (blogState.searchTerm) {
                const term = blogState.searchTerm.toLowerCase();
                filtered = filtered.filter(post => 
                    post.title.toLowerCase().includes(term) ||
                    post.excerpt.toLowerCase().includes(term) ||
                    post.content.toLowerCase().includes(term) ||
                    post.tags.some(tag => tag.toLowerCase().includes(term))
                );
            }

            // Sort posts
            switch (blogState.sortBy) {
                case 'oldest':
                    filtered.sort((a, b) => new Date(a.publishedAt) - new Date(b.publishedAt));
                    break;
                case 'popular':
                    filtered.sort((a, b) => b.views - a.views);
                    break;
                case 'newest':
                default:
                    filtered.sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt));
                    break;
            }

            blogState.filteredPosts = filtered;
            this.renderPosts(true); // Reset pagination
        },

        renderPosts(reset = false) {
            if (!elements.postsGrid) return;

            if (reset) {
                blogState.currentPage = 1;
                elements.postsGrid.innerHTML = '';
            }

            const startIndex = (blogState.currentPage - 1) * blogState.postsPerPage;
            const endIndex = startIndex + blogState.postsPerPage;
            const postsToShow = blogState.filteredPosts.slice(startIndex, endIndex);

            if (postsToShow.length === 0 && blogState.currentPage === 1) {
                elements.postsGrid.innerHTML = `
                    <div class="no-posts">
                        <h3>Nenalezeny žádné články</h3>
                        <p>Zkuste změnit filtry nebo vyhledávací dotaz.</p>
                        <button class="btn btn-primary" onclick="blog.clearFilters()">
                            Zobrazit všechny články
                        </button>
                    </div>
                `;
                if (elements.loadMoreBtn) {
                    elements.loadMoreBtn.style.display = 'none';
                }
                return;
            }

            const postsHTML = postsToShow.map(post => this.createPostCard(post)).join('');
            
            if (reset) {
                elements.postsGrid.innerHTML = postsHTML;
            } else {
                elements.postsGrid.insertAdjacentHTML('beforeend', postsHTML);
            }

            // Update load more button
            this.updateLoadMoreButton();
        },

        renderMorePosts() {
            this.renderPosts(false);
        },

        updateLoadMoreButton() {
            if (!elements.loadMoreBtn) return;

            const totalPosts = blogState.filteredPosts.length;
            const shownPosts = blogState.currentPage * blogState.postsPerPage;

            if (shownPosts >= totalPosts) {
                elements.loadMoreBtn.style.display = 'none';
            } else {
                elements.loadMoreBtn.style.display = 'block';
                const remainingPosts = totalPosts - shownPosts;
                elements.loadMoreBtn.textContent = 
                    `Načíst další články (${Math.min(remainingPosts, blogState.postsPerPage)})`;
            }
        },

        createPostCard(post) {
            const publishedDate = this.formatDate(post.publishedAt);
            const category = blogState.categories.find(cat => 
                cat.slug === post.category.toLowerCase()
            );

            return `
                <article class="post-card">
                    <div class="post-image">
                        <img src="${post.image || 'img/blog/placeholder.jpg'}" 
                             alt="${post.title}"
                             loading="lazy">
                    </div>
                    <div class="post-content">
                        <div class="post-meta">
                            <a href="#" class="post-category ${category?.slug || ''}"
                               data-category="${post.category.toLowerCase()}"
                               onclick="blog.filterByCategory('${post.category.toLowerCase()}'); return false;">
                                ${post.category}
                            </a>
                            <span class="post-date">${publishedDate}</span>
                            <span class="post-read-time">${post.readTime} min</span>
                        </div>
                        <h3 class="post-title">
                            <a href="blog-post.html?slug=${post.slug}">${post.title}</a>
                        </h3>
                        <p class="post-excerpt">${post.excerpt}</p>
                        <div class="post-footer">
                            <div class="post-author">
                                <div class="author-avatar">
                                    <img src="img/authors/${this.getAuthorSlug(post.author)}.jpg" 
                                         alt="${post.author}"
                                         onerror="this.src='img/authors/placeholder.jpg'">
                                </div>
                                <span>${post.author}</span>
                            </div>
                            <a href="blog-post.html?slug=${post.slug}" class="read-more">
                                Číst více
                            </a>
                        </div>
                    </div>
                </article>
            `;
        },

        filterByCategory(categorySlug) {
            blogState.selectedCategory = categorySlug;
            blogState.searchTerm = '';
            blogState.currentPage = 1;
            
            // Update UI
            if (elements.categoryFilter) {
                elements.categoryFilter.value = categorySlug;
            }
            if (elements.searchInput) {
                elements.searchInput.value = '';
            }

            this.filterAndRenderPosts();
            
            // Scroll to posts
            const postsSection = document.querySelector('.all-posts');
            if (postsSection) {
                postsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        },

        searchByTag(tag) {
            blogState.searchTerm = tag;
            blogState.selectedCategory = '';
            blogState.currentPage = 1;
            
            // Update UI
            if (elements.searchInput) {
                elements.searchInput.value = tag;
            }
            if (elements.categoryFilter) {
                elements.categoryFilter.value = '';
            }

            this.filterAndRenderPosts();
            
            // Update tag visual state
            document.querySelectorAll('.tag').forEach(tagEl => {
                tagEl.classList.toggle('active', tagEl.dataset.tag === tag);
            });
        },

        clearFilters() {
            blogState.searchTerm = '';
            blogState.selectedCategory = '';
            blogState.sortBy = 'newest';
            blogState.currentPage = 1;

            // Update UI
            if (elements.searchInput) elements.searchInput.value = '';
            if (elements.categoryFilter) elements.categoryFilter.value = '';
            if (elements.sortFilter) elements.sortFilter.value = 'newest';

            // Clear active tags
            document.querySelectorAll('.tag').forEach(tagEl => {
                tagEl.classList.remove('active');
            });

            this.filterAndRenderPosts();
        },

        async handleNewsletterSignup(e) {
            e.preventDefault();
            
            const form = e.target;
            const emailInput = form.querySelector('input[type="email"]');
            const submitBtn = form.querySelector('button[type="submit"]');
            const email = emailInput.value.trim();

            if (!this.validateEmail(email)) {
                this.showNotification('Prosím zadejte platnou emailovou adresu.', 'error');
                return;
            }

            // Show loading state
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Přihlašujem...';
            submitBtn.disabled = true;

            try {
                // Simulate API call
                await this.simulateNewsletterSignup(email);
                
                this.showNotification('Děkujeme za přihlášení k odběru novinek!', 'success');
                form.reset();
                
            } catch (error) {
                this.showNotification('Došlo k chybě při přihlašování. Zkuste to prosím znovu.', 'error');
            } finally {
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }
        },

        // Utility methods
        formatDate(dateString) {
            const date = new Date(dateString);
            const now = new Date();
            const diffTime = Math.abs(now - date);
            const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

            if (diffDays === 0) {
                return 'Dnes';
            } else if (diffDays === 1) {
                return 'Včera';
            } else if (diffDays < 7) {
                return `Před ${diffDays} dny`;
            } else {
                return date.toLocaleDateString('cs-CZ', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric'
                });
            }
        },

        getAuthorSlug(authorName) {
            return authorName
                .toLowerCase()
                .replace(/\s+/g, '-')
                .replace(/[^a-z0-9-]/g, '')
                .replace(/mudr-|mgr-|bc-|ing-/g, '');
        },

        validateEmail(email) {
            const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return re.test(email);
        },

        async simulateNewsletterSignup(email) {
            return new Promise((resolve) => {
                setTimeout(() => {
                    // Store in localStorage for demo
                    const subscribers = JSON.parse(localStorage.getItem('newsletter_subscribers') || '[]');
                    if (!subscribers.includes(email)) {
                        subscribers.push(email);
                        localStorage.setItem('newsletter_subscribers', JSON.stringify(subscribers));
                    }
                    resolve();
                }, 1500);
            });
        },

        showNotification(message, type = 'info') {
            if (window.DenziCareUtils && window.DenziCareUtils.showNotification) {
                window.DenziCareUtils.showNotification(message, type);
            } else {
                alert(message);
            }
        },

        showError(message) {
            if (elements.postsGrid) {
                elements.postsGrid.innerHTML = `
                    <div class="no-posts">
                        <h3>Chyba při načítání</h3>
                        <p>${message}</p>
                        <button class="btn btn-primary" onclick="blog.init()">
                            Zkusit znovu
                        </button>
                    </div>
                `;
            }
        },

        // Generate loading skeleton
        generateLoadingSkeleton(count = 6) {
            const skeleton = `
                <div class="post-skeleton">
                    <div class="skeleton-image loading-skeleton"></div>
                    <div class="skeleton-title loading-skeleton"></div>
                    <div class="skeleton-text loading-skeleton"></div>
                    <div class="skeleton-text loading-skeleton"></div>
                    <div class="skeleton-text loading-skeleton"></div>
                </div>
            `;
            return Array(count).fill(skeleton).join('');
        }
    };

    // SEO and Analytics
    const analytics = {
        trackPageView() {
            // Track blog page view
            if (typeof gtag !== 'undefined') {
                gtag('config', 'GA_MEASUREMENT_ID', {
                    page_title: 'Blog',
                    page_location: window.location.href
                });
            }
        },

        trackPostClick(postSlug, position) {
            // Track post clicks
            if (typeof gtag !== 'undefined') {
                gtag('event', 'select_content', {
                    content_type: 'blog_post',
                    content_id: postSlug,
                    position: position
                });
            }
        },

        trackSearch(searchTerm, resultCount) {
            // Track search queries
            if (typeof gtag !== 'undefined') {
                gtag('event', 'search', {
                    search_term: searchTerm,
                    result_count: resultCount
                });
            }
        }
    };

    // Initialize when DOM is ready
    document.addEventListener('DOMContentLoaded', () => {
        blog.init();
        analytics.trackPageView();
        
        // Make blog object available globally for template use
        window.blog = blog;
        
        console.log('Blog system loaded');
    });

    // Export for module use
    if (typeof module !== 'undefined' && module.exports) {
        module.exports = { blog, analytics };
    }

})();
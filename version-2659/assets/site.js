(function () {
    function ready(callback) {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', callback);
        } else {
            callback();
        }
    }

    function setupNavigation() {
        var toggle = document.querySelector('[data-nav-toggle]');
        var nav = document.querySelector('[data-site-nav]');
        if (!toggle || !nav) {
            return;
        }
        toggle.addEventListener('click', function () {
            nav.classList.toggle('is-open');
        });
    }

    function setupHeroCarousel() {
        var root = document.querySelector('[data-hero-carousel]');
        if (!root) {
            return;
        }
        var slides = Array.prototype.slice.call(root.querySelectorAll('[data-hero-slide]'));
        var dots = Array.prototype.slice.call(root.querySelectorAll('[data-hero-dot]'));
        if (slides.length <= 1) {
            return;
        }
        var current = 0;
        function show(index) {
            current = (index + slides.length) % slides.length;
            slides.forEach(function (slide, slideIndex) {
                slide.classList.toggle('is-active', slideIndex === current);
            });
            dots.forEach(function (dot, dotIndex) {
                dot.classList.toggle('is-active', dotIndex === current);
            });
        }
        dots.forEach(function (dot, index) {
            dot.addEventListener('click', function () {
                show(index);
            });
        });
        window.setInterval(function () {
            show(current + 1);
        }, 5600);
    }

    function setupImageFallbacks() {
        document.querySelectorAll('[data-cover-image]').forEach(function (image) {
            image.addEventListener('error', function () {
                image.classList.add('is-missing');
            });
        });
    }

    function setupCategoryFilter() {
        var input = document.querySelector('[data-filter-input]');
        var list = document.querySelector('[data-filter-list]');
        if (!input || !list) {
            return;
        }
        var cards = Array.prototype.slice.call(list.querySelectorAll('[data-movie-card]'));
        input.addEventListener('input', function () {
            var query = input.value.trim().toLowerCase();
            var visibleCount = 0;
            cards.forEach(function (card) {
                var text = (card.getAttribute('data-search') || '').toLowerCase();
                var matched = !query || text.indexOf(query) !== -1;
                card.style.display = matched ? '' : 'none';
                if (matched) {
                    visibleCount += 1;
                }
            });
            var empty = list.querySelector('[data-empty-result]');
            if (!visibleCount) {
                if (!empty) {
                    empty = document.createElement('div');
                    empty.className = 'no-results';
                    empty.setAttribute('data-empty-result', 'true');
                    empty.textContent = '没有找到匹配影片，请尝试更换关键词。';
                    list.appendChild(empty);
                }
            } else if (empty) {
                empty.remove();
            }
        });
    }

    function movieCardHtml(movie) {
        var tags = (movie.tags || []).slice(0, 4).map(function (tag) {
            return '<span>' + escapeHtml(tag) + '</span>';
        }).join('');
        return '' +
            '<article class="movie-card">' +
                '<a class="poster-frame" href="' + movie.url + '">' +
                    '<img src="' + movie.cover + '" alt="' + escapeHtml(movie.title) + '" loading="lazy" data-cover-image>' +
                    '<span class="poster-gradient"></span>' +
                    '<span class="card-category">' + escapeHtml(movie.category) + '</span>' +
                    '<span class="card-duration">' + escapeHtml(movie.duration) + '</span>' +
                    '<span class="play-dot">▶</span>' +
                '</a>' +
                '<div class="movie-card-body">' +
                    '<a class="movie-title" href="' + movie.url + '">' + escapeHtml(movie.title) + '</a>' +
                    '<p class="movie-meta">' + escapeHtml(movie.year) + ' · ' + escapeHtml(movie.region) + ' · ' + escapeHtml(movie.type) + '</p>' +
                    '<p class="movie-one-line">' + escapeHtml(movie.oneLine) + '</p>' +
                    '<div class="movie-tags">' + tags + '</div>' +
                    '<div class="movie-card-foot"><span>' + escapeHtml(movie.viewsText) + ' 次观看</span><a href="' + movie.categoryUrl + '">进入分类</a></div>' +
                '</div>' +
            '</article>';
    }

    function escapeHtml(value) {
        return String(value || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }

    function setupSearchPage() {
        var results = document.querySelector('[data-search-results]');
        var status = document.querySelector('[data-search-status]');
        if (!results || !window.MOVIE_SEARCH_DATA) {
            return;
        }
        var params = new URLSearchParams(window.location.search);
        var query = (params.get('q') || '').trim().toLowerCase();
        var formInput = document.querySelector('.search-page-form input[name="q"]');
        if (formInput) {
            formInput.value = params.get('q') || '';
        }
        if (!query) {
            results.innerHTML = '<div class="no-results">请输入关键词进行检索。</div>';
            return;
        }
        var matched = window.MOVIE_SEARCH_DATA.filter(function (movie) {
            return movie.searchText.toLowerCase().indexOf(query) !== -1;
        }).slice(0, 96);
        if (status) {
            status.textContent = '共找到 ' + matched.length + ' 条相关结果。';
        }
        if (!matched.length) {
            results.innerHTML = '<div class="no-results">没有找到匹配影片，请尝试搜索地区、年份、类型或标签。</div>';
            return;
        }
        results.innerHTML = matched.map(movieCardHtml).join('');
        setupImageFallbacks();
    }

    ready(function () {
        setupNavigation();
        setupHeroCarousel();
        setupImageFallbacks();
        setupCategoryFilter();
        setupSearchPage();
    });
})();

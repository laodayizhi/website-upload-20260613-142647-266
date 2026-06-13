(function () {
  var toggle = document.querySelector('[data-menu-toggle]');
  var mobileNav = document.querySelector('[data-mobile-nav]');

  if (toggle && mobileNav) {
    toggle.addEventListener('click', function () {
      mobileNav.classList.toggle('is-open');
    });
  }

  var hero = document.querySelector('[data-hero]');

  if (hero) {
    var slides = Array.prototype.slice.call(hero.querySelectorAll('[data-hero-slide]'));
    var dots = Array.prototype.slice.call(hero.querySelectorAll('[data-hero-dot]'));
    var activeIndex = 0;
    var timer = null;

    var showSlide = function (index) {
      if (!slides.length) {
        return;
      }

      activeIndex = (index + slides.length) % slides.length;

      slides.forEach(function (slide, slideIndex) {
        slide.classList.toggle('is-active', slideIndex === activeIndex);
      });

      dots.forEach(function (dot, dotIndex) {
        dot.classList.toggle('is-active', dotIndex === activeIndex);
      });
    };

    var startHero = function () {
      timer = window.setInterval(function () {
        showSlide(activeIndex + 1);
      }, 5200);
    };

    dots.forEach(function (dot, index) {
      dot.addEventListener('click', function () {
        showSlide(index);
        if (timer) {
          window.clearInterval(timer);
        }
        startHero();
      });
    });

    startHero();
  }

  var panels = Array.prototype.slice.call(document.querySelectorAll('[data-filter-panel]'));

  panels.forEach(function (panel) {
    var scope = panel.parentElement || document;
    var input = panel.querySelector('[data-search-input]');
    var yearSelect = panel.querySelector('[data-filter-year]');
    var regionSelect = panel.querySelector('[data-filter-region]');
    var categorySelect = panel.querySelector('[data-filter-category]');
    var resetButton = panel.querySelector('[data-filter-reset]');
    var empty = panel.querySelector('[data-no-result]');
    var cards = Array.prototype.slice.call(scope.querySelectorAll('[data-movie-card]'));

    var params = new URLSearchParams(window.location.search);
    var keyword = params.get('keyword');

    if (keyword && input) {
      input.value = keyword;
    }

    var applyFilters = function () {
      var query = input ? input.value.trim().toLowerCase() : '';
      var year = yearSelect ? yearSelect.value : '';
      var region = regionSelect ? regionSelect.value : '';
      var category = categorySelect ? categorySelect.value : '';
      var visible = 0;

      cards.forEach(function (card) {
        var haystack = [
          card.dataset.title || '',
          card.dataset.genre || '',
          card.dataset.tags || '',
          card.dataset.region || '',
          card.dataset.year || '',
          card.dataset.category || ''
        ].join(' ').toLowerCase();
        var cardYear = card.dataset.year || '';
        var cardRegion = card.dataset.region || '';
        var cardCategory = card.dataset.category || '';
        var yearMatch = true;

        if (year === 'older') {
          var numericYear = parseInt(cardYear, 10);
          yearMatch = !numericYear || numericYear < 2020;
        } else if (year) {
          yearMatch = cardYear === year;
        }

        var matches = (!query || haystack.indexOf(query) !== -1) &&
          yearMatch &&
          (!region || cardRegion.indexOf(region) !== -1) &&
          (!category || cardCategory === category);

        card.classList.toggle('is-hidden', !matches);

        if (matches) {
          visible += 1;
        }
      });

      if (empty) {
        empty.hidden = visible !== 0;
      }
    };

    [input, yearSelect, regionSelect, categorySelect].forEach(function (control) {
      if (!control) {
        return;
      }

      control.addEventListener('input', applyFilters);
      control.addEventListener('change', applyFilters);
    });

    if (resetButton) {
      resetButton.addEventListener('click', function () {
        if (input) {
          input.value = '';
        }
        if (yearSelect) {
          yearSelect.value = '';
        }
        if (regionSelect) {
          regionSelect.value = '';
        }
        if (categorySelect) {
          categorySelect.value = '';
        }
        applyFilters();
      });
    }

    applyFilters();
  });
}());

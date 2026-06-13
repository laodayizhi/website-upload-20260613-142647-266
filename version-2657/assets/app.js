const ready = (callback) => {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", callback);
  } else {
    callback();
  }
};

ready(() => {
  const menuButton = document.querySelector("[data-menu-button]");
  const mobileMenu = document.querySelector("[data-mobile-menu]");

  if (menuButton && mobileMenu) {
    menuButton.addEventListener("click", () => {
      const isOpen = mobileMenu.classList.toggle("is-open");
      document.body.classList.toggle("menu-open", isOpen);
      menuButton.setAttribute("aria-expanded", String(isOpen));
    });
  }

  document.querySelectorAll("[data-search-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      const input = form.querySelector("input[type='search']");
      if (!input || !input.value.trim()) {
        event.preventDefault();
        return;
      }
      form.action = "./search.html";
    });
  });

  const slides = Array.from(document.querySelectorAll("[data-hero-slide]"));
  const dots = Array.from(document.querySelectorAll("[data-hero-dot]"));
  const previous = document.querySelector("[data-hero-prev]");
  const next = document.querySelector("[data-hero-next]");

  if (slides.length) {
    let current = 0;
    let timer = null;

    const setSlide = (index) => {
      current = (index + slides.length) % slides.length;
      slides.forEach((slide, slideIndex) => {
        slide.classList.toggle("is-active", slideIndex === current);
      });
      dots.forEach((dot, dotIndex) => {
        dot.classList.toggle("is-active", dotIndex === current);
      });
    };

    const start = () => {
      stop();
      timer = window.setInterval(() => setSlide(current + 1), 5200);
    };

    const stop = () => {
      if (timer) {
        window.clearInterval(timer);
      }
    };

    dots.forEach((dot, index) => {
      dot.addEventListener("click", () => {
        setSlide(index);
        start();
      });
    });

    if (previous) {
      previous.addEventListener("click", () => {
        setSlide(current - 1);
        start();
      });
    }

    if (next) {
      next.addEventListener("click", () => {
        setSlide(current + 1);
        start();
      });
    }

    setSlide(0);
    start();
  }

  const filterRoot = document.querySelector("[data-filter-root]");

  if (filterRoot) {
    const queryInput = filterRoot.querySelector("[data-filter-query]");
    const yearSelect = filterRoot.querySelector("[data-filter-year]");
    const typeSelect = filterRoot.querySelector("[data-filter-type]");
    const regionSelect = filterRoot.querySelector("[data-filter-region]");
    const cards = Array.from(filterRoot.querySelectorAll("[data-movie-card]"));
    const params = new URLSearchParams(window.location.search);
    const initialQuery = params.get("q") || "";

    if (queryInput && initialQuery) {
      queryInput.value = initialQuery;
    }

    const normalize = (value) => String(value || "").trim().toLowerCase();

    const applyFilter = () => {
      const query = normalize(queryInput ? queryInput.value : "");
      const year = yearSelect ? yearSelect.value : "";
      const type = typeSelect ? typeSelect.value : "";
      const region = regionSelect ? regionSelect.value : "";

      cards.forEach((card) => {
        const text = normalize(card.textContent);
        const matchesQuery = !query || text.includes(query);
        const matchesYear = !year || card.dataset.year === year;
        const matchesType = !type || card.dataset.type === type;
        const matchesRegion = !region || card.dataset.region === region;
        card.classList.toggle("hidden-by-filter", !(matchesQuery && matchesYear && matchesType && matchesRegion));
      });
    };

    [queryInput, yearSelect, typeSelect, regionSelect].forEach((control) => {
      if (control) {
        control.addEventListener("input", applyFilter);
        control.addEventListener("change", applyFilter);
      }
    });

    applyFilter();
  }
});

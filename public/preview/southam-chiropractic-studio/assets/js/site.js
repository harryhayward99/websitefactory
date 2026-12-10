const header = document.querySelector(".site-header");
const toggle = document.querySelector(".menu-toggle");
if (toggle && header) {
  toggle.addEventListener("click", () => {
    const open = header.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.textContent = open ? "Close" : "Menu";
  });
}

document.querySelectorAll(".treat-nav button").forEach((button) => {
  button.addEventListener("click", () => {
    const id = button.dataset.treat;
    const closing = button.getAttribute("aria-expanded") === "true" && window.matchMedia("(max-width: 980px)").matches;
    document.querySelectorAll(".treat-nav button").forEach((item) => {
      const on = !closing && item === button;
      item.setAttribute("aria-pressed", on ? "true" : "false");
      item.setAttribute("aria-expanded", on ? "true" : "false");
    });
    document.querySelectorAll("[data-panel]").forEach((panel) => {
      panel.hidden = closing || panel.dataset.panel !== id;
    });
    document.querySelectorAll(".treat-stage img").forEach((img) => {
      img.classList.toggle("is-on", !closing && img.dataset.treat === id);
    });
  });
});

document.querySelectorAll(".visit-board").forEach((board) => {
  const rails = board.querySelectorAll(".visit-rail");
  const shows = board.querySelectorAll(".visit-show");
  rails.forEach((rail) => {
    rail.addEventListener("click", () => {
      const id = rail.dataset.stat;
      rails.forEach((item) => item.setAttribute("aria-pressed", item === rail ? "true" : "false"));
      shows.forEach((show) => show.classList.toggle("is-on", show.dataset.stat === id));
    });
  });
});

document.querySelectorAll(".review-board").forEach((board) => {
  const picks = [...board.querySelectorAll(".review-pick")];
  const photos = [...board.querySelectorAll(".review-photo")];
  const quotes = [...board.querySelectorAll(".review-quote")];
  const setActive = (index) => {
    const i = (index + picks.length) % picks.length;
    board.dataset.active = String(i);
    picks.forEach((pick, n) => pick.setAttribute("aria-selected", n === i ? "true" : "false"));
    photos.forEach((photo, n) => photo.classList.toggle("is-on", n === i));
    quotes.forEach((quote, n) => quote.classList.toggle("is-on", n === i));
  };
  picks.forEach((pick, index) => pick.addEventListener("click", () => setActive(index)));
  board.querySelector(".review-prev")?.addEventListener("click", () => setActive(Number(board.dataset.active || 0) - 1));
  board.querySelector(".review-next")?.addEventListener("click", () => setActive(Number(board.dataset.active || 0) + 1));
  setActive(0);
});

const form = document.querySelector("[data-contact-form]");
if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const note = form.querySelector(".form-note");
    if (note) note.textContent = "This preview does not send enquiries. Please book online or call Southam Chiropractic.";
  });
}

const fronds = document.querySelectorAll(".frond:not(.wind)");
if (fronds.length) {
  let frame = 0;
  const placeFronds = () => {
    frame = 0;
    const view = window.innerHeight;
    fronds.forEach((frond) => {
      const rect = frond.getBoundingClientRect();
      const anchor = rect.top + window.scrollY;
      const traveled = Math.max(0, window.scrollY - Math.max(0, anchor - view * 0.8));
      const heroLeaf = frond.classList.contains("a");
      const tilt = Math.min(heroLeaf ? 22 : 12, traveled * (heroLeaf ? 0.08 : 0.02));
      frond.style.setProperty("--tilt", `${tilt.toFixed(2)}deg`);
    });
  };
  window.addEventListener("scroll", () => {
    if (!frame) frame = requestAnimationFrame(placeFronds);
  }, { passive: true });
  placeFronds();
}

if (window.matchMedia("(hover: hover)").matches) {
  document.querySelectorAll(".nav details").forEach((menu) => {
    menu.addEventListener("mouseenter", () => { menu.open = true; });
    menu.addEventListener("mouseleave", () => { menu.open = false; });
  });
}

(() => {
  const targets = document.querySelectorAll(
    "main > section:not(.hero), main > header.page-hero, .site-footer .footer-inner"
  );
  if (!targets.length) return;
  if (!("IntersectionObserver" in window)) return;
  targets.forEach((el) => el.classList.add("reveal"));
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -32px 0px" }
  );
  targets.forEach((el) => io.observe(el));
})();

(() => {
  const syncMore = (quote) => {
    const body = quote.querySelector(".review-body");
    const btn = quote.querySelector(".quote-more");
    if (!body || !btn) return;
    const expanded = quote.classList.contains("is-expanded");
    if (expanded) {
      btn.hidden = false;
      btn.textContent = "Read less";
      btn.setAttribute("aria-expanded", "true");
      return;
    }
    btn.textContent = "Read more";
    btn.setAttribute("aria-expanded", "false");
    btn.hidden = body.scrollHeight <= body.clientHeight + 1;
  };
  document.querySelectorAll(".review-board").forEach((board) => {
    const quotes = [...board.querySelectorAll(".review-quote")];
    quotes.forEach((quote) => {
      const btn = quote.querySelector(".quote-more");
      btn?.addEventListener("click", () => {
        quote.classList.toggle("is-expanded");
        syncMore(quote);
      });
    });
    const refresh = () => {
      quotes.forEach((quote) => {
        if (!quote.classList.contains("is-on")) quote.classList.remove("is-expanded");
        syncMore(quote);
      });
    };
    board.addEventListener("click", (event) => {
      if (event.target.closest(".review-pick, .review-prev, .review-next")) {
        requestAnimationFrame(refresh);
      }
    });
    window.addEventListener("resize", refresh);
    refresh();
  });
})();

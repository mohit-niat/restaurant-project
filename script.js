/**
 * ============================================================================
 * THE SAFFRON TABLE — INTERACTIVE FUNCTIONALITY (Vanilla JavaScript)
 * ============================================================================
 * Update RESTAURANT_CONFIG below with your real business details before launch.
 */

"use strict";

const RESTAURANT_CONFIG = {
  name: "The Saffron Table",
  // PLACEHOLDER WhatsApp number (digits only with country code, no + or spaces)
  whatsappNumber: "15550102026",
  phoneDisplay: "+1 (555) 010-2026",
  email: "hello@thesaffrontable.example",
  address: "123 Heritage Spice Lane, Culinary Quarter, Sample City, ST 00000"
};

/**
 * Signature dish catalogue powering the accessible Dish Detail Modal.
 * Prices are illustrative placeholders — replace with real menu pricing.
 */
const SIGNATURE_DISHES = {
  "butter-chicken": {
    title: "Smoked Old Delhi Butter Chicken",
    category: "Royal Curry • Chef's Signature",
    price: "$24",
    image: "images/dish-butter-chicken.jpg",
    alt: "Smoked Old Delhi Butter Chicken topped with a swirl of cream beside garlic naan.",
    description:
      "Free-range chicken marinated overnight in spiced yogurt, roasted over glowing charcoal, and folded gently into a silky heirloom tomato, cashew, and kasuri methi sauce finished with saffron-infused butter.",
    pairing: "Blistered Garlic Naan & House Cucumber Raita",
    notes: "Contains dairy and tree nuts (cashews). Mild-to-medium warmth; gluten-friendly option available."
  },
  "saffron-biryani": {
    title: "Hyderabadi Saffron Dum Biryani",
    category: "Clay Handi Rice • Chef's Pick",
    price: "$26",
    image: "images/dish-biryani.jpg",
    alt: "Hyderabadi Saffron Dum Biryani inside a terracotta clay handi.",
    description:
      "Aged long-grain basmati rice layered with marinated chicken or tender spiced jackfruit, Kashmiri saffron milk, crispy golden shallots, toasted cashews, and fresh mint — sealed beneath flaky dough and slow-steamed tableside.",
    pairing: "Mirchi Ka Salan & Roasted Cumin Raita",
    notes: "Available in Chicken or Vegetarian Jackfruit. Contains tree nuts and dairy (ghee)."
  },
  "rogan-josh": {
    title: "Kashmiri Lamb Rogan Josh",
    category: "Royal Curry • Slow-Braised",
    price: "$28",
    image: "images/dish-rogan-josh.jpg",
    alt: "Kashmiri Lamb Rogan Josh garnished with ginger juliennes and toasted almonds.",
    description:
      "Bone-in and boneless lamb shoulder braised slowly for hours with vibrant Kashmiri red chillies, ground fennel, dry ginger, black cardamom, and cloves, finished with toasted slivered almonds.",
    pairing: "Saffron Pulao or Flaky Buttered Kulcha",
    notes: "Rich aromatic warmth. Dairy-free and gluten-friendly preparation available on request."
  },
  "paneer-tikka": {
    title: "Malabar Saffron Paneer Masala",
    category: "Signature Paneer • Vegetarian",
    price: "$21",
    image: "images/dish-paneer-tikka.jpg",
    alt: "Golden Malabar Saffron Paneer Masala with seared cottage cheese cubes and bell peppers.",
    description:
      "Thick-cut house-pressed cottage cheese seared golden with sweet red bell peppers and gently folded into a silky saffron, vine-tomato, and toasted fenugreek sauce with fresh mint and coriander.",
    pairing: "Steamed Basmati Rice or Flaky Garlic Naan",
    notes: "Vegetarian and gluten-friendly. Contains dairy."
  },
  "dal-makhani": {
    title: "24-Hour Dal Makhani",
    category: "Royal Curry • Vegetarian",
    price: "$19",
    image: "images/dish-dal-makhani.jpg",
    alt: "24-Hour Dal Makhani served in a hammered copper bowl beside garlic kulcha.",
    description:
      "Whole black urad lentils simmered gently overnight atop dying tandoor embers with slow-reduced vine tomatoes, cultured butter, sweet cream, and fresh ginger juliennes for an unmistakably velvety finish.",
    pairing: "Tandoori Roti or Buttered Garlic Kulcha",
    notes: "Vegetarian and gluten-friendly. Contains dairy; vegan lentil option available on request."
  },
  "gulab-jamun": {
    title: "Saffron Pistachio Gulab Jamun",
    category: "Dessert • Sweet Finale",
    price: "$12",
    image: "images/dish-gulab-jamun.jpg",
    alt: "Saffron Pistachio Gulab Jamun in cardamom rose syrup with dried rose petals.",
    description:
      "Delicate golden-brown milk dumplings served warm in fragrant Kashmiri saffron, green cardamom, and rosewater syrup, garnished with crushed roasted pistachios and dried edible rose petals.",
    pairing: "House-Brewed Spiced Masala Chai",
    notes: "Vegetarian. Contains dairy, gluten, and tree nuts (pistachios)."
  }
};

/**
 * Curated gallery images powering the keyboard-accessible Lightbox Modal.
 */
const GALLERY_ITEMS = [
  {
    src: "images/gallery-tandoor.jpg",
    alt: "Freshly blistered garlic naan lifted from a glowing clay tandoor oven.",
    title: "Live Clay Tandoor",
    subtitle: "Hand-stretched garlic naan blistered to order over glowing charcoal embers."
  },
  {
    src: "images/gallery-spices.jpg",
    alt: "Slow-cooked Indian curry framed by whole cardamom, cloves, fennel, and roasted spices.",
    title: "Heritage Spices & Copperware",
    subtitle: "Whole cardamom, cloves, fennel, and roasted spices grounding every curry."
  },
  {
    src: "images/about-interior.jpg",
    alt: "Lime-washed plaster arches, dark walnut dining tables, and warm brass pendant lamps.",
    title: "The Dining Room",
    subtitle: "Warm modern architecture designed for families, couples, and unhurried evenings."
  },
  {
    src: "images/gallery-tablescape.jpg",
    alt: "Warm candlelit evening table setting with matte terracotta stoneware and brass flatware.",
    title: "Evening Ambiance",
    subtitle: "Intimate warm lighting crafted for anniversaries, family feasts, and relaxed dinners."
  },
  {
    src: "images/dish-biryani.jpg",
    alt: "Steaming Hyderabadi saffron dum biryani served in a clay handi.",
    title: "The Handi Unsealing",
    subtitle: "Our signature saffron dum biryani cracked open right at the table."
  },
  {
    src: "images/hero-feast.jpg",
    alt: "Candlelit dining spread of butter chicken, biryani, garlic naan, and chutneys.",
    title: "Made to Be Shared",
    subtitle: "Abundant royal curries, chutneys, and warm tandoor breads for the whole table."
  }
];

/* ============================================================================
   HELPER UTILITIES
   ============================================================================ */

/**
 * Builds a properly encoded WhatsApp enquiry URL using the placeholder number.
 */
function buildWhatsAppUrl(message) {
  const cleanNumber = RESTAURANT_CONFIG.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

let toastTimer = null;

/**
 * Displays a gentle, accessible live-region toast notification.
 */
function showToast(message) {
  const toast = document.getElementById("site-toast");
  if (!toast) return;

  toast.textContent = message;
  toast.hidden = false;

  if (toastTimer) {
    window.clearTimeout(toastTimer);
  }
  toastTimer = window.setTimeout(() => {
    toast.hidden = true;
  }, 4600);
}

/**
 * Keeps Tab keyboard focus neatly inside an open modal dialog.
 */
function trapFocus(container, event) {
  if (event.key !== "Tab") return;

  const focusable = container.querySelectorAll(
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
  );
  if (!focusable.length) return;

  const first = focusable[0];
  const last = focusable[focusable.length - 1];

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

/* ============================================================================
   INITIALIZATION
   ============================================================================ */
document.addEventListener("DOMContentLoaded", () => {
  initDynamicYear();
  initWhatsAppLinks();
  initToastTriggers();
  initStickyHeaderAndActiveNav();
  initMobileDrawer();
  initScrollFocusLinks();
  initScrollReveal();
  initDishFilters();
  initDishModal();
  initGalleryLightbox();
  initReservationForm();
});

function initDynamicYear() {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

function initWhatsAppLinks() {
  document.querySelectorAll(".js-whatsapp-link").forEach((link) => {
    const customMsg =
      link.getAttribute("data-whatsapp-message") ||
      `Hello ${RESTAURANT_CONFIG.name}, I would like to make an enquiry.`;
    link.setAttribute("href", buildWhatsAppUrl(customMsg));
  });
}

function initToastTriggers() {
  document.querySelectorAll(".js-toast-trigger").forEach((btn) => {
    btn.addEventListener("click", () => {
      const msg = btn.getAttribute("data-toast-message");
      if (msg) showToast(msg);
    });
  });
}

/* ============================================================================
   HEADER SCROLL STATE & ACTIVE SECTION HIGHLIGHT
   ============================================================================ */
function initStickyHeaderAndActiveNav() {
  const header = document.getElementById("site-header");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  function updateHeader() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 40);
    if (window.scrollY < 160) {
      navLinks.forEach((link) => link.classList.remove("is-active"));
    }
  }

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  if ("IntersectionObserver" in window && sections.length) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeId = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === activeId);
          });
        });
      },
      { rootMargin: "-38% 0px -52% 0px", threshold: 0 }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  }
}

/* ============================================================================
   ACCESSIBLE MOBILE NAVIGATION DRAWER
   ============================================================================ */
function initMobileDrawer() {
  const toggleBtn = document.getElementById("nav-toggle");
  const closeBtn = document.getElementById("nav-close");
  const drawer = document.getElementById("mobile-drawer");
  const backdrop = document.getElementById("drawer-backdrop");
  if (!toggleBtn || !drawer || !backdrop) return;

  function setDrawerOpen(isOpen) {
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
    toggleBtn.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    drawer.classList.toggle("is-open", isOpen);
    backdrop.classList.toggle("is-open", isOpen);
    drawer.setAttribute("aria-hidden", String(!isOpen));
    document.body.classList.toggle("no-scroll", isOpen);

    if (isOpen) {
      drawer.scrollTop = 0;
      const focusTarget = closeBtn || drawer.querySelector("a");
      if (focusTarget) focusTarget.focus();
    }
  }

  toggleBtn.addEventListener("click", () => {
    const isExpanded = toggleBtn.getAttribute("aria-expanded") === "true";
    setDrawerOpen(!isExpanded);
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      setDrawerOpen(false);
      toggleBtn.focus();
    });
  }

  backdrop.addEventListener("click", () => {
    setDrawerOpen(false);
    toggleBtn.focus();
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setDrawerOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (drawer.classList.contains("is-open")) {
      if (event.key === "Escape") {
        setDrawerOpen(false);
        toggleBtn.focus();
      } else {
        trapFocus(drawer, event);
      }
    }
  });

  // Close drawer gracefully when resizing back to desktop
  window.addEventListener("resize", () => {
    if (window.innerWidth >= 960 && drawer.classList.contains("is-open")) {
      setDrawerOpen(false);
    }
  });
}

/* ============================================================================
   SMOOTH CTA SCROLL + FORM HIGHLIGHT FOCUS
   ============================================================================ */
function initScrollFocusLinks() {
  document.querySelectorAll("[data-scroll-focus]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const targetInputId = trigger.getAttribute("data-scroll-focus");
      const bookingCard = document.getElementById("reserve-form");

      if (bookingCard) {
        bookingCard.classList.remove("is-highlighted");
        window.setTimeout(() => {
          bookingCard.classList.add("is-highlighted");
          window.setTimeout(() => bookingCard.classList.remove("is-highlighted"), 2000);
        }, 420);
      }

      if (targetInputId) {
        const input = document.getElementById(targetInputId);
        if (input) {
          window.setTimeout(() => input.focus({ preventScroll: true }), 550);
        }
      }
    });
  });
}

/* ============================================================================
   SUBTLE SCROLL REVEAL ANIMATIONS
   ============================================================================ */
function initScrollReveal() {
  const revealItems = document.querySelectorAll(".reveal");
  if (!revealItems.length) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.06, rootMargin: "0px 0px -20px 0px" }
  );

  revealItems.forEach((el) => observer.observe(el));
}

/* ============================================================================
   SIGNATURE DISHES CATEGORY FILTER
   ============================================================================ */
function initDishFilters() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const dishCards = document.querySelectorAll(".dish-card");
  if (!filterButtons.length || !dishCards.length) return;

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selected = button.getAttribute("data-filter");

      filterButtons.forEach((btn) => {
        const isActive = btn === button;
        btn.classList.toggle("is-active", isActive);
        btn.setAttribute("aria-pressed", String(isActive));
      });

      dishCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        const matches = selected === "all" || category === selected;
        card.classList.toggle("is-hidden", !matches);
        if (matches) {
          card.classList.add("is-visible");
        }
      });
    });
  });
}

/* ============================================================================
   SIGNATURE DISH DETAIL MODAL
   ============================================================================ */
function initDishModal() {
  const modal = document.getElementById("dish-modal");
  if (!modal) return;

  const imgEl = document.getElementById("dish-modal-img");
  const categoryEl = document.getElementById("dish-modal-category");
  const titleEl = document.getElementById("dish-modal-title");
  const priceEl = document.getElementById("dish-modal-price");
  const descEl = document.getElementById("dish-modal-desc");
  const pairingEl = document.getElementById("dish-modal-pairing");
  const notesEl = document.getElementById("dish-modal-notes");
  const reserveBtn = document.getElementById("dish-modal-reserve");
  const whatsappLink = document.getElementById("dish-modal-whatsapp");

  let lastTrigger = null;
  let activeDishTitle = "";

  function openDishModal(dishId, trigger) {
    const dish = SIGNATURE_DISHES[dishId];
    if (!dish) return;

    lastTrigger = trigger || null;
    activeDishTitle = dish.title;

    imgEl.src = dish.image;
    imgEl.alt = dish.alt;
    categoryEl.textContent = dish.category;
    titleEl.textContent = dish.title;
    priceEl.textContent = dish.price;
    descEl.textContent = dish.description;
    pairingEl.textContent = dish.pairing;
    notesEl.textContent = dish.notes;
    whatsappLink.href = buildWhatsAppUrl(
      `Hello ${RESTAURANT_CONFIG.name}, I have a question about "${dish.title}" from your signature menu.`
    );

    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");

    const closeBtn = modal.querySelector(".modal-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeDishModal() {
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
    if (lastTrigger) {
      lastTrigger.focus();
      lastTrigger = null;
    }
  }

  document.querySelectorAll(".js-open-dish").forEach((btn) => {
    btn.addEventListener("click", () => {
      openDishModal(btn.getAttribute("data-dish-id"), btn);
    });
  });

  modal.querySelectorAll('[data-close-modal="dish-modal"]').forEach((el) => {
    el.addEventListener("click", closeDishModal);
  });

  if (reserveBtn) {
    reserveBtn.addEventListener("click", () => {
      closeDishModal();
      const notesField = document.getElementById("booking-notes");
      const nameField = document.getElementById("guest-name");
      const bookingCard = document.getElementById("reserve-form");

      if (notesField && activeDishTitle) {
        const prefill = `Would love to enjoy the ${activeDishTitle}.`;
        notesField.value = notesField.value.trim()
          ? `${notesField.value.trim()} ${prefill}`
          : prefill;
      }

      if (bookingCard) {
        bookingCard.scrollIntoView({ behavior: "smooth", block: "start" });
        bookingCard.classList.add("is-highlighted");
        window.setTimeout(() => bookingCard.classList.remove("is-highlighted"), 2000);
      }

      if (nameField) {
        window.setTimeout(() => nameField.focus({ preventScroll: true }), 550);
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (modal.hidden) return;
    if (event.key === "Escape") {
      closeDishModal();
    } else {
      trapFocus(modal, event);
    }
  });
}

/* ============================================================================
   GALLERY LIGHTBOX VIEWER
   ============================================================================ */
function initGalleryLightbox() {
  const lightbox = document.getElementById("gallery-lightbox");
  if (!lightbox) return;

  const imgEl = document.getElementById("lightbox-img");
  const titleEl = document.getElementById("lightbox-title");
  const subtitleEl = document.getElementById("lightbox-subtitle");
  const counterEl = document.getElementById("lightbox-counter");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");

  let currentIndex = 0;
  let lastTrigger = null;

  function renderSlide(index) {
    const total = GALLERY_ITEMS.length;
    currentIndex = ((index % total) + total) % total;
    const item = GALLERY_ITEMS[currentIndex];

    imgEl.src = item.src;
    imgEl.alt = item.alt;
    titleEl.textContent = item.title;
    subtitleEl.textContent = item.subtitle;
    counterEl.textContent = `${currentIndex + 1} / ${total}`;
  }

  function openLightbox(index, trigger) {
    lastTrigger = trigger || null;
    renderSlide(index);
    lightbox.hidden = false;
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");

    const closeBtn = lightbox.querySelector(".lightbox-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
    if (lastTrigger) {
      lastTrigger.focus();
      lastTrigger = null;
    }
  }

  document.querySelectorAll("[data-gallery-index]").forEach((tile) => {
    tile.addEventListener("click", () => {
      const idx = Number(tile.getAttribute("data-gallery-index"));
      openLightbox(idx, tile);
    });
  });

  if (prevBtn) prevBtn.addEventListener("click", () => renderSlide(currentIndex - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => renderSlide(currentIndex + 1));

  lightbox.querySelectorAll('[data-close-modal="gallery-lightbox"]').forEach((el) => {
    el.addEventListener("click", closeLightbox);
  });

  document.addEventListener("keydown", (event) => {
    if (lightbox.hidden) return;
    if (event.key === "Escape") {
      closeLightbox();
    } else if (event.key === "ArrowLeft") {
      renderSlide(currentIndex - 1);
    } else if (event.key === "ArrowRight") {
      renderSlide(currentIndex + 1);
    } else {
      trapFocus(lightbox, event);
    }
  });
}

/* ============================================================================
   TABLE BOOKING ENQUIRY FORM (VALIDATION + WHATSAPP PRE-FILL)
   ============================================================================ */
function initReservationForm() {
  const form = document.getElementById("reservation-form");
  const successPanel = document.getElementById("booking-success");
  const summaryEl = document.getElementById("booking-success-summary");
  const whatsappSendBtn = document.getElementById("booking-whatsapp-send");
  const resetBtn = document.getElementById("booking-reset-btn");
  const dateInput = document.getElementById("booking-date");

  if (!form || !successPanel) return;

  // Set minimum selectable date to today (local time)
  if (dateInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    const minDate = `${yyyy}-${mm}-${dd}`;
    dateInput.setAttribute("min", minDate);
  }

  function setFieldError(inputId, errorId, message) {
    const input = document.getElementById(inputId);
    const errorEl = document.getElementById(errorId);
    if (input) {
      input.setAttribute("aria-invalid", message ? "true" : "false");
    }
    if (errorEl) {
      errorEl.textContent = message;
    }
  }

  function clearAllErrors() {
    setFieldError("guest-name", "guest-name-error", "");
    setFieldError("guest-contact", "guest-contact-error", "");
    setFieldError("booking-date", "booking-date-error", "");
    setFieldError("booking-time", "booking-time-error", "");
    setFieldError("guest-count", "guest-count-error", "");
  }

  function formatDisplayDate(isoDate) {
    if (!isoDate) return "";
    const [year, month, day] = isoDate.split("-").map(Number);
    const date = new Date(year, month - 1, day);
    return date.toLocaleDateString(undefined, {
      weekday: "short",
      month: "long",
      day: "numeric",
      year: "numeric"
    });
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    clearAllErrors();

    const name = document.getElementById("guest-name").value.trim();
    const contact = document.getElementById("guest-contact").value.trim();
    const dateVal = document.getElementById("booking-date").value;
    const timeVal = document.getElementById("booking-time").value;
    const guests = document.getElementById("guest-count").value;
    const occasion = document.getElementById("booking-occasion").value;
    const notes = document.getElementById("booking-notes").value.trim();

    let firstInvalidId = null;

    if (name.length < 2) {
      setFieldError("guest-name", "guest-name-error", "Please enter your full name.");
      firstInvalidId = firstInvalidId || "guest-name";
    }

    if (contact.length < 5) {
      setFieldError("guest-contact", "guest-contact-error", "Please enter a phone number or email.");
      firstInvalidId = firstInvalidId || "guest-contact";
    }

    if (!dateVal) {
      setFieldError("booking-date", "booking-date-error", "Please choose your preferred date.");
      firstInvalidId = firstInvalidId || "booking-date";
    } else if (dateInput && dateVal < dateInput.getAttribute("min")) {
      setFieldError("booking-date", "booking-date-error", "Please select today or a future date.");
      firstInvalidId = firstInvalidId || "booking-date";
    }

    if (!timeVal) {
      setFieldError("booking-time", "booking-time-error", "Please choose a dining time.");
      firstInvalidId = firstInvalidId || "booking-time";
    }

    if (!guests) {
      setFieldError("guest-count", "guest-count-error", "Please select the number of guests.");
      firstInvalidId = firstInvalidId || "guest-count";
    }

    if (firstInvalidId) {
      document.getElementById(firstInvalidId).focus();
      return;
    }

    const readableDate = formatDisplayDate(dateVal);

    summaryEl.textContent =
      `Thank you, ${name}. Your enquiry for ${guests} on ${readableDate} at ${timeVal} ` +
      `(${occasion}) is ready. Click below to send these details via WhatsApp to our placeholder host desk.`;

    const waLines = [
      `Hello ${RESTAURANT_CONFIG.name}! I would like to enquire about a table booking:`,
      `• Name: ${name}`,
      `• Contact: ${contact}`,
      `• Date: ${readableDate}`,
      `• Time: ${timeVal}`,
      `• Party Size: ${guests}`,
      `• Occasion: ${occasion}`
    ];
    if (notes) {
      waLines.push(`• Notes: ${notes}`);
    }

    whatsappSendBtn.href = buildWhatsAppUrl(waLines.join("\n"));

    form.hidden = true;
    successPanel.hidden = false;
    whatsappSendBtn.focus();
  });

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      form.reset();
      clearAllErrors();
      successPanel.hidden = true;
      form.hidden = false;
      document.getElementById("guest-name").focus();
    });
  }
}

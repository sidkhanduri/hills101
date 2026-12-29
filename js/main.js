/* ==========================================================================
   Hills101 — Shared Vanilla JavaScript
   Handles: sticky header, mobile drawer, hero carousel with progress counter,
            video modal, enquiry/callback modal, contact form validation,
            trek duration filter, scroll reveals, and toast notifications.
   ========================================================================== */

(function () {
  "use strict";

  const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
  const WEB3FORMS_ACCESS_KEY = "acea5a10-169c-44fb-b365-fa5145d91807";

  window.HILLS101_CONTACTS = {
    mainOffice: "121/Gadh Vihar, Phase 2, Mokhampur, Dehradun, Uttarakhand, 248001",
    localOffice: "43/Lane 6, New Garhwal Colony, Balawala, Dehradun, Uttarakhand, India 248001",
    emails: ["info@hills101.com", "hills101@gmail.com"],
    phonesPrimary: ["+917017124691", "+917906077339"],
    phonesPackage: ["+917895297919", "+917906077339"],
    socials: {
      youtube: "https://www.youtube.com/results?search_query=HILLS101+UTTARAKHAND",
      instagram: "https://www.instagram.com/",
      facebook: "https://www.facebook.com/search/top?q=HILLS101%20UTTARAKHAND",
      whatsapp: "https://wa.me/917017124691"
    }
  };

  /* ------------------------------------------------------------------------
     Toast notifications
     ------------------------------------------------------------------------ */
  function getToastContainer() {
    let container = document.querySelector(".toast-container");
    if (!container) {
      container = document.createElement("div");
      container.className = "toast-container";
      container.setAttribute("aria-live", "polite");
      container.setAttribute("aria-atomic", "true");
      document.body.appendChild(container);
    }
    return container;
  }

  function showToast(message, type) {
    const container = getToastContainer();
    const toast = document.createElement("div");
    toast.className = "toast" + (type === "success" ? " toast--success" : "");
    toast.textContent = message;
    container.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add("is-visible"));
    setTimeout(() => {
      toast.classList.remove("is-visible");
      setTimeout(() => toast.remove(), 300);
    }, 4500);
  }
  window.showToast = showToast;

  async function submitEnquiry(form, subject, message) {
    if (form.dataset.submitting === "true") return false;
    form.dataset.submitting = "true";

    const submitButton = form.querySelector('[type="submit"]');
    const originalLabel = submitButton ? submitButton.textContent : "";
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = "Sending...";
    }

    try {
      const formData = new FormData(form);
      formData.set("access_key", WEB3FORMS_ACCESS_KEY);
      formData.set("subject", subject);
      formData.set("from_name", "Hills101 Website");
      formData.set("message", message);
      formData.set("botcheck", formData.get("botcheck") || "");

      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        body: formData
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        console.error("Web3Forms rejected the enquiry.", {
          status: response.status,
          message: result.message
        });
        showToast(result.message || "Your enquiry could not be sent. Please try again or call us.");
        return false;
      }
      return true;
    } catch (error) {
      console.error("Unable to submit the enquiry to Web3Forms.", error);
      showToast("We couldn't connect to the enquiry service. Please try again or call us.");
      return false;
    } finally {
      form.dataset.submitting = "false";
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = originalLabel;
      }
    }
  }

  /* ------------------------------------------------------------------------
     Sticky header scroll transition
     ------------------------------------------------------------------------ */
  function initHeaderScroll() {
    const header = document.querySelector(".site-header");
    if (!header) return;
    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ------------------------------------------------------------------------
     Active navigation highlight
     ------------------------------------------------------------------------ */
  function initActiveNav() {
    const path = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
    document.querySelectorAll(".site-nav__link, .mobile-drawer__link").forEach((link) => {
      const href = (link.getAttribute("href") || "").toLowerCase();
      if (href === path || (path === "" && href === "index.html")) {
        link.classList.add("is-active");
        link.setAttribute("aria-current", "page");
      }
    });
  }

  /* ------------------------------------------------------------------------
     Mobile navigation drawer
     ------------------------------------------------------------------------ */
  function initMobileDrawer() {
    const toggle = document.querySelector("[data-drawer-open]");
    const drawer = document.querySelector(".mobile-drawer");
    const backdrop = document.querySelector(".drawer-backdrop");
    const closeBtn = document.querySelector("[data-drawer-close]");
    if (!toggle || !drawer || !backdrop) return;

    function openDrawer() {
      drawer.classList.add("is-open");
      backdrop.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
      toggle.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
    }

    function closeDrawer() {
      drawer.classList.remove("is-open");
      backdrop.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
      toggle.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    }

    toggle.addEventListener("click", openDrawer);
    if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
    backdrop.addEventListener("click", closeDrawer);
    drawer.querySelectorAll("a, button[data-enquire]").forEach((el) => {
      el.addEventListener("click", closeDrawer);
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) {
        closeDrawer();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Full-bleed Hero Carousel with live slide counter
     ------------------------------------------------------------------------ */
  function initHeroSlider() {
    const slider = document.querySelector("[data-hero-slider]");
    if (!slider) return;

    const slides = Array.from(slider.querySelectorAll(".hero-slide"));
    const dots = Array.from(slider.querySelectorAll(".hero-dot"));
    const prevBtn = slider.querySelector("[data-slider-prev]");
    const nextBtn = slider.querySelector("[data-slider-next]");
    const counterEl = slider.querySelector("[data-slider-counter]");
    if (slides.length <= 1) return;

    let current = 0;
    let timer = null;
    const INTERVAL = 6500;

    function formatIndex(i) {
      return String(i + 1).padStart(2, "0");
    }

    function goTo(index) {
      current = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => {
        const active = i === current;
        slide.classList.toggle("is-active", active);
        slide.setAttribute("aria-hidden", active ? "false" : "true");
      });
      dots.forEach((dot, i) => {
        dot.classList.toggle("is-active", i === current);
        dot.setAttribute("aria-current", i === current ? "true" : "false");
      });
      if (counterEl) {
        counterEl.textContent = `${formatIndex(current)} / ${formatIndex(slides.length - 1)}`;
      }
    }

    function startAuto() {
      stopAuto();
      timer = setInterval(() => goTo(current + 1), INTERVAL);
    }

    function stopAuto() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        goTo(current - 1);
        startAuto();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        goTo(current + 1);
        startAuto();
      });
    }
    dots.forEach((dot, i) => {
      dot.addEventListener("click", () => {
        goTo(i);
        startAuto();
      });
    });

    slider.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") {
        goTo(current - 1);
        startAuto();
      } else if (e.key === "ArrowRight") {
        goTo(current + 1);
        startAuto();
      }
    });

    slider.addEventListener("mouseenter", stopAuto);
    slider.addEventListener("mouseleave", startAuto);

    let touchStartX = 0;
    slider.addEventListener("touchstart", (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    slider.addEventListener("touchend", (e) => {
      const diff = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(diff) > 45) {
        goTo(diff > 0 ? current - 1 : current + 1);
        startAuto();
      }
    }, { passive: true });

    goTo(0);
    startAuto();
  }

  /* ------------------------------------------------------------------------
     Video Modal
     ------------------------------------------------------------------------ */
  function initVideoModal() {
    const modal = document.getElementById("videoModal");
    if (!modal) return;
    const video = modal.querySelector("video");
    const closeBtns = modal.querySelectorAll("[data-modal-close]");

    function openVideo() {
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      if (video) {
        video.play().catch(() => {});
      }
    }

    function closeVideo() {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (video) video.pause();
    }

    document.querySelectorAll("[data-video-open]").forEach((btn) => {
      btn.addEventListener("click", openVideo);
    });
    closeBtns.forEach((btn) => btn.addEventListener("click", closeVideo));
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeVideo();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("is-open")) {
        closeVideo();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Reusable Callback / Enquire Now Modal
     ------------------------------------------------------------------------ */
  function ensureEnquiryModal() {
    let modal = document.getElementById("enquiryModal");
    if (modal) return modal;

    modal = document.createElement("div");
    modal.id = "enquiryModal";
    modal.className = "modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-labelledby", "enquiryModalTitle");
    modal.setAttribute("aria-hidden", "true");
    modal.innerHTML = `
      <div class="modal__dialog">
        <div class="modal__head">
          <div>
            <h2 class="modal__title" id="enquiryModalTitle">Request a Callback</h2>
            <p class="modal__subtitle">Share your travel details and our Dehradun team will reach out with a tailored itinerary.</p>
          </div>
          <button type="button" class="modal__close" data-modal-close aria-label="Close modal">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>
          </button>
        </div>
        <form id="enquiryForm" novalidate>
          <input type="checkbox" name="botcheck" style="display:none">
          <div class="form-group">
            <label class="form-label" for="enqPackage">Selected Package</label>
            <input class="form-control" type="text" id="enqPackage" name="package" value="General Enquiry">
          </div>
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label" for="enqName">Full Name *</label>
              <input class="form-control" type="text" id="enqName" name="name" placeholder="Your name" required>
              <span class="form-error" data-error-for="enqName"></span>
            </div>
            <div class="form-group">
              <label class="form-label" for="enqPhone">Phone Number *</label>
              <input class="form-control" type="tel" id="enqPhone" name="phone" placeholder="+91 98765 43210" required>
              <span class="form-error" data-error-for="enqPhone"></span>
            </div>
          </div>
          <div class="form-grid">
            <div class="form-group">
              <label class="form-label" for="enqEmail">Email Address *</label>
              <input class="form-control" type="email" id="enqEmail" name="email" placeholder="you@example.com" required>
              <span class="form-error" data-error-for="enqEmail"></span>
            </div>
            <div class="form-group">
              <label class="form-label" for="enqTravellers">Travellers</label>
              <input class="form-control" type="number" id="enqTravellers" name="travellers" min="1" max="100" value="2">
            </div>
          </div>
          <div class="form-group">
            <label class="form-label" for="enqMessage">Preferred Dates &amp; Notes</label>
            <textarea class="form-control" id="enqMessage" name="message" placeholder="Tell us your preferred month, group size, or any custom requests..."></textarea>
          </div>
          <button type="submit" class="btn btn--primary btn--lg" style="width:100%;">Submit Callback Request</button>
        </form>
      </div>
    `;
    document.body.appendChild(modal);
    return modal;
  }

  function validateField(input) {
    const errEl = document.querySelector(`[data-error-for="${input.id}"]`);
    let msg = "";
    const val = input.value.trim();

    if (input.required && !val) {
      msg = "This field is required.";
    } else if (input.type === "email" && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
      msg = "Please enter a valid email address.";
    } else if (input.type === "tel" && val && val.replace(/\D/g, "").length < 8) {
      msg = "Please enter a valid phone number.";
    }

    input.classList.toggle("is-invalid", Boolean(msg));
    if (errEl) errEl.textContent = msg;
    return !msg;
  }

  function initEnquiryModal() {
    const modal = ensureEnquiryModal();
    const form = modal.querySelector("#enquiryForm");
    const pkgInput = modal.querySelector("#enqPackage");
    const nameInput = modal.querySelector("#enqName");

    function openEnquiry(pkgName) {
      pkgInput.value = pkgName || "General Enquiry";
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      setTimeout(() => nameInput.focus(), 80);
    }

    function closeEnquiry() {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    document.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-enquire]");
      if (trigger) {
        e.preventDefault();
        openEnquiry(trigger.getAttribute("data-enquire"));
      }
    });

    modal.querySelectorAll("[data-modal-close]").forEach((btn) => {
      btn.addEventListener("click", closeEnquiry);
    });
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeEnquiry();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("is-open")) {
        closeEnquiry();
      }
    });

    form.querySelectorAll("input[required], textarea[required]").forEach((field) => {
      field.addEventListener("blur", () => validateField(field));
      field.addEventListener("input", () => {
        if (field.classList.contains("is-invalid")) validateField(field);
      });
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const fields = Array.from(form.querySelectorAll("input[required], textarea[required]"));
      const valid = fields.every(validateField);
      if (!valid) {
        showToast("Please check the highlighted fields and try again.");
        return;
      }
      const pkg = pkgInput.value.trim() || "your selected trip";
      const travellers = form.querySelector("#enqTravellers").value.trim() || "Not provided";
      const notes = form.querySelector("#enqMessage").value.trim() || "Not provided";
      const message = [
        `Package: ${pkg}`,
        `Travellers: ${travellers}`,
        `Preferred dates and notes: ${notes}`
      ].join("\n");
      const sent = await submitEnquiry(form, `Hills101 enquiry - ${pkg}`, message);
      if (!sent) return;
      form.reset();
      pkgInput.value = "General Enquiry";
      closeEnquiry();
      showToast(`Thank you! Your callback request for "${pkg}" has been noted. You can also call us directly at +917017124691 or +917906077339.`, "success");
    });
  }

  /* ------------------------------------------------------------------------
     Contact page validated form
     ------------------------------------------------------------------------ */
  function initContactForm() {
    const form = document.getElementById("contactForm");
    if (!form) return;

    form.querySelectorAll("input[required], textarea[required]").forEach((field) => {
      field.addEventListener("blur", () => validateField(field));
      field.addEventListener("input", () => {
        if (field.classList.contains("is-invalid")) validateField(field);
      });
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const fields = Array.from(form.querySelectorAll("input[required], textarea[required]"));
      const valid = fields.every(validateField);
      if (!valid) {
        showToast("Please complete all required fields correctly.");
        return;
      }
      const interest = form.querySelector('[name="interest"]').value;
      const message = form.querySelector("#cntMessage").value.trim();
      const sent = await submitEnquiry(form, `Hills101 website enquiry - ${interest}`, message);
      if (!sent) return;
      form.reset();
      showToast("Thanks for contacting Hills101! Our Dehradun team will reply shortly.", "success");
    });
  }

  /* ------------------------------------------------------------------------
     Duration filter on trekking-packages.html
     ------------------------------------------------------------------------ */
  function initPackageFilters() {
    const bar = document.querySelector("[data-filter-bar]");
    if (!bar) return;
    const buttons = Array.from(bar.querySelectorAll("[data-filter]"));
    const cards = Array.from(document.querySelectorAll("[data-category]"));
    const countEl = document.querySelector("[data-filter-count]");

    function applyFilter(key) {
      let visible = 0;
      cards.forEach((card) => {
        const categories = (card.getAttribute("data-category") || "").split(/\s+/);
        const show = key === "all" || categories.includes(key);
        card.style.display = show ? "" : "none";
        if (show) visible += 1;
      });
      if (countEl) {
        countEl.textContent = `Showing ${visible} of ${cards.length} treks`;
      }
    }

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        buttons.forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        applyFilter(btn.getAttribute("data-filter"));
      });
    });

    applyFilter("all");
  }

  /* ------------------------------------------------------------------------
     Itinerary Modal (powered by window.HILLS101_ITINERARIES)
     ------------------------------------------------------------------------ */
  function ensureItineraryModal() {
    let modal = document.getElementById("itineraryModal");
    if (modal) return modal;

    modal = document.createElement("div");
    modal.id = "itineraryModal";
    modal.className = "modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-labelledby", "itinModalTitle");
    modal.setAttribute("aria-hidden", "true");
    modal.innerHTML = `
      <div class="modal__dialog modal__dialog--itinerary">
        <div class="itin-head">
          <div>
            <div class="itin-head__eyebrow" id="itinCategory">Itinerary</div>
            <h2 class="itin-head__title" id="itinModalTitle">Package Itinerary</h2>
          </div>
          <button type="button" class="modal__close" data-modal-close aria-label="Close itinerary">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>
          </button>
        </div>
        <div class="itin-meta" id="itinMeta"></div>
        <div class="itin-body">
          <div class="itin-route" id="itinRoute"></div>
          <div class="itin-timeline" id="itinTimeline"></div>
        </div>
        <div class="itin-foot">
          <span class="itin-foot__note">Custom dates &amp; group rates shared on request.</span>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button type="button" class="btn btn--outline btn--sm" data-modal-close>Close</button>
            <button type="button" class="btn btn--accent btn--sm" id="itinEnquireBtn">Enquire About This Trip</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    return modal;
  }

  function initItineraryModal() {
    const modal = ensureItineraryModal();
    const catEl = modal.querySelector("#itinCategory");
    const titleEl = modal.querySelector("#itinModalTitle");
    const metaEl = modal.querySelector("#itinMeta");
    const routeEl = modal.querySelector("#itinRoute");
    const timelineEl = modal.querySelector("#itinTimeline");
    const enquireBtn = modal.querySelector("#itinEnquireBtn");
    let currentPkg = "";

    function openItinerary(pkgName) {
      const store = window.HILLS101_ITINERARIES || {};
      const item = store[pkgName];
      if (!item) {
        showToast("Itinerary details are available on request.");
        return;
      }
      currentPkg = pkgName;
      catEl.textContent = item.category || "Package Itinerary";
      titleEl.textContent = pkgName;
      metaEl.innerHTML = `
        <div class="itin-meta__item"><span class="itin-meta__label">Duration</span><span class="itin-meta__val">${item.duration}</span></div>
        <div class="itin-meta__item"><span class="itin-meta__label">Elevation</span><span class="itin-meta__val">${item.altitude}</span></div>
        <div class="itin-meta__item"><span class="itin-meta__label">Grade</span><span class="itin-meta__val">${item.difficulty}</span></div>
        <div class="itin-meta__item"><span class="itin-meta__label">Best Time</span><span class="itin-meta__val">${item.season}</span></div>
      `;
      routeEl.innerHTML = `<strong>Route:</strong> ${item.route}`;
      timelineEl.innerHTML = item.days
        .map(
          (d) => `
          <div class="itin-day">
            <div class="itin-day__head">
              <span class="itin-day__badge">${d.day}</span>
              ${d.meta ? `<span class="itin-day__meta">${d.meta}</span>` : ""}
            </div>
            <h3 class="itin-day__title">${d.title}</h3>
            <p class="itin-day__desc">${d.desc}</p>
          </div>
        `
        )
        .join("");

      modal.querySelector(".itin-body").scrollTop = 0;
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }

    function closeItinerary() {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    document.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-itinerary]");
      if (trigger) {
        e.preventDefault();
        openItinerary(trigger.getAttribute("data-itinerary"));
      }
    });

    enquireBtn.addEventListener("click", () => {
      const pkg = currentPkg;
      closeItinerary();
      const trigger = document.querySelector(`[data-enquire="${CSS.escape(pkg)}"]`) || document.querySelector("[data-enquire]");
      if (trigger) {
        setTimeout(() => trigger.click(), 120);
      }
    });

    modal.querySelectorAll("[data-modal-close]").forEach((btn) => {
      btn.addEventListener("click", closeItinerary);
    });
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeItinerary();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("is-open")) {
        closeItinerary();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Subtle Scroll Reveal
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    const items = document.querySelectorAll("[data-reveal]");
    if (!items.length) return;
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-revealed"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -36px 0px" }
    );
    items.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    initHeaderScroll();
    initActiveNav();
    initMobileDrawer();
    initHeroSlider();
    initVideoModal();
    initEnquiryModal();
    initItineraryModal();
    initContactForm();
    initPackageFilters();
    initScrollReveal();
  });
})();

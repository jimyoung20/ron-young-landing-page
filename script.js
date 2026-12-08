/**
 * Ron Young — Personal Landing Page Interactions
 * Zero external dependencies · Progressive enhancement · Accessible controls
 */
(function () {
  "use strict";

  /**
   * Optional configuration:
   * Add Ron's preferred public contact email below (e.g., "ron@ron-young.me")
   * to automatically enable the "Open in email app" button and include it in
   * the downloadable vCard (.vcf). Leave empty to route inquiries via LinkedIn.
   */
  const CONTACT_CONFIG = {
    fullName: "Ron Young",
    firstName: "Ron",
    lastName: "Young",
    title: "Vice President of Seeker Operations",
    organization: "Seek Now",
    city: "Louisville",
    region: "KY",
    country: "United States",
    linkedinUrl: "https://www.linkedin.com/in/ron-young-seeknow/",
    companyUrl: "https://seeknow.com/",
    websiteUrl: "https://ron-young.me",
    publicEmail: ""
  };

  /* ---------- Dynamic Copyright Year ---------- */
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    const nowYear = new Date().getFullYear();
    yearEl.textContent = String(Math.max(2026, nowYear));
  }

  /* ---------- Mobile Navigation Toggle ---------- */
  const navToggle = document.getElementById("nav-toggle");
  const primaryNav = document.getElementById("primary-nav");

  function setNavOpen(open) {
    if (!navToggle || !primaryNav) return;
    primaryNav.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
  }

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", function () {
      const isOpen = navToggle.getAttribute("aria-expanded") === "true";
      setNavOpen(!isOpen);
    });

    // Close drawer when any navigation link is clicked
    primaryNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setNavOpen(false);
      });
    });

    // Close drawer on Escape
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
        setNavOpen(false);
        navToggle.focus();
      }
    });
  }

  /* ---------- Active Navigation Link Highlighting ---------- */
  const sectionIds = ["focus", "background", "beyond", "contact"];
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));

  if ("IntersectionObserver" in window && navLinks.length > 0) {
    const sectionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach(function (link) {
              const matches = link.getAttribute("href") === "#" + id;
              if (matches) {
                link.setAttribute("aria-current", "true");
              } else {
                link.removeAttribute("aria-current");
              }
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    sectionIds.forEach(function (id) {
      const el = document.getElementById(id);
      if (el) sectionObserver.observe(el);
    });
  }

  /* ---------- Subtle Scroll Reveal (Respects Reduced Motion) ---------- */
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealEls = Array.from(document.querySelectorAll(".reveal"));

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  } else {
    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -40px 0px", threshold: 0.08 }
    );

    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  /* ---------- Downloadable Networking vCard (.vcf) ---------- */
  function buildVCard() {
    const lines = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      "N:" + CONTACT_CONFIG.lastName + ";" + CONTACT_CONFIG.firstName + ";;;",
      "FN:" + CONTACT_CONFIG.fullName,
      "ORG:" + CONTACT_CONFIG.organization,
      "TITLE:" + CONTACT_CONFIG.title,
      "ADR;TYPE=WORK:;;;" + CONTACT_CONFIG.city + ";" + CONTACT_CONFIG.region + ";;" + CONTACT_CONFIG.country,
      "URL;TYPE=LinkedIn:" + CONTACT_CONFIG.linkedinUrl,
      "URL;TYPE=WORK:" + CONTACT_CONFIG.companyUrl
    ];
    if (CONTACT_CONFIG.publicEmail) {
      lines.push("EMAIL;TYPE=INTERNET,WORK:" + CONTACT_CONFIG.publicEmail);
    }
    lines.push("NOTE:Operations Executive | Workforce Scaling | InsurTech, PropTech & Claims Innovation");
    lines.push("END:VCARD");
    return lines.join("\r\n");
  }

  function downloadVCard() {
    const vcardText = buildVCard();
    const blob = new Blob([vcardText], { type: "text/vcard;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Ron-Young.vcf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1000);
  }

  ["hero-vcard-btn", "contact-vcard-btn"].forEach(function (btnId) {
    const btn = document.getElementById(btnId);
    if (btn) {
      btn.addEventListener("click", downloadVCard);
    }
  });

  /* ---------- Accessible Image Lightbox ---------- */
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");
  let lastFocusedTrigger = null;

  function openLightbox(src, caption, altText, triggerEl) {
    if (!lightbox || !lightboxImg || !lightboxCaption) return;
    lastFocusedTrigger = triggerEl || null;
    lightboxImg.src = src;
    lightboxImg.alt = altText || caption || "";
    lightboxCaption.textContent = caption || "";
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lightboxImg) lightboxImg.src = "";
    if (lastFocusedTrigger) {
      lastFocusedTrigger.focus();
      lastFocusedTrigger = null;
    }
  }

  document.querySelectorAll("[data-lightbox-src]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const src = btn.getAttribute("data-lightbox-src");
      const caption = btn.getAttribute("data-lightbox-caption") || "";
      const img = btn.querySelector("img");
      const alt = img ? img.getAttribute("alt") : caption;
      if (src) {
        openLightbox(src, caption, alt, btn);
      }
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && lightbox && !lightbox.hidden) {
      closeLightbox();
    }
  });

  /* ---------- Accessible Local-First Contact Form ---------- */
  const form = document.getElementById("contact-form");
  const nameInput = document.getElementById("contact-name");
  const emailInput = document.getElementById("contact-email");
  const topicInput = document.getElementById("contact-topic");
  const messageInput = document.getElementById("contact-message");

  const errorName = document.getElementById("error-name");
  const errorEmail = document.getElementById("error-email");
  const errorMessage = document.getElementById("error-message");

  const resultBox = document.getElementById("form-result");
  const resultPreview = document.getElementById("form-result-preview");
  const copyBtn = document.getElementById("copy-message-btn");
  const copyFeedback = document.getElementById("copy-feedback");
  const sendEmailBtn = document.getElementById("send-email-btn");

  let latestFormattedMessage = "";

  function setFieldError(inputEl, errorEl, msg) {
    if (!inputEl || !errorEl) return;
    errorEl.textContent = msg;
    if (msg) {
      inputEl.setAttribute("aria-invalid", "true");
    } else {
      inputEl.removeAttribute("aria-invalid");
    }
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      const name = (nameInput ? nameInput.value : "").trim();
      const email = (emailInput ? emailInput.value : "").trim();
      const topic = (topicInput ? topicInput.value : "Professional networking").trim();
      const message = (messageInput ? messageInput.value : "").trim();

      let firstInvalid = null;

      if (!name) {
        setFieldError(nameInput, errorName, "Please enter your name.");
        firstInvalid = firstInvalid || nameInput;
      } else {
        setFieldError(nameInput, errorName, "");
      }

      if (!email) {
        setFieldError(emailInput, errorEmail, "Please enter your email address.");
        firstInvalid = firstInvalid || emailInput;
      } else if (!isValidEmail(email)) {
        setFieldError(emailInput, errorEmail, "Please enter a valid email address.");
        firstInvalid = firstInvalid || emailInput;
      } else {
        setFieldError(emailInput, errorEmail, "");
      }

      if (!message || message.length < 8) {
        setFieldError(messageInput, errorMessage, "Please write a brief message (at least a few words).");
        firstInvalid = firstInvalid || messageInput;
      } else {
        setFieldError(messageInput, errorMessage, "");
      }

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      latestFormattedMessage = [
        "Hi Ron,",
        "",
        message,
        "",
        "— " + name,
        "Email: " + email,
        "Topic: " + topic
      ].join("\n");

      if (resultPreview) {
        resultPreview.textContent = latestFormattedMessage;
      }

      if (sendEmailBtn && CONTACT_CONFIG.publicEmail) {
        const subject = encodeURIComponent("Introduction: " + topic + " (" + name + ")");
        const body = encodeURIComponent(latestFormattedMessage);
        sendEmailBtn.href = "mailto:" + CONTACT_CONFIG.publicEmail + "?subject=" + subject + "&body=" + body;
        sendEmailBtn.hidden = false;
      }

      if (resultBox) {
        resultBox.hidden = false;
        resultBox.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth", block: "nearest" });
      }
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      if (!latestFormattedMessage) return;

      function markCopied() {
        const original = copyBtn.textContent;
        copyBtn.textContent = "Copied!";
        if (copyFeedback) copyFeedback.textContent = "Message copied to clipboard.";
        window.setTimeout(function () {
          copyBtn.textContent = original;
        }, 2200);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(latestFormattedMessage).then(markCopied).catch(function () {
          fallbackCopy(latestFormattedMessage, markCopied);
        });
      } else {
        fallbackCopy(latestFormattedMessage, markCopied);
      }
    });
  }

  function fallbackCopy(text, onDone) {
    const temp = document.createElement("textarea");
    temp.value = text;
    temp.setAttribute("readonly", "");
    temp.style.position = "fixed";
    temp.style.opacity = "0";
    document.body.appendChild(temp);
    temp.select();
    try {
      document.execCommand("copy");
      onDone();
    } catch (err) {
      // Ignore if clipboard blocked
    }
    document.body.removeChild(temp);
  }
})();

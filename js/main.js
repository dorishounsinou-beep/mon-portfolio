/* ==========================================================================
   Portfolio — Sena Toussainte Doris HOUNSINOU
   Interactions : thème, navigation, animations, filtres, formulaire
   ========================================================================== */
(function () {
  "use strict";

  const doc = document;
  const root = doc.documentElement;
  const $ = (selector, scope) => (scope || doc).querySelector(selector);
  const $$ = (selector, scope) => Array.from((scope || doc).querySelectorAll(selector));
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. Thème clair / sombre ---------- */
  const themeMeta = $('meta[name="theme-color"]');

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    if (themeMeta) {
      themeMeta.setAttribute("content", theme === "dark" ? "#0d0b14" : "#f6f3ee");
    }
    $$(".theme-toggle").forEach((btn) => {
      const dark = theme === "dark";
      btn.setAttribute("aria-label", dark ? "Passer en thème clair" : "Activer le thème sombre");
      btn.setAttribute("title", dark ? "Thème clair" : "Thème sombre");
      btn.setAttribute("aria-pressed", String(dark));
    });
  }

  applyTheme(root.getAttribute("data-theme") || "light");

  $$(".theme-toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        localStorage.setItem("sena-theme", next);
      } catch (e) {
        /* stockage indisponible : le thème reste actif pour la page */
      }
    });
  });

  /* ---------- 2. En-tête au défilement ---------- */
  const header = $(".site-header");
  if (header) {
    const onScrollHeader = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScrollHeader();
    window.addEventListener("scroll", onScrollHeader, { passive: true });
  }

  /* ---------- 3. Menu mobile ---------- */
  const navToggle = $(".nav-toggle");
  const navLinks = $(".nav-links");

  if (navToggle && navLinks) {
    const closeNav = () => {
      navLinks.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    };

    navToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
    });

    $$("a", navLinks).forEach((link) => link.addEventListener("click", closeNav));

    doc.addEventListener("click", (event) => {
      if (!navLinks.classList.contains("is-open")) return;
      if (navLinks.contains(event.target) || navToggle.contains(event.target)) return;
      closeNav();
    });

    doc.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && navLinks.classList.contains("is-open")) {
        closeNav();
        navToggle.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 960) closeNav();
    });
  }

  /* ---------- 4. Année dynamique dans le pied de page ---------- */
  $$("[data-year]").forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });

  /* ---------- 5. Apparition au défilement ---------- */
  const revealTargets = new Set($$(".reveal"));

  // Les grilles marquées data-stagger animent leurs enfants en cascade.
  $$("[data-stagger]").forEach((group) => {
    Array.from(group.children).forEach((child, index) => {
      child.classList.add("reveal");
      child.style.setProperty("--delay", Math.min(index, 5) * 80 + "ms");
      revealTargets.add(child);
    });
  });

  if ("IntersectionObserver" in window && !prefersReducedMotion && revealTargets.size) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealTargets.forEach((el) => revealObserver.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------- 6. Barres de compétences ---------- */
  const skillsBox = $(".skills");
  if (skillsBox) {
    if ("IntersectionObserver" in window && !prefersReducedMotion) {
      const skillsObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            skillsBox.classList.add("is-visible");
            observer.disconnect();
          });
        },
        { threshold: 0.25 }
      );
      skillsObserver.observe(skillsBox);
    } else {
      skillsBox.classList.add("is-visible");
    }
  }

  /* ---------- 7. Filtres du blog ---------- */
  const filterBar = $("[data-filter-bar]");

  if (filterBar) {
    const filterButtons = $$("[data-filter]", filterBar);
    const posts = $$("[data-category]", doc);
    const counter = $("[data-post-count]");
    const emptyState = $("[data-empty-state]");

    const applyFilter = (filter) => {
      let visible = 0;

      posts.forEach((post) => {
        const show = filter === "all" || post.getAttribute("data-category") === filter;
        post.classList.toggle("is-hidden", !show);
        if (show) visible += 1;
      });

      filterButtons.forEach((btn) => {
        const active = btn.getAttribute("data-filter") === filter;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });

      if (counter) {
        counter.textContent =
          visible === 0
            ? "Aucun article affiché"
            : visible + (visible > 1 ? " articles affichés" : " article affiché") + " sur " + posts.length;
      }

      if (emptyState) emptyState.classList.toggle("is-visible", visible === 0);
    };

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => applyFilter(btn.getAttribute("data-filter")));
    });

    applyFilter("all");
  }

  /* ---------- 8. Formulaire de contact ---------- */
  const contactForm = $("#contactForm");

  if (contactForm) {
    const status = $("#formStatus");
    const submitBtn = $('button[type="submit"]', contactForm);
    const rules = {
      nom: {
        test: (v) => v.trim().length >= 2,
        message: "Merci d'indiquer votre nom (2 caractères minimum)."
      },
      email: {
        test: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
        message: "Merci de saisir une adresse e-mail valide."
      },
      telephone: {
        test: (v) => v.trim() === "" || /^[+0-9().\s-]{6,20}$/.test(v.trim()),
        message: "Le numéro de téléphone semble incorrect (chiffres, espaces et + autorisés)."
      },
      sujet: {
        test: (v) => v.trim() !== "",
        message: "Veuillez choisir un sujet."
      },
      message: {
        test: (v) => v.trim().length >= 20,
        message: "Votre message doit contenir au moins 20 caractères."
      }
    };

    const setFieldState = (name, ok) => {
      const input = contactForm.elements[name];
      if (!input) return;
      const field = input.closest(".field");
      const error = $("#err-" + name);
      if (field) field.classList.toggle("has-error", !ok);
      if (error) error.textContent = ok ? "" : rules[name].message;
      input.setAttribute("aria-invalid", String(!ok));
    };

    const validateField = (name) => {
      const input = contactForm.elements[name];
      const ok = rules[name].test(input.value);
      setFieldState(name, ok);
      return ok;
    };

    Object.keys(rules).forEach((name) => {
      const input = contactForm.elements[name];
      if (!input) return;
      input.addEventListener("blur", () => validateField(name));
      input.addEventListener("input", () => {
        const field = input.closest(".field");
        if (field && field.classList.contains("has-error")) validateField(name);
      });
    });

    const consent = contactForm.elements.conditions;
    const consentField = consent ? consent.closest(".field") : null;
    const consentError = $("#err-conditions");
    const validateConsent = () => {
      const ok = Boolean(consent && consent.checked);
      if (consentField) consentField.classList.toggle("has-error", !ok);
      if (consentError) consentError.textContent = ok ? "" : "Merci d'accepter d'être recontacté(e).";
      return ok;
    };
    if (consent) consent.addEventListener("change", validateConsent);

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      let valid = true;
      Object.keys(rules).forEach((name) => {
        if (!validateField(name)) valid = false;
      });
      if (!validateConsent()) valid = false;

      if (!valid) {
        const firstInvalid = $(".has-error input, .has-error select, .has-error textarea", contactForm);
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const nom = contactForm.elements.nom.value.trim();
      const email = contactForm.elements.email.value.trim();
      const telephone = contactForm.elements.telephone.value.trim();
      const sujet = contactForm.elements.sujet.value;
      const message = contactForm.elements.message.value.trim();

      const body = [
        "Bonjour Sena Doris,",
        "",
        message,
        "",
        "—",
        "Nom : " + nom,
        "E-mail : " + email,
        telephone ? "Téléphone : " + telephone : "",
        "Sujet : " + sujet
      ]
        .filter((line, index, arr) => line !== "" || (index > 0 && arr[index - 1] !== ""))
        .join("\n");

      const mailto =
        "mailto:dorishounsinou@gmail.com?subject=" +
        encodeURIComponent("[Portfolio] " + sujet + " — " + nom) +
        "&body=" +
        encodeURIComponent(body);

      if (status) {
        status.innerHTML =
          "<strong>Merci " +
          escapeHtml(nom.split(" ")[0]) +
          " !</strong>Votre message est prêt. Votre logiciel de messagerie s'ouvre pour l'envoi — " +
          'vous pouvez aussi m\'écrire directement à <a href="mailto:dorishounsinou@gmail.com">dorishounsinou@gmail.com</a>.';
        status.classList.add("is-visible");
        status.setAttribute("role", "status");
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Message prêt ✓";
      }

      window.location.href = mailto;

      contactForm.reset();
      $$(".field", contactForm).forEach((field) => field.classList.remove("has-error"));
      window.setTimeout(() => {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = "Envoyer le message";
        }
      }, 1600);
    });
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (char) => {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char];
    });
  }

  /* ---------- 9. Barre de progression de lecture (articles) ---------- */
  const progressBar = $("[data-progress]");
  const articleContent = $(".article-content");

  if (progressBar && articleContent) {
    const updateProgress = () => {
      const rect = articleContent.getBoundingClientRect();
      const total = rect.height - window.innerHeight * 0.55;
      const scrolled = -rect.top;
      const ratio = total > 0 ? Math.min(1, Math.max(0, scrolled / total)) : 0;
      progressBar.style.width = (ratio * 100).toFixed(1) + "%";
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
  }
})();

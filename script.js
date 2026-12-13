/* ==========================================================================
   Portfolio Interactive Behavior & Confirmed-Data Configuration
   ========================================================================== */

(() => {
  "use strict";

  /**
   * Resume configuration.
   * Set confirmed to true only after placing your actual PDF at filePath.
   */
  const RESUME_CONFIG = {
    confirmed: false,
    filePath: "./assets/resume.pdf"
  };

  /**
   * Project slots kept ready for verified details.
   * Keep confirmed: false until actual status, description, and links are ready.
   * category: "featured" | "micro"
   */
  const PROJECTS_DATA = [
    {
      confirmed: false,
      category: "featured",
      title: "CyberRecall AI",
      status: "",
      description: "",
      tags: [],
      repoUrl: "",
      demoUrl: ""
    },
    {
      confirmed: false,
      category: "featured",
      title: "NrotalChain",
      status: "",
      description: "",
      tags: [],
      repoUrl: "",
      demoUrl: ""
    },
    {
      confirmed: false,
      category: "featured",
      title: "Python Student Management System",
      status: "",
      description: "",
      tags: [],
      repoUrl: "",
      demoUrl: ""
    },
    {
      confirmed: false,
      category: "featured",
      title: "MLH college hackathon project",
      status: "",
      description: "",
      tags: [],
      repoUrl: "",
      demoUrl: ""
    },
    {
      confirmed: false,
      category: "micro",
      title: "Java academic projects",
      status: "",
      description: "",
      tags: [],
      repoUrl: "",
      demoUrl: ""
    },
    {
      confirmed: false,
      category: "micro",
      title: "DSA microprojects",
      status: "",
      description: "",
      tags: [],
      repoUrl: "",
      demoUrl: ""
    },
    {
      confirmed: false,
      category: "micro",
      title: "Mathematics projects",
      status: "",
      description: "",
      tags: [],
      repoUrl: "",
      demoUrl: ""
    },
    {
      confirmed: false,
      category: "micro",
      title: "Arduino projects",
      status: "",
      description: "",
      tags: [],
      repoUrl: "",
      demoUrl: ""
    }
  ];

  /**
   * Additional verified hackathons or achievements (Big Code Hackathon is in index.html).
   * Keep confirmed: false until verified details are provided.
   */
  const EXTRA_HACKATHONS = [
    // Example structure for future verified entries:
    // { confirmed: false, title: "", role: "", date: "", notes: "" }
  ];

  /**
   * Coursera & verified certifications.
   * Keep confirmed: false until certificate name, issuer, date, and link are added.
   */
  const CERTIFICATIONS_DATA = [
    // Example structure for future verified Coursera certificates:
    // {
    //   confirmed: false,
    //   name: "",
    //   issuer: "",
    //   date: "",
    //   verifyUrl: ""
    // }
  ];

  /** Create an element with optional className and textContent. */
  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text) el.textContent = text;
    return el;
  }

  /** Build a verified project card safely without inventing missing fields. */
  function buildProjectCard(project) {
    const card = createEl("article", "card project-card");

    const topContent = createEl("div");
    const topRow = createEl("div", "card-top-row");
    topRow.appendChild(createEl("h3", "card-title", project.title));

    if (project.status) {
      topRow.appendChild(createEl("span", "tag tag-accent", project.status));
    }
    topContent.appendChild(topRow);

    if (project.description) {
      topContent.appendChild(createEl("p", "card-description", project.description));
    }

    if (Array.isArray(project.tags) && project.tags.length > 0) {
      const tagList = createEl("ul", "tag-list");
      project.tags.forEach((tagText) => {
        if (tagText) {
          tagList.appendChild(createEl("li", "tag", tagText));
        }
      });
      if (tagList.children.length > 0) {
        topContent.appendChild(tagList);
      }
    }

    card.appendChild(topContent);

    if (project.repoUrl || project.demoUrl) {
      const linksRow = createEl("div", "project-links");
      if (project.repoUrl) {
        const repoLink = createEl("a", "card-link", "GitHub Repository");
        repoLink.href = project.repoUrl;
        repoLink.target = "_blank";
        repoLink.rel = "noopener noreferrer";
        linksRow.appendChild(repoLink);
      }
      if (project.demoUrl) {
        const demoLink = createEl("a", "card-link", "Live Demo");
        demoLink.href = project.demoUrl;
        demoLink.target = "_blank";
        demoLink.rel = "noopener noreferrer";
        linksRow.appendChild(demoLink);
      }
      card.appendChild(linksRow);
    }

    return card;
  }

  /** Build a verified certification card. */
  function buildCertificationCard(cert) {
    const card = createEl("article", "card cert-card");

    const header = createEl("div");
    header.appendChild(createEl("h3", "card-title", cert.name));

    const metaParts = [cert.issuer, cert.date].filter(Boolean);
    if (metaParts.length > 0) {
      header.appendChild(createEl("p", "cert-meta", metaParts.join(" · ")));
    }
    card.appendChild(header);

    if (cert.verifyUrl) {
      const actions = createEl("div", "cert-actions");
      const verifyLink = createEl("a", "card-link", "Verify Certificate");
      verifyLink.href = cert.verifyUrl;
      verifyLink.target = "_blank";
      verifyLink.rel = "noopener noreferrer";
      actions.appendChild(verifyLink);
      card.appendChild(actions);
    }

    return card;
  }

  /** Build a verified hackathon card. */
  function buildHackathonCard(item) {
    const card = createEl("article", "card hackathon-card");
    const topRow = createEl("div", "card-top-row");
    topRow.appendChild(createEl("h3", "card-title", item.title));
    if (item.role) {
      topRow.appendChild(createEl("span", "tag tag-accent", item.role));
    }
    card.appendChild(topRow);

    const subtext = [item.date, item.notes].filter(Boolean).join(" — ");
    if (subtext) {
      card.appendChild(createEl("p", "card-description", subtext));
    }
    return card;
  }

  /** Render confirmed items and hide sections/buttons without confirmed data. */
  function syncConfirmedContent() {
    const resumeBtn = document.getElementById("resume-btn");
    if (resumeBtn) {
      if (RESUME_CONFIG.confirmed && RESUME_CONFIG.filePath) {
        resumeBtn.href = RESUME_CONFIG.filePath;
        resumeBtn.hidden = false;
      } else {
        resumeBtn.removeAttribute("href");
        resumeBtn.hidden = true;
      }
    }

    const featuredSection = document.getElementById("featured-projects");
    const featuredGrid = document.getElementById("featured-projects-grid");
    const microSection = document.getElementById("microprojects");
    const microGrid = document.getElementById("microprojects-grid");

    const confirmedFeatured = PROJECTS_DATA.filter(
      (item) => item.confirmed && item.category === "featured"
    );
    const confirmedMicro = PROJECTS_DATA.filter(
      (item) => item.confirmed && item.category === "micro"
    );

    if (featuredGrid && featuredSection) {
      featuredGrid.innerHTML = "";
      confirmedFeatured.forEach((proj) => featuredGrid.appendChild(buildProjectCard(proj)));
      featuredSection.hidden = confirmedFeatured.length === 0;
    }

    if (microGrid && microSection) {
      microGrid.innerHTML = "";
      confirmedMicro.forEach((proj) => microGrid.appendChild(buildProjectCard(proj)));
      microSection.hidden = confirmedMicro.length === 0;
    }

    const hasAnyProjects = confirmedFeatured.length > 0 || confirmedMicro.length > 0;
    const projectTarget = confirmedFeatured.length > 0 ? "#featured-projects" : "#microprojects";
    document.querySelectorAll('[data-requires="projects"]').forEach((el) => {
      el.hidden = !hasAnyProjects;
      const anchor = el.tagName === "A" ? el : el.querySelector("a");
      if (anchor && hasAnyProjects) {
        anchor.setAttribute("href", projectTarget);
      }
    });

    const hackathonsGrid = document.getElementById("hackathons-grid");
    if (hackathonsGrid) {
      EXTRA_HACKATHONS.filter((item) => item.confirmed && item.title).forEach((item) => {
        hackathonsGrid.appendChild(buildHackathonCard(item));
      });
    }

    const certSection = document.getElementById("certifications");
    const certGrid = document.getElementById("certifications-grid");
    const confirmedCerts = CERTIFICATIONS_DATA.filter((cert) => cert.confirmed && cert.name);

    if (certGrid && certSection) {
      certGrid.innerHTML = "";
      confirmedCerts.forEach((cert) => certGrid.appendChild(buildCertificationCard(cert)));
      certSection.hidden = confirmedCerts.length === 0;
    }

    document.querySelectorAll('[data-requires="certifications"]').forEach((el) => {
      el.hidden = confirmedCerts.length === 0;
    });

    // Keep alternating section backgrounds consistent across visible sections
    const visibleSections = Array.from(
      document.querySelectorAll("main > section:not(.hero-section)")
    ).filter((section) => !section.hidden);
    visibleSections.forEach((section, index) => {
      section.classList.toggle("section-alt", index % 2 === 1);
    });
  }

  /** Set up responsive mobile hamburger menu. */
  function initMobileNav() {
    const header = document.getElementById("site-header");
    const toggleBtn = document.getElementById("nav-toggle");
    const navMenu = document.getElementById("nav-menu");
    if (!toggleBtn || !navMenu) return;

    const closeMenu = (restoreFocus = false) => {
      const wasOpen = navMenu.classList.contains("is-open");
      navMenu.classList.remove("is-open");
      toggleBtn.setAttribute("aria-expanded", "false");
      if (restoreFocus && wasOpen) {
        toggleBtn.focus();
      }
    };

    toggleBtn.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("is-open");
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
    });

    navMenu.querySelectorAll("a.nav-link").forEach((link) => {
      link.addEventListener("click", () => closeMenu(false));
    });

    document.addEventListener("click", (event) => {
      if (header && !header.contains(event.target)) {
        closeMenu(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMenu(true);
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 768) {
        closeMenu(false);
      }
    });
  }

  /** Highlight the navigation link matching the currently visible section. */
  function initScrollSpy() {
    const navLinks = Array.from(document.querySelectorAll(".nav-link")).filter((link) => {
      const parentLi = link.closest("li");
      return !parentLi || !parentLi.hidden;
    });

    const navTargets = navLinks
      .map((link) => {
        const href = link.getAttribute("href");
        if (!href || !href.startsWith("#")) return null;
        const section = document.getElementById(href.slice(1));
        if (!section || section.hidden) return null;
        return { id: section.id, link, section };
      })
      .filter(Boolean);

    if (navTargets.length === 0) return;

    const setActive = (id) => {
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
      });
    };

    let ticking = false;
    const updateActiveSection = () => {
      ticking = false;
      const scrollBottom = window.innerHeight + window.scrollY;
      const docHeight = document.documentElement.scrollHeight;

      if (scrollBottom >= docHeight - 4) {
        setActive(navTargets[navTargets.length - 1].id);
        return;
      }

      const headerOffset = 110;
      let currentId = navTargets[0].id;
      for (const item of navTargets) {
        const rect = item.section.getBoundingClientRect();
        if (rect.top <= headerOffset) {
          currentId = item.id;
        }
      }
      setActive(currentId);
    };

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          window.requestAnimationFrame(updateActiveSection);
          ticking = true;
        }
      },
      { passive: true }
    );

    updateActiveSection();
  }

  /** Keep footer copyright year current. */
  function initFooterYear() {
    const yearEl = document.getElementById("current-year");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    syncConfirmedContent();
    initMobileNav();
    initScrollSpy();
    initFooterYear();
  });
})();

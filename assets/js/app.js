/* ==========================================================================
   T. RAJASUDHAN — Portfolio Interactive Logic
   Renders content from data.js with localStorage persistence for live edits
   ========================================================================== */

(function () {
  "use strict";

  const BASE_DATA = window.PORTFOLIO_DATA;
  const STORAGE_KEYS = {
    theme: "rajasudhan_theme",
    photo: "rajasudhan_photo_v1",
    skills: "rajasudhan_skills_v1",
    projects: "rajasudhan_projects_v1"
  };

  // Safe localStorage helpers
  const storage = {
    get(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch (e) {
        return fallback;
      }
    },
    set(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
      } catch (e) {
        showToast("Browser storage is full. Try a smaller image or export data.js.");
        return false;
      }
    },
    remove(key) {
      try {
        localStorage.removeItem(key);
      } catch (e) {}
    }
  };

  // State
  let skills = storage.get(STORAGE_KEYS.skills, null) || structuredCloneSafe(BASE_DATA.skills);
  let projects = storage.get(STORAGE_KEYS.projects, null) || structuredCloneSafe(BASE_DATA.projects);
  let activeSkillCategory = "All";
  let activeProjectCategory = "All";
  let uploadedProjectImage = "";
  let selectedCoverPreset = "assets/images/project-expo-2026.jpg";

  function structuredCloneSafe(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Inline SVG icons
  const ICONS = {
    design: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19l7-7 3 3-7 7-3-3z"></path><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"></path><path d="M2 2l7.586 7.586"></path><circle cx="11" cy="11" r="2"></circle></svg>`,
    sustainable: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"></path><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"></path></svg>`,
    "problem-solving": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`,
    innovation: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6"></path><path d="M10 22h4"></path><path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14"></path></svg>`,
    edit: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>`,
    trash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path><path d="M10 11v6"></path><path d="M14 11v6"></path><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path></svg>`,
    plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>`,
    trophy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path><path d="M4 22h16"></path><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"></path></svg>`,
    activity: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="M5.6 5.6c3.8 2.4 3.8 10.4 0 12.8"></path><path d="M18.4 5.6c-3.8 2.4-3.8 10.4 0 12.8"></path></svg>`,
    mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>`,
    phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>`,
    linkedin: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>`,
    pin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>`,
    copy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>`,
    external: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>`,
    arrowRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>`
  };

  /* ---------- Toast ---------- */
  function showToast(message) {
    const container = document.getElementById("toastContainer");
    if (!container) return;
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.classList.add("out");
      setTimeout(() => toast.remove(), 260);
    }, 3000);
  }

  /* ---------- Theme Toggle ---------- */
  function initTheme() {
    const btn = document.getElementById("themeToggle");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "light";
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem(STORAGE_KEYS.theme, next);
      } catch (e) {}
    });
  }

  /* ---------- Header, Scroll Progress & Mobile Drawer ---------- */
  function initNavigation() {
    const header = document.getElementById("siteHeader");
    const progress = document.getElementById("scrollProgress");
    const mobileBtn = document.getElementById("mobileMenuBtn");
    const drawer = document.getElementById("mobileDrawer");
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    const navAnchors = Array.from(document.querySelectorAll(".nav-links a, .mobile-drawer ul a"));

    function onScroll() {
      const scrollY = window.scrollY;
      header?.classList.toggle("scrolled", scrollY > 18);

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (progress && docHeight > 0) {
        progress.style.width = `${Math.min(100, (scrollY / docHeight) * 100)}%`;
      }

      let currentId = sections[0]?.id || "home";
      for (const sec of sections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= 140) currentId = sec.id;
      }
      navAnchors.forEach((a) => {
        a.classList.toggle("active", a.getAttribute("href") === `#${currentId}`);
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if (mobileBtn && drawer) {
      mobileBtn.addEventListener("click", () => {
        const open = drawer.classList.toggle("open");
        mobileBtn.setAttribute("aria-expanded", String(open));
        drawer.setAttribute("aria-hidden", String(!open));
      });
      drawer.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          drawer.classList.remove("open");
          mobileBtn.setAttribute("aria-expanded", "false");
          drawer.setAttribute("aria-hidden", "true");
        });
      });
    }
  }

  /* ---------- Hero Subtle Parallax ---------- */
  function initHeroParallax() {
    const hero = document.getElementById("home");
    const glow1 = document.getElementById("heroGlow1");
    const glow2 = document.getElementById("heroGlow2");
    if (!hero || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    hero.addEventListener("mousemove", (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 28;
      const y = (e.clientY / window.innerHeight - 0.5) * 24;
      if (glow1) glow1.style.transform = `translate(${x}px, ${y}px)`;
      if (glow2) glow2.style.transform = `translate(${-x}px, ${-y}px)`;
    });
  }

  /* ---------- Profile Photo Upload ---------- */
  function initProfilePhoto() {
    const container = document.getElementById("portraitContainer");
    const img = document.getElementById("portraitImage");
    const fileInput = document.getElementById("photoFileInput");
    const uploadBtn = document.getElementById("uploadPhotoBtn");
    const uploadLabel = document.getElementById("uploadPhotoLabel");
    const removeBtn = document.getElementById("removePhotoBtn");
    if (!container || !img) return;

    function applyPhoto(src, isCustom) {
      if (src) {
        img.src = src;
        container.classList.add("has-photo");
        if (uploadLabel) uploadLabel.textContent = "Change Photo";
        if (removeBtn) removeBtn.style.display = isCustom ? "inline-flex" : "none";
      } else {
        img.removeAttribute("src");
        container.classList.remove("has-photo");
        if (uploadLabel) uploadLabel.textContent = "Upload Photo";
        if (removeBtn) removeBtn.style.display = "none";
      }
    }

    const savedPhoto = storage.get(STORAGE_KEYS.photo, "");
    if (savedPhoto) {
      applyPhoto(savedPhoto, true);
    } else if (BASE_DATA.profile.photoUrl) {
      applyPhoto(BASE_DATA.profile.photoUrl, false);
    }

    uploadBtn?.addEventListener("click", () => fileInput?.click());

    fileInput?.addEventListener("change", () => {
      const file = fileInput.files?.[0];
      if (!file) return;
      if (file.size > 2.5 * 1024 * 1024) {
        showToast("Please choose an image smaller than 2.5 MB.");
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string" && storage.set(STORAGE_KEYS.photo, reader.result)) {
          applyPhoto(reader.result, true);
          showToast("Profile photo updated locally.");
        }
      };
      reader.readAsDataURL(file);
    });

    removeBtn?.addEventListener("click", () => {
      storage.remove(STORAGE_KEYS.photo);
      applyPhoto(BASE_DATA.profile.photoUrl || "", false);
      if (fileInput) fileInput.value = "";
      showToast("Reset to profile photo placeholder.");
    });
  }

  /* ---------- Render About ---------- */
  function renderAbout() {
    const copyEl = document.getElementById("aboutCopy");
    const pillarsEl = document.getElementById("pillarsGrid");
    const p = BASE_DATA.profile;

    if (copyEl) {
      copyEl.innerHTML = `
        <p class="about-lead">${escapeHtml(BASE_DATA.about.lead)}</p>
        ${BASE_DATA.about.paragraphs.map((para) => `<p class="about-text">${escapeHtml(para)}</p>`).join("")}
        <div class="profile-spec-card">
          <div class="spec-item">
            <span class="spec-label">Name</span>
            <span class="spec-value">${escapeHtml(p.name)}</span>
          </div>
          <div class="spec-item">
            <span class="spec-label">Department</span>
            <span class="spec-value">${escapeHtml(p.department)}</span>
          </div>
          <div class="spec-item">
            <span class="spec-label">Institution</span>
            <span class="spec-value">${escapeHtml(p.collegeShort)}</span>
          </div>
          <div class="spec-item">
            <span class="spec-label">Academic Year</span>
            <span class="spec-value">${escapeHtml(p.academicYear)}</span>
          </div>
        </div>
      `;
    }

    if (pillarsEl) {
      pillarsEl.innerHTML = BASE_DATA.about.pillars
        .map(
          (item) => `
        <article class="pillar-card">
          <div class="pillar-top">
            <span class="pillar-icon">${ICONS[item.id] || ICONS.design}</span>
            <span class="pillar-code">${escapeHtml(item.code)}</span>
          </div>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.description)}</p>
        </article>
      `
        )
        .join("");
    }
  }

  /* ---------- Render Education ---------- */
  function renderEducation() {
    const container = document.getElementById("educationTimeline");
    if (!container) return;

    container.innerHTML = BASE_DATA.education
      .map((edu, idx) => {
        const isCurrent = edu.status.toLowerCase() === "current";
        return `
        <article class="timeline-item reveal ${isCurrent ? "current" : ""}" style="transition-delay: ${idx * 70}ms;">
          <span class="timeline-node" aria-hidden="true"></span>
          <div class="timeline-head">
            <div>
              <div class="timeline-period">
                <span>${escapeHtml(edu.period)}</span>
                <span class="badge ${isCurrent ? "badge-accent" : "badge-success"}">${escapeHtml(edu.status)}</span>
              </div>
              <h3 class="timeline-degree">${escapeHtml(edu.degree)}</h3>
              <p class="timeline-school">${escapeHtml(edu.institution)}, ${escapeHtml(edu.location)}</p>
            </div>
            <div class="timeline-score-box">
              <span class="timeline-score-label">${escapeHtml(edu.scoreLabel)}</span>
              <span class="timeline-score-value">${escapeHtml(edu.scoreValue)}</span>
            </div>
          </div>
          <p class="timeline-meta">${escapeHtml(edu.meta)}</p>
          <p class="timeline-desc">${escapeHtml(edu.description)}</p>
        </article>
      `;
      })
      .join("");
  }

  /* ---------- Render Skills ---------- */
  function renderSkillFilters() {
    const filterEl = document.getElementById("skillFilters");
    if (!filterEl) return;
    const categories = ["All", ...new Set(skills.map((s) => s.category))];
    if (!categories.includes(activeSkillCategory)) activeSkillCategory = "All";

    filterEl.innerHTML = categories
      .map(
        (cat) => `
      <button type="button" class="filter-pill ${cat === activeSkillCategory ? "active" : ""}" data-skill-cat="${escapeHtml(cat)}">
        ${escapeHtml(cat)}
      </button>
    `
      )
      .join("");

    filterEl.querySelectorAll("[data-skill-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeSkillCategory = btn.getAttribute("data-skill-cat") || "All";
        renderSkillFilters();
        renderSkills();
      });
    });
  }

  function renderSkills() {
    const grid = document.getElementById("skillsGrid");
    if (!grid) return;

    const filtered = activeSkillCategory === "All" ? skills : skills.filter((s) => s.category === activeSkillCategory);

    if (filtered.length === 0) {
      grid.innerHTML = `<p class="section-desc">No skills in this category yet. Click <strong>Add Skill</strong> to create one.</p>`;
      return;
    }

    grid.innerHTML = filtered
      .map(
        (skill) => `
      <article class="skill-card ${skill.isPlaceholder ? "is-placeholder" : ""}">
        <div class="skill-top">
          <div>
            <h3 class="skill-name">${escapeHtml(skill.name)}</h3>
            <div class="skill-badges">
              <span class="badge badge-muted">${escapeHtml(skill.category)}</span>
              ${skill.isPlaceholder ? `<span class="badge badge-brass">Editable Placeholder</span>` : `<span class="badge badge-accent">Active</span>`}
            </div>
          </div>
          <span class="skill-percent">${Math.max(0, Math.min(100, Number(skill.level) || 0))}%</span>
        </div>
        <div class="skill-track" aria-hidden="true">
          <div class="skill-fill" data-width="${Math.max(0, Math.min(100, Number(skill.level) || 0))}%"></div>
        </div>
        <div class="skill-footer">
          <p class="skill-note">${escapeHtml(skill.note || "")}</p>
          <div class="card-inline-actions">
            <button type="button" class="mini-icon-btn" data-edit-skill="${escapeHtml(skill.id)}" title="Edit skill" aria-label="Edit ${escapeHtml(skill.name)}">
              ${ICONS.edit}
            </button>
            <button type="button" class="mini-icon-btn delete" data-delete-skill="${escapeHtml(skill.id)}" title="Delete skill" aria-label="Delete ${escapeHtml(skill.name)}">
              ${ICONS.trash}
            </button>
          </div>
        </div>
      </article>
    `
      )
      .join("");

    // Animate progress bars on next frame
    requestAnimationFrame(() => {
      grid.querySelectorAll(".skill-fill").forEach((bar) => {
        bar.style.width = bar.getAttribute("data-width") || "0%";
      });
    });

    grid.querySelectorAll("[data-edit-skill]").forEach((btn) => {
      btn.addEventListener("click", () => openSkillModal(btn.getAttribute("data-edit-skill")));
    });
    grid.querySelectorAll("[data-delete-skill]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-delete-skill");
        const target = skills.find((s) => s.id === id);
        if (!target) return;
        skills = skills.filter((s) => s.id !== id);
        storage.set(STORAGE_KEYS.skills, skills);
        renderSkillFilters();
        renderSkills();
        showToast(`Removed "${target.name}".`);
      });
    });
  }

  /* ---------- Render Projects ---------- */
  function renderProjectFilters() {
    const filterEl = document.getElementById("projectFilters");
    if (!filterEl) return;
    const categories = ["All", ...new Set(projects.map((p) => p.category))];
    if (!categories.includes(activeProjectCategory)) activeProjectCategory = "All";

    filterEl.innerHTML = categories
      .map(
        (cat) => `
      <button type="button" class="filter-pill ${cat === activeProjectCategory ? "active" : ""}" data-project-cat="${escapeHtml(cat)}">
        ${escapeHtml(cat)}
      </button>
    `
      )
      .join("");

    filterEl.querySelectorAll("[data-project-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeProjectCategory = btn.getAttribute("data-project-cat") || "All";
        renderProjectFilters();
        renderProjects();
      });
    });
  }

  function renderProjects() {
    const grid = document.getElementById("projectsGrid");
    if (!grid) return;

    const filtered = activeProjectCategory === "All" ? projects : projects.filter((p) => p.category === activeProjectCategory);

    const cardsHtml = filtered
      .map((project) => {
        const imgSrc = project.image || "assets/images/project-expo-2026.jpg";
        const pillClass = project.isPlaceholder ? "placeholder" : project.status === "Featured" ? "featured" : "";
        const pillLabel = project.isPlaceholder ? "Placeholder" : project.status || "Project";
        return `
        <article class="project-card ${project.isPlaceholder ? "is-placeholder" : ""}">
          <div class="project-media">
            <img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(project.title)}" loading="lazy" />
            <div class="project-media-badges">
              <span class="media-pill ${pillClass}">${escapeHtml(pillLabel)}</span>
              <span class="media-pill">${escapeHtml(project.year || "2026")}</span>
            </div>
          </div>
          <div class="project-body">
            <div class="project-meta">
              <span>${escapeHtml(project.category)}</span>
            </div>
            <h3 class="project-title">${escapeHtml(project.title)}</h3>
            <p class="project-desc">${escapeHtml(project.shortDescription)}</p>
            <div class="tag-row">
              ${(project.tags || []).slice(0, 4).map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
            </div>
            <div class="project-actions">
              <button type="button" class="btn btn-primary btn-xs" data-view-project="${escapeHtml(project.id)}">
                View Project ${ICONS.arrowRight}
              </button>
              <div class="card-inline-actions">
                <button type="button" class="mini-icon-btn" data-edit-project="${escapeHtml(project.id)}" title="Edit project" aria-label="Edit ${escapeHtml(project.title)}">
                  ${ICONS.edit}
                </button>
                <button type="button" class="mini-icon-btn delete" data-delete-project="${escapeHtml(project.id)}" title="Delete project" aria-label="Delete ${escapeHtml(project.title)}">
                  ${ICONS.trash}
                </button>
              </div>
            </div>
          </div>
        </article>
      `;
      })
      .join("");

    const addCardHtml = `
      <button type="button" class="project-add-card" id="inlineAddProjectCard">
        <span class="add-circle">${ICONS.plus}</span>
        <strong style="font-family: var(--font-display); font-size: 1.08rem;">Add New Project</strong>
        <span style="font-size: 0.88rem; max-width: 220px; color: var(--ink-muted);">
          Document your next prototype, CAD assembly, or lab innovation anytime.
        </span>
      </button>
    `;

    grid.innerHTML = cardsHtml + addCardHtml;

    grid.querySelectorAll("[data-view-project]").forEach((btn) => {
      btn.addEventListener("click", () => openProjectDetail(btn.getAttribute("data-view-project")));
    });
    grid.querySelectorAll("[data-edit-project]").forEach((btn) => {
      btn.addEventListener("click", () => openProjectModal(btn.getAttribute("data-edit-project")));
    });
    grid.querySelectorAll("[data-delete-project]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-delete-project");
        const target = projects.find((p) => p.id === id);
        if (!target) return;
        projects = projects.filter((p) => p.id !== id);
        storage.set(STORAGE_KEYS.projects, projects);
        renderProjectFilters();
        renderProjects();
        showToast(`Removed "${target.title}".`);
      });
    });

    document.getElementById("inlineAddProjectCard")?.addEventListener("click", () => openProjectModal(null));
  }

  /* ---------- Render Sports & Activities ---------- */
  function renderSports() {
    const grid = document.getElementById("sportsGrid");
    if (!grid) return;

    grid.innerHTML = BASE_DATA.sports
      .map(
        (item, idx) => `
      <article class="sport-card reveal" style="transition-delay: ${idx * 80}ms;">
        <div class="sport-top">
          <span class="sport-icon">${idx === 0 ? ICONS.trophy : ICONS.activity}</span>
          <span class="badge badge-brass">${escapeHtml(item.badge)}</span>
        </div>
        <h3 class="sport-title">${escapeHtml(item.title)}</h3>
        <p class="sport-category">${escapeHtml(item.category)} · ${escapeHtml(item.period)}</p>
        <p class="sport-desc">${escapeHtml(item.description)}</p>
        <div class="tag-row" style="margin-bottom: 0;">
          ${(item.traits || []).map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
        </div>
      </article>
    `
      )
      .join("");
  }

  /* ---------- Render Contact Cards ---------- */
  function renderContactCards() {
    const container = document.getElementById("contactCards");
    if (!container) return;
    const p = BASE_DATA.profile;
    const telHref = `tel:${p.phone.replace(/\s+/g, "")}`;

    const items = [
      {
        label: "Email",
        value: p.email,
        href: `mailto:${p.email}`,
        icon: ICONS.mail,
        copyValue: p.email
      },
      {
        label: "Phone",
        value: p.phone,
        href: telHref,
        icon: ICONS.phone,
        copyValue: p.phone
      },
      {
        label: "LinkedIn",
        value: p.linkedinLabel,
        href: p.linkedin,
        icon: ICONS.linkedin,
        external: true
      },
      {
        label: "College & Department",
        value: `${p.college} (${p.academicYear})`,
        href: null,
        icon: ICONS.pin
      }
    ];

    container.innerHTML = items
      .map(
        (item) => `
      <div class="contact-card">
        <div class="contact-card-left">
          <span class="contact-icon">${item.icon}</span>
          <div style="min-width: 0;">
            <span class="contact-label">${escapeHtml(item.label)}</span>
            ${
              item.href
                ? `<a class="contact-value" href="${escapeHtml(item.href)}" ${item.external ? `target="_blank" rel="noopener noreferrer"` : ""}>${escapeHtml(item.value)}</a>`
                : `<span class="contact-value">${escapeHtml(item.value)}</span>`
            }
          </div>
        </div>
        ${
          item.copyValue
            ? `<button type="button" class="mini-icon-btn" data-copy="${escapeHtml(item.copyValue)}" title="Copy ${escapeHtml(item.label)}" aria-label="Copy ${escapeHtml(item.label)}">${ICONS.copy}</button>`
            : item.external
            ? `<a href="${escapeHtml(item.href)}" target="_blank" rel="noopener noreferrer" class="mini-icon-btn" title="Open LinkedIn" aria-label="Open LinkedIn">${ICONS.external}</a>`
            : ""
        }
      </div>
    `
      )
      .join("");

    container.querySelectorAll("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const val = btn.getAttribute("data-copy") || "";
        try {
          await navigator.clipboard.writeText(val);
          showToast(`Copied: ${val}`);
        } catch (e) {
          showToast(`Copy value: ${val}`);
        }
      });
    });
  }

  /* ---------- Modals ---------- */
  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove("open");
    if (!document.querySelector(".modal-backdrop.open")) {
      document.body.style.overflow = "";
    }
  }

  function initModals() {
    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(btn.getAttribute("data-close-modal")));
    });
    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeModal(backdrop.id);
      });
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        document.querySelectorAll(".modal-backdrop.open").forEach((m) => closeModal(m.id));
      }
    });
  }

  /* ---------- Project Detail Modal ---------- */
  function openProjectDetail(id) {
    const project = projects.find((p) => p.id === id);
    if (!project) return;
    const titleEl = document.getElementById("detailModalTitle");
    const bodyEl = document.getElementById("detailModalBody");
    const footerEl = document.getElementById("detailModalFooter");

    if (titleEl) titleEl.textContent = project.title;
    if (bodyEl) {
      bodyEl.innerHTML = `
        <img class="modal-hero-img" src="${escapeHtml(project.image || "assets/images/project-expo-2026.jpg")}" alt="${escapeHtml(project.title)}" />
        <div style="display:flex; flex-wrap:wrap; gap:8px; margin-bottom:14px;">
          <span class="badge ${project.isPlaceholder ? "badge-brass" : "badge-accent"}">${escapeHtml(project.isPlaceholder ? "Placeholder Template" : project.status || "Project")}</span>
          <span class="badge badge-muted">${escapeHtml(project.category)}</span>
          <span class="badge badge-muted">${escapeHtml(project.year || "2026")}</span>
        </div>
        <p style="color: var(--ink-secondary); line-height: 1.72; margin-bottom: 14px;">
          ${escapeHtml(project.fullDescription || project.shortDescription)}
        </p>
        ${
          project.highlights?.length
            ? `<strong style="font-family: var(--font-display); font-size: 0.96rem;">Key Highlights</strong>
               <ul class="modal-highlights">
                 ${project.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
               </ul>`
            : ""
        }
        <div class="tag-row" style="margin-bottom: 0;">
          ${(project.tags || []).map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
        </div>
      `;
    }
    if (footerEl) {
      footerEl.innerHTML = `
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" class="btn btn-secondary btn-sm" id="detailEditBtn">${ICONS.edit} Edit Project</button>
          ${project.link ? `<a href="${escapeHtml(project.link)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Open Link ${ICONS.external}</a>` : ""}
        </div>
        <button type="button" class="btn btn-ghost btn-sm" data-close-detail="true">Close</button>
      `;
      footerEl.querySelector("#detailEditBtn")?.addEventListener("click", () => {
        closeModal("projectDetailModal");
        openProjectModal(project.id);
      });
      footerEl.querySelector("[data-close-detail]")?.addEventListener("click", () => closeModal("projectDetailModal"));
    }

    openModal("projectDetailModal");
  }

  /* ---------- Project Add/Edit Modal ---------- */
  function openProjectModal(editId) {
    const formTitle = document.getElementById("projectFormTitle");
    const idInput = document.getElementById("projectIdInput");
    const titleInput = document.getElementById("projectTitleInput");
    const categoryInput = document.getElementById("projectCategoryInput");
    const yearInput = document.getElementById("projectYearInput");
    const shortInput = document.getElementById("projectShortDescInput");
    const fullInput = document.getElementById("projectFullDescInput");
    const highlightsInput = document.getElementById("projectHighlightsInput");
    const tagsInput = document.getElementById("projectTagsInput");
    const linkInput = document.getElementById("projectLinkInput");
    const placeholderInput = document.getElementById("projectPlaceholderInput");
    const uploadInput = document.getElementById("projectImageUpload");

    uploadedProjectImage = "";
    if (uploadInput) uploadInput.value = "";

    const existing = editId ? projects.find((p) => p.id === editId) : null;
    if (existing) {
      if (formTitle) formTitle.textContent = "Edit Project";
      idInput.value = existing.id;
      titleInput.value = existing.title;
      categoryInput.value = existing.category;
      yearInput.value = existing.year || "";
      shortInput.value = existing.shortDescription || "";
      fullInput.value = existing.fullDescription || "";
      highlightsInput.value = (existing.highlights || []).join("\n");
      tagsInput.value = (existing.tags || []).join(", ");
      linkInput.value = existing.link || "";
      placeholderInput.checked = Boolean(existing.isPlaceholder);
      selectedCoverPreset = existing.image || "assets/images/project-expo-2026.jpg";
    } else {
      if (formTitle) formTitle.textContent = "Add New Project";
      idInput.value = "";
      titleInput.value = "";
      categoryInput.value = "Mechanical Design";
      yearInput.value = "2026";
      shortInput.value = "";
      fullInput.value = "";
      highlightsInput.value = "";
      tagsInput.value = "";
      linkInput.value = "";
      placeholderInput.checked = false;
      selectedCoverPreset = "assets/images/project-expo-2026.jpg";
    }

    document.querySelectorAll("#coverPresets .preset-option").forEach((btn) => {
      btn.classList.toggle("selected", btn.getAttribute("data-cover") === selectedCoverPreset);
    });

    openModal("projectFormModal");
  }

  function initProjectEditor() {
    document.getElementById("addProjectBtn")?.addEventListener("click", () => openProjectModal(null));
    document.getElementById("resetProjectsBtn")?.addEventListener("click", () => {
      projects = structuredCloneSafe(BASE_DATA.projects);
      storage.remove(STORAGE_KEYS.projects);
      activeProjectCategory = "All";
      renderProjectFilters();
      renderProjects();
      showToast("Projects restored to defaults.");
    });

    document.querySelectorAll("#coverPresets .preset-option").forEach((btn) => {
      btn.addEventListener("click", () => {
        selectedCoverPreset = btn.getAttribute("data-cover") || "assets/images/project-expo-2026.jpg";
        uploadedProjectImage = "";
        document.querySelectorAll("#coverPresets .preset-option").forEach((b) => b.classList.remove("selected"));
        btn.classList.add("selected");
      });
    });

    document.getElementById("projectImageUpload")?.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      if (file.size > 2.2 * 1024 * 1024) {
        showToast("Please pick an image smaller than 2.2 MB.");
        e.target.value = "";
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          uploadedProjectImage = reader.result;
          document.querySelectorAll("#coverPresets .preset-option").forEach((b) => b.classList.remove("selected"));
          showToast("Custom project cover ready.");
        }
      };
      reader.readAsDataURL(file);
    });

    document.getElementById("projectForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const id = document.getElementById("projectIdInput").value.trim();
      const title = document.getElementById("projectTitleInput").value.trim();
      const category = document.getElementById("projectCategoryInput").value.trim();
      const year = document.getElementById("projectYearInput").value.trim() || "2026";
      const shortDescription = document.getElementById("projectShortDescInput").value.trim();
      const fullDescription = document.getElementById("projectFullDescInput").value.trim() || shortDescription;
      const highlights = document
        .getElementById("projectHighlightsInput")
        .value.split("\n")
        .map((s) => s.trim())
        .filter(Boolean);
      const tags = document
        .getElementById("projectTagsInput")
        .value.split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      const link = document.getElementById("projectLinkInput").value.trim();
      const isPlaceholder = document.getElementById("projectPlaceholderInput").checked;

      if (!title || !category || !shortDescription) return;

      const record = {
        id: id || `project-${Date.now()}`,
        title,
        category,
        year,
        status: isPlaceholder ? "Placeholder" : "Project",
        image: uploadedProjectImage || selectedCoverPreset || "assets/images/project-expo-2026.jpg",
        shortDescription,
        fullDescription,
        highlights,
        tags,
        link,
        isPlaceholder
      };

      if (id) {
        const idx = projects.findIndex((p) => p.id === id);
        if (idx !== -1) {
          record.status = isPlaceholder ? "Placeholder" : projects[idx].status === "Featured" ? "Featured" : "Project";
          projects[idx] = record;
        }
      } else {
        projects.push(record);
      }

      if (storage.set(STORAGE_KEYS.projects, projects)) {
        renderProjectFilters();
        renderProjects();
        closeModal("projectFormModal");
        showToast(id ? `Updated "${title}".` : `Added "${title}".`);
      }
    });
  }

  /* ---------- Skill Add/Edit Modal ---------- */
  function openSkillModal(editId) {
    const formTitle = document.getElementById("skillFormTitle");
    const idInput = document.getElementById("skillIdInput");
    const nameInput = document.getElementById("skillNameInput");
    const categoryInput = document.getElementById("skillCategoryInput");
    const levelInput = document.getElementById("skillLevelInput");
    const levelVal = document.getElementById("skillLevelValue");
    const noteInput = document.getElementById("skillNoteInput");
    const placeholderInput = document.getElementById("skillPlaceholderInput");

    const existing = editId ? skills.find((s) => s.id === editId) : null;
    if (existing) {
      if (formTitle) formTitle.textContent = "Edit Skill";
      idInput.value = existing.id;
      nameInput.value = existing.name;
      categoryInput.value = existing.category;
      levelInput.value = String(existing.level || 50);
      levelVal.textContent = `${levelInput.value}%`;
      noteInput.value = existing.note || "";
      placeholderInput.checked = Boolean(existing.isPlaceholder);
    } else {
      if (formTitle) formTitle.textContent = "Add Technical Skill";
      idInput.value = "";
      nameInput.value = "";
      categoryInput.value = "CAD & Design";
      levelInput.value = "50";
      levelVal.textContent = "50%";
      noteInput.value = "";
      placeholderInput.checked = false;
    }

    openModal("skillFormModal");
  }

  function initSkillEditor() {
    document.getElementById("addSkillBtn")?.addEventListener("click", () => openSkillModal(null));
    document.getElementById("resetSkillsBtn")?.addEventListener("click", () => {
      skills = structuredCloneSafe(BASE_DATA.skills);
      storage.remove(STORAGE_KEYS.skills);
      activeSkillCategory = "All";
      renderSkillFilters();
      renderSkills();
      showToast("Skills restored to default placeholders.");
    });

    const levelInput = document.getElementById("skillLevelInput");
    const levelValue = document.getElementById("skillLevelValue");
    levelInput?.addEventListener("input", () => {
      if (levelValue) levelValue.textContent = `${levelInput.value}%`;
    });

    document.getElementById("skillForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const id = document.getElementById("skillIdInput").value.trim();
      const name = document.getElementById("skillNameInput").value.trim();
      const category = document.getElementById("skillCategoryInput").value.trim();
      const level = Number(document.getElementById("skillLevelInput").value) || 50;
      const note = document.getElementById("skillNoteInput").value.trim();
      const isPlaceholder = document.getElementById("skillPlaceholderInput").checked;

      if (!name || !category) return;

      const record = {
        id: id || `skill-${Date.now()}`,
        name,
        category,
        level,
        note,
        isPlaceholder
      };

      if (id) {
        const idx = skills.findIndex((s) => s.id === id);
        if (idx !== -1) skills[idx] = record;
      } else {
        skills.push(record);
      }

      if (storage.set(STORAGE_KEYS.skills, skills)) {
        renderSkillFilters();
        renderSkills();
        closeModal("skillFormModal");
        showToast(id ? `Updated "${name}".` : `Added "${name}".`);
      }
    });
  }

  /* ---------- Export data.js ---------- */
  function exportDataFile() {
    const merged = structuredCloneSafe(BASE_DATA);
    merged.skills = skills;
    merged.projects = projects;
    const output =
      `/**\n * Portfolio Data Configuration for T. RAJASUDHAN\n * Exported on ${new Date().toISOString().slice(0, 10)}\n */\n\n` +
      `window.PORTFOLIO_DATA = ${JSON.stringify(merged, null, 2)};\n`;
    const blob = new Blob([output], { type: "application/javascript" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "data.js";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("Downloaded updated data.js!");
  }

  function initExports() {
    document.getElementById("exportDataBtnTop")?.addEventListener("click", exportDataFile);
    document.getElementById("exportDataBtnFooter")?.addEventListener("click", exportDataFile);
  }

  /* ---------- Contact Form ---------- */
  function initContactForm() {
    const form = document.getElementById("contactForm");
    const status = document.getElementById("contactFormStatus");
    if (!form || !status) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("senderName").value.trim();
      const email = document.getElementById("senderEmail").value.trim();
      const subject = document.getElementById("messageSubject").value.trim();
      const message = document.getElementById("messageBody").value.trim();

      if (!name || !email || !subject || !message) {
        status.className = "form-status show error";
        status.textContent = "Please fill in all fields before sending.";
        return;
      }

      const mailtoBody = `Hi Rajasudhan,\n\n${message}\n\nBest regards,\n${name}\n(${email})`;
      const mailtoUrl = `mailto:${BASE_DATA.profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailtoBody)}`;

      status.className = "form-status show success";
      status.textContent = `Opening your email client to send a message to ${BASE_DATA.profile.email}.`;
      showToast("Draft ready in your email app.");

      window.location.href = mailtoUrl;
    });
  }

  /* ---------- Scroll Reveal Observer ---------- */
  function initReveal() {
    const elements = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      elements.forEach((el) => el.classList.add("visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    elements.forEach((el) => observer.observe(el));
  }

  /* ---------- Init ---------- */
  function init() {
    const yearEl = document.getElementById("currentYear");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    initTheme();
    initNavigation();
    initHeroParallax();
    initProfilePhoto();

    renderAbout();
    renderEducation();
    renderSkillFilters();
    renderSkills();
    renderProjectFilters();
    renderProjects();
    renderSports();
    renderContactCards();

    initModals();
    initProjectEditor();
    initSkillEditor();
    initExports();
    initContactForm();
    initReveal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

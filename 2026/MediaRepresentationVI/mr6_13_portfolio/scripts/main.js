/**
 * Portfolio Interaction Script
 * Handles: Mobile nav, Works category filtering & view mode,
 * Detail page interactive tabs, and About page contact interactions.
 */

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initWorksFilterAndView();
  initArtifactTabs();
  initAboutInteractions();
});

function initMobileNav() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
}

function initWorksFilterAndView() {
  const filterButtons = document.querySelectorAll(".filter-btn[data-filter]");
  const workCards = document.querySelectorAll(".work-card[data-category]");
  const workRows = document.querySelectorAll(".work-row[data-category]");
  const viewButtons = document.querySelectorAll(".view-btn[data-view]");
  const worksGrid = document.getElementById("worksGrid");
  const worksList = document.getElementById("worksList");

  if (!filterButtons.length) return;

  function applyFilter(category) {
    const valid = ["all", "film", "graphic", "info", "form"].includes(category) ? category : "all";

    filterButtons.forEach((btn) => {
      const active = btn.dataset.filter === valid;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    workCards.forEach((card) => {
      const match = valid === "all" || card.dataset.category === valid;
      card.classList.toggle("is-hidden", !match);
    });

    workRows.forEach((row) => {
      const match = valid === "all" || row.dataset.category === valid;
      row.classList.toggle("is-hidden", !match);
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const category = btn.dataset.filter;
      applyFilter(category);

      const url = new URL(window.location.href);
      if (category === "all") {
        url.searchParams.delete("category");
      } else {
        url.searchParams.set("category", category);
      }
      window.history.replaceState({}, "", url);
    });
  });

  // Support discipline pills in hero as quick filters
  document.querySelectorAll(".discipline-pill[data-filter-jump]").forEach((pill) => {
    pill.addEventListener("click", (e) => {
      e.preventDefault();
      const cat = pill.dataset.filterJump;
      applyFilter(cat);
      const toolbar = document.querySelector(".works-toolbar");
      if (toolbar) toolbar.scrollIntoView({ behavior: "smooth" });
    });
  });

  // View toggle (Grid vs Index List)
  if (viewButtons.length && worksGrid && worksList) {
    viewButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const mode = btn.dataset.view;
        viewButtons.forEach((b) => {
          const active = b.dataset.view === mode;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });

        const isList = mode === "list";
        worksGrid.classList.toggle("is-hidden-view", isList);
        worksList.classList.toggle("is-visible", isList);
      });
    });
  }

  // Apply initial query param filter if present
  const params = new URLSearchParams(window.location.search);
  const initialCategory = params.get("category");
  if (initialCategory) {
    applyFilter(initialCategory);
  }
}

function initArtifactTabs() {
  document.querySelectorAll(".artifact-box").forEach((box) => {
    const buttons = box.querySelectorAll(".tab-btn[data-tab]");
    const panels = box.querySelectorAll(".artifact-panel[data-panel]");
    if (!buttons.length || !panels.length) return;

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.tab;
        buttons.forEach((b) => b.classList.toggle("is-active", b === btn));
        panels.forEach((p) => p.classList.toggle("is-active", p.dataset.panel === target));
      });
    });
  });
}

function initAboutInteractions() {
  const copyBtn = document.getElementById("copyEmailBtn");
  const emailEl = document.getElementById("emailText");
  if (copyBtn && emailEl) {
    copyBtn.addEventListener("click", async () => {
      const email = emailEl.textContent.trim();
      try {
        await navigator.clipboard.writeText(email);
        const original = copyBtn.textContent;
        copyBtn.textContent = "Copied!";
        setTimeout(() => {
          copyBtn.textContent = original;
        }, 1800);
      } catch {
        copyBtn.textContent = email;
      }
    });
  }

  const form = document.getElementById("contactForm");
  const statusEl = document.getElementById("formStatus");
  if (form && statusEl) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.querySelector("#senderName")?.value.trim() || "お客様";
      const category = form.querySelector("#inquiryCategory")?.value || "ご相談";
      statusEl.textContent = `${name} 様、「${category}」についてのお問い合わせを受け付けました（プレビュー環境のため送信はシミュレーションされています）。`;
      form.reset();
    });
  }
}

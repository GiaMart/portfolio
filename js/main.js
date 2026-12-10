// Mobile nav closes on link click
document.querySelectorAll(".site-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    document.body.classList.remove("nav-open");
  });
});

// Contact form success message after Formspree redirect
if (new URLSearchParams(window.location.search).get("sent") === "1") {
  const success = document.getElementById("form-success");
  if (success) {
    success.hidden = false;
    success.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
}

function initGalleryLightbox() {
  const triggers = document.querySelectorAll("[data-lightbox-src]");
  if (!triggers.length) return;

  let overlay = document.getElementById("gallery-lightbox");
  if (!overlay) {
    overlay = document.createElement("div");
    overlay.id = "gallery-lightbox";
    overlay.className = "gallery-lightbox";
    overlay.hidden = true;
    overlay.innerHTML = `
      <button type="button" class="gallery-lightbox-close" aria-label="Close">×</button>
      <figure class="gallery-lightbox-figure">
        <img class="gallery-lightbox-image" alt="">
        <figcaption class="gallery-lightbox-caption"></figcaption>
      </figure>`;
    document.body.appendChild(overlay);
  }

  const image = overlay.querySelector(".gallery-lightbox-image");
  const caption = overlay.querySelector(".gallery-lightbox-caption");
  const closeBtn = overlay.querySelector(".gallery-lightbox-close");

  const closeLightbox = () => {
    overlay.hidden = true;
    document.body.classList.remove("lightbox-open");
  };

  const openLightbox = (src, label) => {
    image.src = src;
    image.alt = label;
    if (label) {
      caption.textContent = label;
      caption.hidden = false;
    } else {
      caption.textContent = "";
      caption.hidden = true;
    }
    overlay.hidden = false;
    document.body.classList.add("lightbox-open");
    closeBtn.focus();
  };

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      openLightbox(trigger.dataset.lightboxSrc, trigger.dataset.lightboxCaption || "");
    });
  });

  closeBtn.addEventListener("click", closeLightbox);
  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) closeLightbox();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !overlay.hidden) closeLightbox();
  });
}

function initVersionSwitcher() {
  const panels = [...document.querySelectorAll("[data-version-panel]")];
  if (!panels.length) return;

  const buttons = [...document.querySelectorAll("[data-version-target]")];
  const ids = new Set(panels.map((panel) => panel.dataset.versionPanel));

  const activate = (id) => {
    const next = ids.has(id) ? id : panels[0].dataset.versionPanel;
    panels.forEach((panel) => {
      panel.classList.toggle("is-active", panel.dataset.versionPanel === next);
    });
    buttons.forEach((button) => {
      const on = button.dataset.versionTarget === next;
      button.classList.toggle("is-active", on);
      button.setAttribute("aria-pressed", on ? "true" : "false");
    });
    const panel = panels.find((item) => item.dataset.versionPanel === next);
    panel.querySelectorAll("iframe[data-src]").forEach((frame) => {
      if (!frame.getAttribute("src")) frame.setAttribute("src", frame.dataset.src);
    });
    if (location.hash !== `#${next}`) {
      history.replaceState(null, "", `#${next}`);
    }
  };

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      activate(button.dataset.versionTarget);
    });
  });

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    const id = link.getAttribute("href").slice(1);
    if (!ids.has(id)) return;
    link.addEventListener("click", (event) => {
      event.preventDefault();
      activate(id);
      document.querySelector(".version-switcher")?.scrollIntoView({ block: "start" });
    });
  });

  window.addEventListener("hashchange", () => {
    activate(location.hash.replace(/^#/, ""));
  });

  const initial = location.hash.replace(/^#/, "");
  activate(ids.has(initial) ? initial : panels[0].dataset.versionPanel);
}

initGalleryLightbox();
initVersionSwitcher();

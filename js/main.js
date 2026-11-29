import { contactLinks, projects } from "./projects.js";

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const technologyIconPaths = {
  HTML5: "assets/icons/html5.svg",
  CSS3: "assets/icons/css3.svg",
  JavaScript: "assets/icons/javascript.svg",
  Git: "assets/icons/git.svg",
  GitHub: "assets/icons/github.svg",
  Electron: "assets/icons/electron.svg",
  React: "assets/icons/react.svg",
  TypeScript: "assets/icons/typescript.svg",
  Vite: "assets/icons/vite.svg",
  SQLite: "assets/icons/sqlite.svg",
  Supabase: "assets/icons/supabase.svg"
};

function createElement(tagName, className, textContent) {
  const element = document.createElement(tagName);
  if (className) element.className = className;
  if (textContent) element.textContent = textContent;
  return element;
}

function normalizeProjectUrl(url) {
  if (!url) return null;

  try {
    const normalizedUrl = new URL(url.includes("://") ? url : `https://${url}`);
    return ["http:", "https:"].includes(normalizedUrl.protocol) ? normalizedUrl.href : null;
  } catch {
    return null;
  }
}

function createProjectLink(label, url) {
  const href = normalizeProjectUrl(url);
  if (!href) return null;

  const link = createElement("a", "", label);
  link.href = href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  return link;
}

function createProjectAction(label, icon, url, variant, isDownload = false) {
  const action = createProjectLink(label, url);
  if (!action) return null;
  action.className = `button ${variant} project-action`;

  const iconElement = createElement("span", "project-action-icon", icon);
  iconElement.setAttribute("aria-hidden", "true");
  action.append(iconElement);

  if (isDownload) action.setAttribute("download", "");
  return action;
}

function createProjectAvailability(message) {
  const status = createElement("div", "project-availability");
  status.setAttribute("role", "status");

  const label = createElement("p", "project-availability-label", "Em desenvolvimento");
  const indicator = createElement("span", "project-availability-indicator");
  indicator.setAttribute("aria-hidden", "true");
  label.prepend(indicator);

  status.append(label, createElement("p", "project-availability-message", message));
  return status;
}

function createTechnologyBadge(technology) {
  const item = createElement("li", "");
  const iconPath = technologyIconPaths[technology];

  if (iconPath) {
    const icon = document.createElement("img");
    icon.src = iconPath;
    icon.alt = "";
    icon.width = 18;
    icon.height = 18;
    icon.setAttribute("aria-hidden", "true");
    item.append(icon);
  }

  item.append(createElement("span", "", technology));
  return item;
}

function renderProjects() {
  const grid = document.querySelector("[data-projects-grid]");
  if (!grid) return;

  const fragment = document.createDocumentFragment();
  projects.forEach((project, index) => {
    const card = createElement("article", "project-card");
    const preview = createElement("div", "project-preview");
    preview.classList.add("reveal");
    preview.style.setProperty("--reveal-delay", `${index * 70}ms`);
    preview.style.setProperty("--project-color", project.accent);
    const previewImage = document.createElement("img");
    previewImage.src = project.image;
    previewImage.alt = project.imageAlt;
    previewImage.width = project.imageWidth || 960;
    previewImage.height = project.imageHeight || 640;
    previewImage.loading = "lazy";
    preview.append(previewImage);

    const content = createElement("div", "project-content");
    content.classList.add("reveal");
    content.style.setProperty("--reveal-delay", `${index * 70 + 70}ms`);
    content.append(createElement("p", "project-type", project.type));
    content.append(createElement("h3", "", project.title));
    content.append(createElement("p", "", project.description));

    const technologies = createElement("ul", "project-technologies");
    technologies.setAttribute("aria-label", "Tecnologias utilizadas");
    project.technologies.forEach((technology) => technologies.append(createTechnologyBadge(technology)));
    content.append(technologies);

    if (project.accessStatus === "development") {
      content.append(createProjectAvailability(project.statusMessage));
    } else {
      if (project.download || project.website) {
        const actions = createElement("div", "project-actions");
        const downloadAction = createProjectAction("Download", "↓", project.download, "button-primary", true);
        const websiteAction = createProjectAction("Ver site", "↗", project.website, "button-secondary");
        if (downloadAction) actions.append(downloadAction);
        if (websiteAction) actions.append(websiteAction);
        if (actions.childElementCount) content.append(actions);
      }

      if (project.github || project.demo) {
        const links = createElement("div", "project-links");
        const githubLink = createProjectLink("Ver código", project.github);
        const demoLink = createProjectLink("Ver demonstração", project.demo);
        if (githubLink) links.append(githubLink);
        if (demoLink) links.append(demoLink);
        if (links.childElementCount) content.append(links);
      }
    }

    card.append(preview, content);
    fragment.append(card);
  });
  grid.replaceChildren(fragment);
}

function renderContactLinks() {
  const container = document.querySelector("[data-contact-links]");
  if (!container) return;

  const fragment = document.createDocumentFragment();
  contactLinks.forEach(({ label, url }) => {
    const link = createElement("a", "", label);
    link.href = url;
    if (url.startsWith("http")) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
    fragment.append(link);
  });
  container.replaceChildren(fragment);
}

function setupMobileMenu() {
  const toggle = document.querySelector("[data-menu-toggle]");
  const navigation = document.querySelector("[data-navigation]");
  if (!toggle || !navigation) return;

  const closeMenu = () => {
    toggle.setAttribute("aria-expanded", "false");
    toggle.querySelector(".visually-hidden").textContent = "Abrir menu de navegação";
    navigation.classList.remove("is-open");
  };

  toggle.addEventListener("click", () => {
    const willOpen = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(willOpen));
    toggle.querySelector(".visually-hidden").textContent = willOpen ? "Fechar menu de navegação" : "Abrir menu de navegação";
    navigation.classList.toggle("is-open", willOpen);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeMenu();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      closeMenu();
      toggle.focus();
    }
  });
}

function setupScrollInterface() {
  const button = document.querySelector("[data-back-to-top]");
  const indicator = document.querySelector("[data-scroll-progress]");
  const header = document.querySelector("[data-header]");
  if (!button || !indicator || !header) return;

  let animationFrame;
  const updateScrollInterface = () => {
    const scrollableHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = scrollableHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / scrollableHeight) * 100)) : 0;
    button.classList.toggle("is-visible", window.scrollY > 500);
    button.style.setProperty("--scroll-progress", String(100 - progress));
    header.classList.toggle("is-scrolled", window.scrollY > 8);
    animationFrame = undefined;
  };

  const scheduleUpdate = () => {
    if (animationFrame === undefined) animationFrame = window.requestAnimationFrame(updateScrollInterface);
  };

  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate, { passive: true });
  updateScrollInterface();
  button.addEventListener("click", () => window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" }));
}

function setupActiveNavigation() {
  const links = [...document.querySelectorAll(".main-navigation a")];
  const sections = links.map((link) => document.querySelector(link.hash)).filter(Boolean);
  const linkById = new Map(links.map((link) => [link.hash.slice(1), link]));
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((link) => link.removeAttribute("aria-current"));
      linkById.get(entry.target.id)?.setAttribute("aria-current", "location");
    });
  }, { rootMargin: "-35% 0px -55% 0px", threshold: 0 });
  sections.forEach((section) => observer.observe(section));
}

function setupRevealAnimations() {
  if (prefersReducedMotion || !("IntersectionObserver" in window)) return;

  const elements = document.querySelectorAll(".reveal");
  document.documentElement.classList.add("js-reveal-ready");

  const observer = new IntersectionObserver((entries, revealObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  elements.forEach((element) => observer.observe(element));
}

function setCurrentYear() {
  document.querySelector("[data-current-year]").textContent = String(new Date().getFullYear());
}

function setupCursorAura() {
  const supportsFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const cursor = document.querySelector("[data-cursor-aura]");
  const dot = document.querySelector("[data-cursor-dot]");
  const ring = document.querySelector("[data-cursor-ring]");
  if (!supportsFinePointer || prefersReducedMotion || !cursor || !dot || !ring) return;

  const interactiveSelector = "a[href], button, [role='button']";
  const editableSelector = "input, textarea, select, [contenteditable='true']";
  let pointerX = -100;
  let pointerY = -100;
  let ringX = -100;
  let ringY = -100;
  let animationFrame;

  const renderCursor = () => {
    ringX += (pointerX - ringX) * 0.16;
    ringY += (pointerY - ringY) * 0.16;
    dot.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0) translate(-50%, -50%)`;
    ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;

    if (Math.abs(pointerX - ringX) > 0.1 || Math.abs(pointerY - ringY) > 0.1) {
      animationFrame = window.requestAnimationFrame(renderCursor);
    } else {
      animationFrame = undefined;
    }
  };

  const scheduleRender = () => {
    if (animationFrame === undefined) animationFrame = window.requestAnimationFrame(renderCursor);
  };

  const hideCursor = () => {
    if (animationFrame !== undefined) window.cancelAnimationFrame(animationFrame);
    animationFrame = undefined;
    cursor.classList.remove("is-visible", "is-interactive", "is-pressed");
    document.body.classList.remove("has-custom-cursor");
  };

  const handlePointerMove = (event) => {
    const target = event.target;
    const isEditable = target.closest(editableSelector);
    if (isEditable) {
      hideCursor();
      return;
    }

    pointerX = event.clientX;
    pointerY = event.clientY;
    cursor.classList.add("is-visible");
    cursor.classList.toggle("is-interactive", Boolean(target.closest(interactiveSelector)));
    document.body.classList.add("has-custom-cursor");
    scheduleRender();
  };

  window.addEventListener("pointermove", handlePointerMove, { passive: true });
  window.addEventListener("pointerdown", () => cursor.classList.add("is-pressed"), { passive: true });
  window.addEventListener("pointerup", () => cursor.classList.remove("is-pressed"), { passive: true });
  window.addEventListener("pointercancel", () => cursor.classList.remove("is-pressed"), { passive: true });
  document.addEventListener("mouseout", (event) => {
    if (!event.relatedTarget) hideCursor();
  });
  window.addEventListener("blur", hideCursor);
}

renderProjects();
renderContactLinks();
setupMobileMenu();
setupScrollInterface();
setupActiveNavigation();
setupRevealAnimations();
setCurrentYear();
setupCursorAura();

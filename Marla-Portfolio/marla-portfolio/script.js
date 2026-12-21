/*
  Marla Florenciano — Personal IT Portfolio
  Update the profileLinks values below when your accounts and resume are ready.
  Use full URLs, for example: "https://github.com/yourusername".
*/

const profileLinks = {
  github: "https://github.com/marlalily0316",
  linkedin: "",
  facebook: "https://www.facebook.com/marla.florenciano",
  tiktok: "",
  resume: ""
};

const menuToggle = document.querySelector(".menu-toggle");
const primaryNavigation = document.querySelector(".primary-nav");
const navLinks = document.querySelectorAll(".nav-link");
const currentYear = document.querySelector("#current-year");

// Keep the footer year up to date automatically.
if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

// Mobile navigation: open and close the menu accessibly.
if (menuToggle && primaryNavigation) {
  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation menu" : "Close navigation menu");
    primaryNavigation.classList.toggle("is-open", !isExpanded);
    document.body.classList.toggle("menu-open", !isExpanded);
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation menu");
      primaryNavigation.classList.remove("is-open");
      document.body.classList.remove("menu-open");
    });
  });
}

// Render only social/profile links that have real URLs entered above.
const socialLabels = {
  github: "GitHub",
  linkedin: "LinkedIn",
  facebook: "Facebook",
  tiktok: "TikTok"
};

function makeProfileLink(key, label, className) {
  const link = document.createElement("a");
  link.className = className;
  link.href = profileLinks[key].trim();
  link.textContent = label;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.setAttribute("aria-label", label);
  return link;
}

const headerProfileLinks = document.querySelector("#header-profile-links");
const heroProfileLinks = document.querySelector("#hero-profile-links");
const socialLinksContainer = document.querySelector("#social-links");
const socialHint = document.querySelector("#social-hint");

Object.entries(socialLabels).forEach(([key, label]) => {
  const url = profileLinks[key];
  if (typeof url !== "string" || !url.trim()) return;

  if (headerProfileLinks) {
    headerProfileLinks.appendChild(makeProfileLink(key, label.slice(0, 1), "header-profile-link"));
  }
  if (heroProfileLinks && (key === "github" || key === "linkedin")) {
    heroProfileLinks.appendChild(makeProfileLink(key, label, "hero-profile-link"));
  }
  if (socialLinksContainer) {
    socialLinksContainer.appendChild(makeProfileLink(key, label, "social-link"));
  }
});

// Add a resume link only when a real resume file or URL is provided.
if (profileLinks.resume && profileLinks.resume.trim()) {
  const resumeUrl = profileLinks.resume.trim();
  if (headerProfileLinks) {
    const resumeHeaderLink = makeProfileLink("resume", "CV ↓", "header-profile-link resume-link");
    resumeHeaderLink.href = resumeUrl;
    resumeHeaderLink.setAttribute("aria-label", "Download resume");
    headerProfileLinks.appendChild(resumeHeaderLink);
  }
  if (heroProfileLinks) {
    const resumeHeroLink = makeProfileLink("resume", "Download Resume", "hero-profile-link");
    resumeHeroLink.href = resumeUrl;
    heroProfileLinks.appendChild(resumeHeroLink);
  }
}

const hasSocialLinks = Object.keys(socialLabels).some((key) => {
  return typeof profileLinks[key] === "string" && profileLinks[key].trim().length > 0;
});
if (socialHint && hasSocialLinks) {
  socialHint.hidden = true;
}

// Highlight the navigation item for the section currently in view.
const sections = document.querySelectorAll("main section[id]");

if ("IntersectionObserver" in window && sections.length > 0) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const currentId = entry.target.getAttribute("id");
        navLinks.forEach((link) => {
          const isActive = link.getAttribute("href") === `#${currentId}`;
          link.classList.toggle("active", isActive);
        });
      }
    });
  }, {
    rootMargin: "-35% 0px -55% 0px",
    threshold: 0
  });

  sections.forEach((section) => sectionObserver.observe(section));
}

const content = window.portfolioContent || {
  skills: [],
  projects: [],
  experience: [],
  publications: [],
  awards: [],
  interests: []
};

const createElement = (tagName, className, text) => {
  const element = document.createElement(tagName);
  if (className) {
    element.className = className;
  }
  if (text) {
    element.textContent = text;
  }
  return element;
};

const renderSkills = () => {
  const container = document.querySelector("[data-skills]");
  if (!container) {
    return;
  }

  content.skills.forEach((skill) => {
    const card = createElement("article", "skill-card");
    card.append(createElement("span", "skill-tag", skill.tag));
    card.append(createElement("h3", "", skill.title));
    card.append(createElement("p", "", skill.description));
    container.append(card);
  });
};

const renderProjects = () => {
  const container = document.querySelector("[data-projects]");
  if (!container) {
    return;
  }

  content.projects.forEach((project) => {
    const card = createElement("article", "project-card");
    if (project.image) {
      const visual = createElement("div", "project-visual");
      const image = createElement("img", "");
      image.src = project.image;
      image.alt = `${project.title} visual`;
      visual.append(image);
      card.append(visual);
    }

    card.append(createElement("span", "project-status", project.status));
    card.append(createElement("h3", "", project.title));
    card.append(createElement("p", "", project.description));

    const tags = createElement("ul", "project-meta");
    project.tags.forEach((tag) => tags.append(createElement("li", "", tag)));
    card.append(tags);

    const link = createElement("a", "button button-secondary", "Open project");
    link.href = project.url;
    link.target = "_blank";
    link.rel = "noopener";
    card.append(link);

    container.append(card);
  });
};

const renderPublications = () => {
  const container = document.querySelector("[data-publications]");
  if (!container) {
    return;
  }

  content.publications.forEach((documentItem) => {
    const card = createElement("article", "document-card");
    const detail = createElement("div", "");
    detail.append(createElement("h3", "", documentItem.title));
    detail.append(createElement("p", "", documentItem.description));

    const link = createElement("a", "button button-secondary", "View PDF");
    link.href = documentItem.url;
    link.target = "_blank";
    link.rel = "noopener";

    card.append(detail);
    card.append(link);
    container.append(card);
  });
};

const renderAwards = () => {
  const container = document.querySelector("[data-awards]");
  if (!container) {
    return;
  }

  content.awards.forEach((award) => {
    const card = createElement("article", "award-card");
    if (award.image) {
      const image = createElement("img", "award-logo");
      image.src = award.image;
      image.alt = `${award.title} visual`;
      card.append(image);
    } else {
      card.append(createElement("span", "award-mark", award.year.slice(0, 4)));
    }
    card.append(createElement("p", "award-year", award.year));
    card.append(createElement("h3", "", award.title));
    card.append(createElement("p", "", award.description));
    if (award.url) {
      const link = createElement("a", "text-link award-link", "View reference");
      link.href = award.url;
      link.target = "_blank";
      link.rel = "noopener";
      card.append(link);
    }
    container.append(card);
  });
};

const renderInterests = () => {
  const container = document.querySelector("[data-interests]");
  if (!container) {
    return;
  }

  content.interests.forEach((interest) => {
    const card = createElement("article", "interest-card");
    const image = createElement("img", "interest-image");
    image.src = interest.image;
    image.alt = `${interest.title} visual`;
    card.append(image);

    const detail = createElement("div", "interest-detail");
    detail.append(createElement("h3", "", interest.title));
    detail.append(createElement("p", "", interest.description));
    card.append(detail);
    container.append(card);
  });
};

const renderExperience = () => {
  const container = document.querySelector("[data-experience]");
  if (!container) {
    return;
  }

  content.experience.forEach((item) => {
    const entry = createElement("article", "timeline-item");
    const header = createElement("div", "timeline-header");
    const identity = createElement("div", "timeline-identity");
    if (item.logo) {
      const logo = createElement("img", "timeline-logo");
      logo.src = item.logo;
      logo.alt = `${item.organization} logo`;
      identity.append(logo);
    }

    const titleGroup = createElement("div", "");
    titleGroup.append(createElement("h3", "", item.role));
    titleGroup.append(createElement("p", "timeline-organization", item.organization));
    identity.append(titleGroup);

    const meta = createElement("p", "timeline-meta", `${item.period} | ${item.location}`);
    header.append(identity);
    header.append(meta);
    entry.append(header);
    entry.append(createElement("p", "timeline-summary", item.summary));

    if (item.highlights && item.highlights.length) {
      const list = createElement("ul", "timeline-list");
      item.highlights.forEach((highlight) => list.append(createElement("li", "", highlight)));
      entry.append(list);
    }
    container.append(entry);
  });
};

const renderEducation = () => {
  const container = document.querySelector("[data-education]");
  const education = content.education;
  if (!container || !education) {
    return;
  }

  const heading = createElement("div", "education-header");
  const identity = createElement("div", "timeline-identity");
  if (education.logo) {
    const logo = createElement("img", "timeline-logo");
    logo.src = education.logo;
    logo.alt = `${education.institution} logo`;
    identity.append(logo);
  }

  const titleGroup = createElement("div", "");
  titleGroup.append(createElement("h3", "", education.degree));
  titleGroup.append(createElement("p", "timeline-organization", `${education.institution}, ${education.location}`));
  identity.append(titleGroup);
  heading.append(identity);
  heading.append(createElement("p", "timeline-meta", education.period));

  const coursework = createElement("ul", "coursework-list");
  education.coursework.forEach((course) => coursework.append(createElement("li", "", course)));

  container.append(heading);
  container.append(createElement("p", "timeline-summary", education.result));
  container.append(createElement("p", "timeline-summary", education.project));
  container.append(coursework);
};

const bindNavigation = () => {
  const toggle = document.querySelector("[data-nav-toggle]");
  const nav = document.querySelector("[data-nav]");
  const links = [...document.querySelectorAll(".site-nav a")];
  const sections = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    links.forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        links.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );

  sections.forEach((section) => observer.observe(section));
};

const setCurrentYear = () => {
  const year = document.querySelector("[data-current-year]");
  if (year) {
    year.textContent = new Date().getFullYear();
  }
};

renderSkills();
renderProjects();
renderExperience();
renderEducation();
renderPublications();
renderAwards();
renderInterests();
bindNavigation();
setCurrentYear();

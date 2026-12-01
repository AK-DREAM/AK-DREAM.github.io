// Academic homepage content, kept separate from presentation.
function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]);
}

function safeUrl(value) {
  if (!value) return "";
  try {
    const url = new URL(value, window.location.href);
    return ["http:", "https:", "mailto:"].includes(url.protocol) ? url.href : "";
  } catch {
    return "";
  }
}

function link(label, url, className = "") {
  const href = safeUrl(url);
  return href ? `<a href="${escapeHtml(href)}" class="${className}">${escapeHtml(label)}</a>` : "";
}

function showSection(id, visible) {
  document.getElementById(id).hidden = !visible;
  document.querySelectorAll(`nav a[href="#${id}"]`).forEach((item) => { item.hidden = !visible; });
}

function authorLine(authors, name) {
  // The profile may include a Chinese name; match the English name in author lists.
  const englishName = String(name).split(/[（(]/)[0].trim();
  if (!englishName) return escapeHtml(authors);
  return String(authors).split(englishName).map(escapeHtml).join(`<strong>${escapeHtml(englishName)}</strong>`);
}

function populateHomepage(cfg) {
  document.getElementById("current-year").textContent = new Date().getFullYear();
  const interests = cfg.researchInterests || [];
  document.getElementById("research-interests").innerHTML = interests.length ? `<strong>Research Interests:</strong> ${interests.map(escapeHtml).join("; ")}.` : "";
  document.querySelectorAll("[data-config]").forEach((element) => {
    element.textContent = cfg[element.dataset.config] || "";
  });
  document.getElementById("about-bio").innerHTML = String(cfg.bio).split(/\n\s*\n/).map(paragraph => `<p>${escapeHtml(paragraph).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")}</p>`).join("");
  document.title = `${cfg.name} | ${cfg.university}`;
  document.querySelector('meta[name="description"]').content = cfg.bio.replace(/\*\*/g, "").replace(/\n+/g, " ");
  document.querySelector('meta[property="og:title"]').content = document.title;
  document.querySelector('meta[property="og:description"]').content = document.querySelector('meta[name="description"]').content;

  const photo = document.getElementById("profile-photo");
  photo.parentElement.hidden = !safeUrl(cfg.photo);
  if (safeUrl(cfg.photo)) photo.src = safeUrl(cfg.photo);
  photo.alt = cfg.name;

  const labels = { cv: "CV", github: "GitHub", scholar: "Google Scholar", twitter: "X / Twitter", linkedin: "LinkedIn" };
  const contacts = Object.entries(labels)
    .map(([key, label]) => link(label, cfg.links?.[key]))
    .filter(Boolean);
  const detail = (icon, content) => `<li><i class="${icon}" aria-hidden="true"></i><span>${content}</span></li>`;
  const optionalLink = (label, url) => link(label, url) || `<span class="unfilled-link">${escapeHtml(label)}</span>`;
  document.getElementById("profile-links").innerHTML = [
    detail("fa-solid fa-user-graduate", escapeHtml(cfg.role)),
    detail("fa-solid fa-building-columns", optionalLink(cfg.university, cfg.affiliationLink)),
    cfg.location ? detail("fa-solid fa-location-dot", escapeHtml(cfg.location)) : "",
    cfg.email ? detail("fa-solid fa-envelope", link(`Email (${cfg.email})`, `mailto:${cfg.email}`)) : "",
    detail("fa-brands fa-github", optionalLink("GitHub", cfg.links?.github)),
    detail("fa-solid fa-graduation-cap", optionalLink("Google Scholar", cfg.links?.scholar)),
    cfg.links?.cv ? detail("fa-regular fa-file-pdf", link("CV", cfg.links.cv)) : "",
    cfg.links?.linkedin ? detail("fa-brands fa-linkedin", link("LinkedIn", cfg.links.linkedin)) : "",
    cfg.links?.twitter ? detail("fa-brands fa-x-twitter", link("X / Twitter", cfg.links.twitter)) : "",
    cfg.links?.website ? detail("fa-solid fa-link", link("Website", cfg.links.website)) : "",
  ].join("");
  document.getElementById("contact-links").innerHTML = [link("Email", cfg.email ? `mailto:${cfg.email}` : ""), ...contacts].filter(Boolean).join(' · ');
  document.getElementById("contact-intro").textContent = cfg.contactIntro || "Please feel free to reach out!";
  showSection("contact", Boolean(cfg.email || contacts.length));

  const publications = cfg.publications || [];
  showSection("publications", publications.length > 0);
  document.getElementById("cfg-publications").innerHTML = publications.map((paper) => {
    const image = safeUrl(paper.image);
    const imageMarkup = image ? `<a href="${escapeHtml(image)}" aria-label="View full figure for ${escapeHtml(paper.title)}"><img src="${escapeHtml(image)}" class="teaser" alt="${escapeHtml(paper.imageAlt || paper.title)}" loading="lazy"></a>` : "";
    const badge = paper.conference_short ? `<span class="badge">${escapeHtml(paper.conference_short)}</span>` : "";
    const title = link(paper.title, paper.links?.pdf) || escapeHtml(paper.title);
    return `<li><article class="pub-row${image || badge ? "" : " no-thumbnail"}">
      ${image || badge ? `<div class="abbr${image ? "" : " no-teaser"}">${imageMarkup}${badge}</div>` : ""}
      <div class="publication-text">
        <div class="title">${title}</div>
        <div class="author">${authorLine(paper.authors, cfg.name)}</div>
        <div class="periodical"><em>${escapeHtml(paper.venue)}</em></div>
        <div class="links">${[link("Paper", paper.links?.paper || paper.links?.pdf), link("Code", paper.links?.code)].filter(Boolean).join(" ")}</div>
      </div>
    </article></li>`;
  }).join("");

  const news = cfg.news || [];
  showSection("news", news.length > 0);
  document.getElementById("cfg-news").innerHTML = [...news].sort((a, b) => b.date.localeCompare(a.date)).map((item) => `<li><strong>${escapeHtml(item.date)}:</strong> ${escapeHtml(item.text)}</li>`).join("");

  const experiences = cfg.experience || [];
  showSection("internships", experiences.length > 0);
  document.getElementById("cfg-experience").innerHTML = experiences.map((item) => `<article class="experience-item">
    <div class="entry-heading"><h3>${escapeHtml(item.institution)}</h3><span class="entry-date">${escapeHtml(item.period)}</span></div>
    ${item.advisor ? `<p class="entry-detail">Supervised by ${escapeHtml(item.advisor)}</p>` : ""}
  </article>`).join("");

  const projects = cfg.projects || [];
  showSection("projects", projects.length > 0);
  document.getElementById("cfg-projects").innerHTML = projects.map((item) => `<article class="pub-row project-item${item.image ? "" : " no-thumbnail"}">
    ${safeUrl(item.image) ? `<div class="abbr"><a href="${escapeHtml(safeUrl(item.image))}"><img class="teaser" src="${escapeHtml(safeUrl(item.image))}" alt="${escapeHtml(item.imageAlt || item.name)}" loading="lazy"></a></div>` : ""}
    <div class="project-text">
    <h3>${link(item.name, item.url) || escapeHtml(item.name)}</h3>
    <p>${escapeHtml(item.desc)}</p>
    <p class="project-tags">${(item.tags || []).map(escapeHtml).join(" · ")}</p>
    <p class="project-link">${[link("Paper", item.paper), link("Code", item.url)].filter(Boolean).join(" | ")}</p>
    </div></article>`).join("");

  const honors = cfg.honors || [];
  showSection("honors", honors.length > 0);
  document.getElementById("cfg-honors").innerHTML = [...honors].sort((a, b) => b.date.localeCompare(a.date)).map((item) => `<li><span class="award-date">${escapeHtml(item.date)}</span><span><strong>${escapeHtml(item.title)}</strong>, ${escapeHtml(item.detail)}</span></li>`).join("");

  const education = cfg.education || [];
  showSection("education", education.length > 0);
  document.getElementById("cfg-education").innerHTML = education.map((item) => `<article class="education-item">
    <div class="entry-heading"><h3>${escapeHtml(item.institution)}</h3><span class="entry-date">${escapeHtml(item.period)}</span></div>
    <p>${escapeHtml(item.degree)}</p>
  </article>`).join("");
}

if (typeof USER_CONFIG !== "undefined") populateHomepage(USER_CONFIG);

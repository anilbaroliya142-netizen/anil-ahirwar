(() => {
  const STORAGE_KEY = "anil_student_profile_v3";
  const THEME_KEY = "anil_student_profile_theme";

  const DEFAULT_PROFILE = {
    name: "Anil Ahirwar",
    enrollment: "0112CS251032",
    headline: "B.Tech, Computer Science Engineering | 3rd Semester",
    branch: "B.Tech – Computer Science Engineering",
    college: "Bansal Institute of Technology, Bhopal",
    batch: "2025–2029",
    semester: "3rd Semester",
    cgpa: "6.82 / 10",
    githubId: "anilbaroliya142-netizen",
    phone: "+91-8251039198",
    email: "anilbaroliya142@gmail.com",
    linkedin: "",
    photoDataUrl: "assets/profile-photo.jpg",
    bioLine1: "CSE Student | Aspiring Software Developer 🚀",
    bioLine2: "Java | DSA | Backend Development",
    bioLine3: "Learning, Building & Growing 💻",
    about:
      "Motivated Computer Science Engineering student with an interest in Java programming, software development, and problem-solving. Seeking internship opportunities to apply technical knowledge, build practical skills, and contribute to real-world software projects.",
    class12School: "Govt. Boys Higher Secondary School, Kumbhraj, Guna (MP Board)",
    class12Meta: "2025 | 74%",
    class10School: "Govt. Boys Higher Secondary School, Kumbhraj, Guna (MP Board)",
    class10Meta: "2023 | 74%",
    skillsProgramming: ["Java", "C", "C++"],
    skillsJavaTopics: [
      "Basics",
      "Arrays",
      "Strings",
      "Sorting",
      "Object-Oriented Programming (learning)",
    ],
    skillsWeb: ["HTML", "CSS", "DSA", "Backend Development"],
    skillsTools: ["Visual Studio Code", "Java HTTP Server"],
    strengths: [
      "Quick learner",
      "Adaptability",
      "Problem-solving",
      "Communication",
      "Teamwork",
      "Creative thinking",
    ],
    certifications: [
      "Basics of C Programming – NPTEL (2025)",
      "Photography Certificate",
      "Member, Digital Club – Bansal Institute of Technology",
    ],
    projects: [
      {
        title: "Age Access System",
        stack: "Java, HTML, CSS",
        bullets: [
          "Built a web-based age verification application with a Java backend and HTML/CSS frontend.",
          "Checks the age entered by the user and displays “Access Granted” for ages 18 and above or “Access Denied” for younger users.",
          "Used Java's built-in HTTP server to handle requests from the frontend.",
          "Added a Back button and an interactive interface for navigation.",
        ],
        link: "",
      },
    ],
  };

  let profile = loadProfile();
  let toastTimer = null;

  const $ = (id) => document.getElementById(id);

  function loadProfile() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_PROFILE);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(DEFAULT_PROFILE),
        ...parsed,
        skillsProgramming: Array.isArray(parsed.skillsProgramming)
          ? parsed.skillsProgramming
          : [...DEFAULT_PROFILE.skillsProgramming],
        skillsJavaTopics: Array.isArray(parsed.skillsJavaTopics)
          ? parsed.skillsJavaTopics
          : [...DEFAULT_PROFILE.skillsJavaTopics],
        skillsWeb: Array.isArray(parsed.skillsWeb)
          ? parsed.skillsWeb
          : [...DEFAULT_PROFILE.skillsWeb],
        skillsTools: Array.isArray(parsed.skillsTools)
          ? parsed.skillsTools
          : [...DEFAULT_PROFILE.skillsTools],
        strengths: Array.isArray(parsed.strengths)
          ? parsed.strengths
          : [...DEFAULT_PROFILE.strengths],
        certifications: Array.isArray(parsed.certifications)
          ? parsed.certifications
          : [...DEFAULT_PROFILE.certifications],
        projects: Array.isArray(parsed.projects)
          ? parsed.projects
          : structuredClone(DEFAULT_PROFILE.projects),
      };
    } catch {
      return structuredClone(DEFAULT_PROFILE);
    }
  }

  function saveProfile(nextProfile) {
    profile = nextProfile;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  }

  function getInitials(name) {
    const parts = (name || "AA").trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return "AA";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function showToast(message) {
    const toast = $("toast");
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2800);
  }

  function renderAvatar() {
    const initials = getInitials(profile.name);
    $("brandInitials").textContent = initials;
    $("avatarInitials").textContent = initials;

    const img = $("avatarImg");
    if (profile.photoDataUrl) {
      img.src = profile.photoDataUrl;
      img.alt = `Profile photo of ${profile.name}`;
      img.hidden = false;
      $("avatarInitials").hidden = true;
      img.onerror = () => {
        img.hidden = true;
        $("avatarInitials").hidden = false;
      };
    } else {
      img.removeAttribute("src");
      img.hidden = true;
      $("avatarInitials").hidden = false;
    }
  }

  function renderEducation() {
    const timeline = $("educationTimeline");
    timeline.innerHTML = "";

    const entries = [
      {
        title: profile.branch,
        org: profile.college,
        meta: `${profile.batch} · ${profile.semester} · CGPA: ${profile.cgpa}`,
      },
      {
        title: "Class XII – MP Board",
        org: profile.class12School,
        meta: profile.class12Meta,
      },
      {
        title: "Class X – MP Board",
        org: profile.class10School,
        meta: profile.class10Meta,
      },
    ];

    entries.forEach((entry) => {
      if (!entry.title && !entry.org) return;
      const item = document.createElement("div");
      item.className = "timeline-item";

      const title = document.createElement("h3");
      title.className = "timeline-title";
      title.textContent = entry.title;

      const org = document.createElement("p");
      org.className = "timeline-org";
      org.textContent = entry.org;

      const meta = document.createElement("p");
      meta.className = "timeline-meta";
      meta.textContent = entry.meta;

      item.append(title, org, meta);
      timeline.appendChild(item);
    });
  }

  function renderSkillsAndStrengths() {
    const container = $("skillsCategories");
    container.innerHTML = "";

    const groups = [
      { label: "Programming Languages", items: profile.skillsProgramming },
      { label: "Java Topics", items: profile.skillsJavaTopics },
      { label: "Web & Backend Focus", items: profile.skillsWeb },
      { label: "Tools & Runtime", items: profile.skillsTools },
    ];

    groups.forEach((group) => {
      const valid = (group.items || []).filter((x) => x && x.trim());
      if (valid.length === 0) return;

      const block = document.createElement("div");
      const heading = document.createElement("h3");
      heading.className = "skill-group-label";
      heading.textContent = group.label;

      const wrap = document.createElement("div");
      wrap.className = "skills-wrap";
      valid.forEach((skill) => {
        const tag = document.createElement("span");
        tag.className = "skill-tag";
        tag.textContent = skill.trim();
        wrap.appendChild(tag);
      });

      block.append(heading, wrap);
      container.appendChild(block);
    });

    const strengthsEl = $("strengthsList");
    strengthsEl.innerHTML = "";
    (profile.strengths || [])
      .filter((s) => s && s.trim())
      .forEach((strength) => {
        const span = document.createElement("span");
        span.className = "strength-tag";
        span.textContent = strength.trim();
        strengthsEl.appendChild(span);
      });
  }

  function renderContactLinks() {
    const phoneEl = $("contactPhone");
    phoneEl.innerHTML = "";
    if (profile.phone && profile.phone.trim()) {
      const a = document.createElement("a");
      a.href = `tel:${profile.phone.replace(/[^+\d]/g, "")}`;
      a.className = "contact-value font-mono";
      a.textContent = profile.phone.trim();
      phoneEl.appendChild(a);
    } else {
      phoneEl.textContent = "Not added yet";
      phoneEl.className = "contact-value muted-placeholder";
    }

    const emailEl = $("contactEmail");
    emailEl.innerHTML = "";
    if (profile.email && profile.email.trim()) {
      const a = document.createElement("a");
      a.href = `mailto:${profile.email.trim()}`;
      a.className = "contact-value";
      a.textContent = profile.email.trim();
      emailEl.appendChild(a);
      $("heroEmailBtn").href = `mailto:${profile.email.trim()}`;
      $("heroEmailBtn").hidden = false;
    } else {
      emailEl.textContent = "Not added yet";
      emailEl.className = "contact-value muted-placeholder";
      $("heroEmailBtn").hidden = true;
    }

    const ghId = (profile.githubId || "").trim();
    const ghUrl = ghId ? `https://github.com/${encodeURIComponent(ghId)}` : "#";
    const ghLink = $("contactGithubLink");
    ghLink.href = ghUrl;
    ghLink.textContent = ghId ? `github.com/${ghId}` : "Not set";
    $("heroGithubBtn").href = ghUrl;
    $("githubHeaderLink").href = ghUrl;
    $("githubHeaderLink").textContent = ghId ? `@${ghId} ↗` : "GitHub ↗";

    const linkedinEl = $("contactLinkedin");
    linkedinEl.innerHTML = "";
    if (profile.linkedin && profile.linkedin.trim()) {
      const a = document.createElement("a");
      a.href = profile.linkedin.trim();
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.className = "contact-value";
      a.textContent = profile.linkedin.trim().replace(/^https?:\/\/(www\.)?/, "");
      linkedinEl.className = "contact-value";
      linkedinEl.appendChild(a);
    } else {
      linkedinEl.textContent = "To be added";
      linkedinEl.className = "contact-value muted-placeholder";
    }
  }

  function renderProjects() {
    const container = $("projectsList");
    container.innerHTML = "";

    if (!profile.projects || profile.projects.length === 0) {
      const box = document.createElement("div");
      box.className = "empty-box";
      box.textContent = "No projects added yet. Click '+ Add Project' to add one.";
      container.appendChild(box);
      return;
    }

    profile.projects.forEach((proj) => {
      if (!proj.title && (!proj.bullets || proj.bullets.length === 0)) return;
      const item = document.createElement("article");
      item.className = "project-item";

      const top = document.createElement("div");
      top.className = "project-top";

      const title = document.createElement("h3");
      title.className = "project-title";
      title.textContent = proj.title || "Untitled Project";
      top.appendChild(title);

      if (proj.stack) {
        const stack = document.createElement("span");
        stack.className = "project-stack";
        stack.textContent = proj.stack;
        top.appendChild(stack);
      }
      item.appendChild(top);

      const bullets = Array.isArray(proj.bullets)
        ? proj.bullets
        : proj.description
          ? proj.description.split("\n").map((s) => s.trim()).filter(Boolean)
          : [];

      if (bullets.length > 0) {
        const ul = document.createElement("ul");
        ul.className = "project-bullets";
        bullets.forEach((line) => {
          const li = document.createElement("li");
          li.textContent = line;
          ul.appendChild(li);
        });
        item.appendChild(ul);
      }

      if (proj.link) {
        const link = document.createElement("a");
        link.className = "project-link";
        link.href = proj.link;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "View Project ↗";
        item.appendChild(link);
      }

      container.appendChild(item);
    });
  }

  function renderCertifications() {
    const list = $("certList");
    list.innerHTML = "";
    const certs = (profile.certifications || []).filter((c) => c && c.trim());
    if (certs.length === 0) {
      const box = document.createElement("div");
      box.className = "empty-box";
      box.textContent = "No certifications or activities added yet.";
      list.appendChild(box);
      return;
    }

    certs.forEach((cert) => {
      const li = document.createElement("li");
      li.className = "cert-item";
      const dot = document.createElement("span");
      dot.className = "cert-dot";
      dot.setAttribute("aria-hidden", "true");
      const text = document.createElement("span");
      text.textContent = cert.trim();
      li.append(dot, text);
      list.appendChild(li);
    });
  }

  function renderProfile() {
    document.title = `${profile.name} — College Student Profile`;

    $("topbarEnroll").textContent = profile.enrollment;
    $("studentName").textContent = profile.name;
    $("heroHeadline").textContent = profile.headline;
    $("heroSemesterBadge").textContent = profile.semester;

    $("chipEnroll").textContent = profile.enrollment;
    $("chipCollege").textContent = profile.college;
    $("chipBatch").textContent = profile.batch;
    $("chipCgpa").textContent = profile.cgpa;

    const chipEmail = $("chipEmail");
    if (profile.email && profile.email.trim()) {
      chipEmail.textContent = profile.email.trim();
      chipEmail.href = `mailto:${profile.email.trim()}`;
      chipEmail.parentElement.hidden = false;
    } else {
      chipEmail.parentElement.hidden = true;
    }

    $("bioLine1").textContent = profile.bioLine1;
    $("bioLine2").textContent = profile.bioLine2;
    $("bioLine3").textContent = profile.bioLine3;

    $("detailName").textContent = profile.name;
    $("detailEnroll").textContent = profile.enrollment;
    $("detailBranch").textContent = profile.branch;
    $("detailCollege").textContent = profile.college;
    $("detailBatch").textContent = profile.batch;
    $("detailSemester").textContent = profile.semester;
    $("detailCgpa").textContent = profile.cgpa;

    $("aboutText").textContent = profile.about;
    $("footerName").textContent = profile.name;
    $("footerEnroll").textContent = profile.enrollment;
    $("footerCollege").textContent = profile.college;

    renderAvatar();
    renderEducation();
    renderSkillsAndStrengths();
    renderContactLinks();
    renderProjects();
    renderCertifications();
  }

  // GitHub Live Sync (Graceful Fallback)
  async function fetchGitHubProfile(manualTrigger = false) {
    const username = (profile.githubId || "").trim();
    const statusEl = $("githubStatusMsg");
    const repoGrid = $("repoGrid");

    if (!username) {
      statusEl.textContent = "Add a GitHub username in Edit Details to sync public repositories.";
      repoGrid.innerHTML = "";
      return;
    }

    statusEl.textContent = `Fetching public GitHub details for @${username}…`;

    try {
      const [userRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${encodeURIComponent(username)}`),
        fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=6`),
      ]);

      if (!userRes.ok) throw new Error(`GitHub status ${userRes.status}`);

      const userData = await userRes.json();
      const reposData = reposRes.ok ? await reposRes.json() : [];

      $("ghReposCount").textContent = String(userData.public_repos ?? 0);
      $("ghFollowersCount").textContent = String(userData.followers ?? 0);
      $("ghFollowingCount").textContent = String(userData.following ?? 0);

      repoGrid.innerHTML = "";
      if (Array.isArray(reposData) && reposData.length > 0) {
        statusEl.textContent = `Showing ${reposData.length} latest public repositories from @${username}:`;
        reposData.forEach((repo) => {
          const card = document.createElement("a");
          card.className = "repo-card";
          card.href = repo.html_url;
          card.target = "_blank";
          card.rel = "noopener noreferrer";

          const top = document.createElement("div");
          const name = document.createElement("h3");
          name.className = "repo-name";
          name.textContent = repo.name;
          top.appendChild(name);

          const desc = document.createElement("p");
          desc.className = "repo-desc";
          desc.textContent = repo.description || "No description provided.";
          top.appendChild(desc);

          const meta = document.createElement("div");
          meta.className = "repo-meta";
          meta.textContent = `${repo.language || "Code"} · ★ ${repo.stargazers_count ?? 0} · Forks ${repo.forks_count ?? 0}`;

          card.append(top, meta);
          repoGrid.appendChild(card);
        });
      } else {
        statusEl.textContent = `Connected to @${username} — no public repositories found yet.`;
      }

      if (manualTrigger) showToast("GitHub profile synced!");
    } catch {
      $("ghReposCount").textContent = "—";
      $("ghFollowersCount").textContent = "—";
      $("ghFollowingCount").textContent = "—";
      repoGrid.innerHTML = "";
      statusEl.textContent = `GitHub profile linked: github.com/${username} (live stats unavailable offline or rate-limited).`;
      if (manualTrigger) showToast("Could not reach GitHub API right now.");
    }
  }

  // Modal & Project Editor
  function createProjectRowEditor(project = { title: "", stack: "", bullets: [], link: "" }) {
    const row = document.createElement("div");
    row.className = "project-row-editor";

    row.innerHTML = `
      <label class="field">
        <span>Project Title</span>
        <input type="text" data-proj-field="title" placeholder="e.g., Age Access System" />
      </label>
      <label class="field">
        <span>Tech Stack</span>
        <input type="text" data-proj-field="stack" placeholder="e.g., Java, HTML, CSS" />
      </label>
      <label class="field field-full">
        <span>Key Points (one per line)</span>
        <textarea rows="3" data-proj-field="bullets" placeholder="Built a web-based application..."></textarea>
      </label>
      <label class="field field-full">
        <span>Project Link (Optional)</span>
        <input type="url" data-proj-field="link" placeholder="https://github.com/..." />
      </label>
      <div class="row-actions">
        <button type="button" class="btn btn-danger-ghost btn-sm remove-project-btn">Remove</button>
      </div>
    `;

    row.querySelector('[data-proj-field="title"]').value = project.title || "";
    row.querySelector('[data-proj-field="stack"]').value = project.stack || "";
    row.querySelector('[data-proj-field="bullets"]').value = Array.isArray(project.bullets)
      ? project.bullets.join("\n")
      : project.description || "";
    row.querySelector('[data-proj-field="link"]').value = project.link || "";

    row.querySelector(".remove-project-btn").addEventListener("click", () => row.remove());
    return row;
  }

  function openEditModal(scrollToProjects = false) {
    const form = $("editProfileForm");
    form.elements.name.value = profile.name;
    form.elements.enrollment.value = profile.enrollment;
    form.elements.headline.value = profile.headline;
    form.elements.githubId.value = profile.githubId;
    form.elements.bioLine1.value = profile.bioLine1;
    form.elements.bioLine2.value = profile.bioLine2;
    form.elements.bioLine3.value = profile.bioLine3;
    form.elements.about.value = profile.about;
    form.elements.branch.value = profile.branch;
    form.elements.college.value = profile.college;
    form.elements.batch.value = profile.batch;
    form.elements.semester.value = profile.semester;
    form.elements.cgpa.value = profile.cgpa;
    form.elements.phone.value = profile.phone;
    form.elements.email.value = profile.email;
    form.elements.linkedin.value = profile.linkedin;
    form.elements.class12School.value = profile.class12School;
    form.elements.class12Meta.value = profile.class12Meta;
    form.elements.class10School.value = profile.class10School;
    form.elements.class10Meta.value = profile.class10Meta;
    form.elements.skillsProgramming.value = profile.skillsProgramming.join(", ");
    form.elements.skillsJavaTopics.value = profile.skillsJavaTopics.join(", ");
    form.elements.skillsWeb.value = profile.skillsWeb.join(", ");
    form.elements.skillsTools.value = profile.skillsTools.join(", ");
    form.elements.strengths.value = profile.strengths.join(", ");
    form.elements.certifications.value = profile.certifications.join("\n");

    const rowsContainer = $("projectRowsContainer");
    rowsContainer.innerHTML = "";
    if (profile.projects.length > 0) {
      profile.projects.forEach((p) => rowsContainer.appendChild(createProjectRowEditor(p)));
    } else if (scrollToProjects) {
      rowsContainer.appendChild(createProjectRowEditor());
    }

    $("editModalBackdrop").hidden = false;
    if (scrollToProjects) {
      $("projectsFormSection").scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function closeEditModal() {
    $("editModalBackdrop").hidden = true;
    $("photoFileInput").value = "";
  }

  function splitCsv(val) {
    return val
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
  }

  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    applyTheme(saved === "light" ? "light" : "dark");
  }

  // Event Listeners
  $("themeToggleBtn").addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
  });

  $("printBtn").addEventListener("click", () => window.print());
  $("syncGithubBtn").addEventListener("click", () => fetchGitHubProfile(true));

  $("copySummaryBtn").addEventListener("click", async () => {
    const summary = [
      `Name: ${profile.name}`,
      `Enrollment No.: ${profile.enrollment}`,
      `Course: ${profile.branch} (${profile.semester})`,
      `College: ${profile.college} (${profile.batch}) | CGPA: ${profile.cgpa}`,
      `Phone: ${profile.phone} | Email: ${profile.email}`,
      `GitHub: https://github.com/${profile.githubId}`,
      `Bio: ${profile.bioLine1} | ${profile.bioLine2} | ${profile.bioLine3}`,
    ].join("\n");

    try {
      await navigator.clipboard.writeText(summary);
      showToast("Profile summary copied to clipboard!");
    } catch {
      showToast("Copy unavailable in this browser context.");
    }
  });

  $("openEditBtn").addEventListener("click", () => openEditModal(false));
  $("quickAddProjectBtn").addEventListener("click", () => openEditModal(true));

  document.querySelectorAll("[data-edit-trigger]").forEach((btn) => {
    btn.addEventListener("click", () => openEditModal(false));
  });

  $("closeEditBtn").addEventListener("click", closeEditModal);
  $("cancelEditBtn").addEventListener("click", closeEditModal);

  $("editModalBackdrop").addEventListener("click", (e) => {
    if (e.target === $("editModalBackdrop")) closeEditModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !$("editModalBackdrop").hidden) closeEditModal();
  });

  $("addProjectRowBtn").addEventListener("click", () => {
    $("projectRowsContainer").appendChild(createProjectRowEditor());
  });

  $("photoFileInput").addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      showToast("Please pick an image smaller than 2 MB.");
      e.target.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        profile.photoDataUrl = reader.result;
        renderAvatar();
      }
    };
    reader.readAsDataURL(file);
  });

  $("editProfileForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const form = e.target;
    const prevGithub = profile.githubId;

    const projectRows = Array.from(document.querySelectorAll(".project-row-editor")).map((row) => ({
      title: row.querySelector('[data-proj-field="title"]').value.trim(),
      stack: row.querySelector('[data-proj-field="stack"]').value.trim(),
      bullets: row
        .querySelector('[data-proj-field="bullets"]')
        .value.split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      link: row.querySelector('[data-proj-field="link"]').value.trim(),
    }));

    const nextProfile = {
      ...profile,
      name: form.elements.name.value.trim() || DEFAULT_PROFILE.name,
      enrollment: form.elements.enrollment.value.trim() || DEFAULT_PROFILE.enrollment,
      headline: form.elements.headline.value.trim() || DEFAULT_PROFILE.headline,
      githubId: form.elements.githubId.value.trim(),
      bioLine1: form.elements.bioLine1.value.trim(),
      bioLine2: form.elements.bioLine2.value.trim(),
      bioLine3: form.elements.bioLine3.value.trim(),
      about: form.elements.about.value.trim(),
      branch: form.elements.branch.value.trim() || DEFAULT_PROFILE.branch,
      college: form.elements.college.value.trim(),
      batch: form.elements.batch.value.trim(),
      semester: form.elements.semester.value.trim() || DEFAULT_PROFILE.semester,
      cgpa: form.elements.cgpa.value.trim(),
      phone: form.elements.phone.value.trim(),
      email: form.elements.email.value.trim(),
      linkedin: form.elements.linkedin.value.trim(),
      class12School: form.elements.class12School.value.trim(),
      class12Meta: form.elements.class12Meta.value.trim(),
      class10School: form.elements.class10School.value.trim(),
      class10Meta: form.elements.class10Meta.value.trim(),
      skillsProgramming: splitCsv(form.elements.skillsProgramming.value),
      skillsJavaTopics: splitCsv(form.elements.skillsJavaTopics.value),
      skillsWeb: splitCsv(form.elements.skillsWeb.value),
      skillsTools: splitCsv(form.elements.skillsTools.value),
      strengths: splitCsv(form.elements.strengths.value),
      certifications: form.elements.certifications.value
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      projects: projectRows.filter((p) => p.title || p.bullets.length > 0),
    };

    saveProfile(nextProfile);
    renderProfile();
    closeEditModal();
    showToast("Profile updated!");

    if (nextProfile.githubId !== prevGithub) {
      fetchGitHubProfile(false);
    }
  });

  $("resetDefaultBtn").addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEY);
    saveProfile(structuredClone(DEFAULT_PROFILE));
    renderProfile();
    closeEditModal();
    fetchGitHubProfile(false);
    showToast("Reset to original profile details.");
  });

  // Boot
  initTheme();
  renderProfile();
  fetchGitHubProfile(false);
})();

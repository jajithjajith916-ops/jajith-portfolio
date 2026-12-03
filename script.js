// PERSONALIZE THESE VALUES before sharing your portfolio.
// Contact details supplied by Jajith; update these here if they change.
const profile = {
  email: "jajithjajith916@gmail.com",
  github: "https://github.com/jajithjajith916-ops",
  linkedin: "https://www.linkedin.com/in/jajith916"
};

const contactLinks = {
  email: document.querySelector('[data-placeholder="email"]'),
  github: document.querySelector('[data-placeholder="github"]'),
  linkedin: document.querySelector('[data-placeholder="linkedin"]')
};

for (const [key, link] of Object.entries(contactLinks)) {
  const value = profile[key]?.trim();
  if (!link || !value) {
    if (link) {
      link.removeAttribute("href");
      link.setAttribute("aria-disabled", "true");
      link.classList.add("is-placeholder");
    }
    continue;
  }

  link.href = key === "email" ? `mailto:${value}` : value;
  link.removeAttribute("aria-disabled");
  link.classList.remove("is-placeholder");
}

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav-links");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const expanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!expanded));
    menuButton.setAttribute("aria-label", expanded ? "Open navigation" : "Close navigation");
    navigation.classList.toggle("open", !expanded);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
      navigation.classList.remove("open");
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navigation.classList.contains("open")) {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
      navigation.classList.remove("open");
      menuButton.focus();
    }
  });
}

document.getElementById("year").textContent = new Date().getFullYear();

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!prefersReducedMotion && window.matchMedia("(pointer: fine)").matches) {
  const portraitFrame = document.querySelector(".portrait-frame");
  const projectCards = document.querySelectorAll(".project-card");

  if (portraitFrame) {
    portraitFrame.addEventListener("pointermove", (event) => {
      const bounds = portraitFrame.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      portraitFrame.style.setProperty("--portrait-tilt-x", `${(x * 5).toFixed(2)}deg`);
      portraitFrame.style.setProperty("--portrait-tilt-y", `${(-y * 5).toFixed(2)}deg`);
    });
    portraitFrame.addEventListener("pointerleave", () => {
      portraitFrame.style.setProperty("--portrait-tilt-x", "0deg");
      portraitFrame.style.setProperty("--portrait-tilt-y", "0deg");
    });
  }

  projectCards.forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const bounds = card.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width;
      const y = (event.clientY - bounds.top) / bounds.height;
      card.style.setProperty("--tilt-x", `${((x - 0.5) * 4).toFixed(2)}deg`);
      card.style.setProperty("--tilt-y", `${((0.5 - y) * 4).toFixed(2)}deg`);
      card.style.setProperty("--pointer-x", `${x * bounds.width}px`);
      card.style.setProperty("--pointer-y", `${y * bounds.height}px`);
    });
    card.addEventListener("pointerleave", () => {
      card.style.setProperty("--tilt-x", "0deg");
      card.style.setProperty("--tilt-y", "0deg");
    });
  });
}

const focusRotator = document.getElementById("focus-rotator");
if (focusRotator && !prefersReducedMotion) {
  const focusAreas = [
    "Python Full-Stack Development",
    "AI Integration",
    "Forward Deployed Engineering"
  ];
  let focusIndex = 0;
  window.setInterval(() => {
    focusRotator.classList.add("is-changing");
    window.setTimeout(() => {
      focusIndex = (focusIndex + 1) % focusAreas.length;
      focusRotator.textContent = focusAreas[focusIndex];
      focusRotator.classList.remove("is-changing");
    }, 220);
  }, 3600);
}

const readingProgressBar = document.getElementById("reading-progress-bar");
let progressFrame = 0;
const updateReadingProgress = () => {
  if (!readingProgressBar || progressFrame) return;
  progressFrame = window.requestAnimationFrame(() => {
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollFraction = scrollableHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollableHeight)) : 0;
    const progress = scrollFraction * 100;
    readingProgressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
    progressFrame = 0;
  });
};
window.addEventListener("scroll", updateReadingProgress, { passive: true });
window.addEventListener("resize", updateReadingProgress);
updateReadingProgress();

const sectionNavigationLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
if ("IntersectionObserver" in window && sectionNavigationLinks.length) {
  const sectionObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const activeLink = sectionNavigationLinks.find((link) => link.hash === `#${entry.target.id}`);
      if (!activeLink) continue;
      sectionNavigationLinks.forEach((link) => {
        link.classList.toggle("is-active", link === activeLink);
        if (link === activeLink) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    }
  }, { rootMargin: "-20% 0px -65% 0px", threshold: 0 });
  sectionNavigationLinks.forEach((link) => {
    const section = document.querySelector(link.hash);
    if (section) sectionObserver.observe(section);
  });
}

// Add future certificates here, and place each linked PDF in assets/certificates/.
const certificates = [
  {
    title: "Customer Engagement: Problem Solving and Process Controls",
    issuer: "IBM SkillsBuild",
    date: "February 25, 2026",
    file: "assets/certificates/ibm-customer-engagement-problem-solving-process-controls.pdf"
  },
  {
    title: "Artificial Intelligence Fundamentals",
    issuer: "IBM SkillsBuild",
    date: "February 25, 2026",
    file: "assets/certificates/ibm-artificial-intelligence-fundamentals.pdf"
  },
  {
    title: "Customer Engagement: Communication and Personality Dynamics",
    issuer: "IBM SkillsBuild",
    date: "February 25, 2026",
    file: "assets/certificates/ibm-customer-engagement-communication-personality-dynamics.pdf"
  },
  {
    title: "Artificial Intelligence Analyst",
    issuer: "IBM Career Education Program",
    date: "May 8, 2025",
    file: "assets/certificates/ibm-artificial-intelligence-analyst.pdf"
  }
];

const certificateTrack = document.getElementById("certificate-track");
if (certificateTrack) {
  certificates.forEach((certificate, index) => {
    const card = document.createElement("article");
    card.className = "certificate-card";
    card.setAttribute("role", "group");
    card.setAttribute("aria-roledescription", "slide");
    card.setAttribute("aria-label", `${index + 1} of ${certificates.length}`);

    const marker = document.createElement("span");
    marker.className = "certificate-marker";
    marker.textContent = `CERTIFICATE / ${String(index + 1).padStart(2, "0")}`;

    const issuer = document.createElement("p");
    issuer.className = "eyebrow";
    issuer.textContent = certificate.issuer;

    const title = document.createElement("h3");
    title.textContent = certificate.title;

    const date = document.createElement("p");
    date.className = "certificate-date";
    date.textContent = `Issued ${certificate.date}`;

    const link = document.createElement("a");
    link.className = "certificate-link";
    link.href = certificate.file;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.innerHTML = 'View certificate <span aria-hidden="true">↗</span>';

    card.append(marker, issuer, title, date, link);
    certificateTrack.append(card);
  });
}

const certificateCarousel = document.getElementById("certificate-carousel");
const certificateInteractionArea = document.querySelector(".certificates-section");
const certificatePrevious = document.getElementById("cert-previous");
const certificateNext = document.getElementById("cert-next");
const certificateToggle = document.getElementById("cert-toggle");

if (certificateTrack && certificateCarousel && certificateInteractionArea && certificatePrevious && certificateNext && certificateToggle) {
  let manuallyPaused = false;
  let hovered = false;
  let focused = false;
  let autoTimer;

  const moveCertificate = (direction) => {
    const firstCard = certificateTrack.querySelector(".certificate-card");
    if (!firstCard) return;
    const gap = parseFloat(getComputedStyle(certificateTrack).columnGap) || 16;
    const distance = firstCard.getBoundingClientRect().width + gap;
    const end = certificateTrack.scrollWidth - certificateTrack.clientWidth;
    const nextPosition = certificateTrack.scrollLeft + direction * distance;

    let destination = nextPosition;
    if (direction > 0 && certificateTrack.scrollLeft >= end - 4) destination = 0;
    else if (direction > 0 && nextPosition >= end - 4) destination = end;
    else if (direction < 0 && certificateTrack.scrollLeft <= 4) destination = end;
    else if (direction < 0 && nextPosition <= 0) destination = 0;
    certificateTrack.scrollTo({ left: destination, behavior: prefersReducedMotion ? "auto" : "smooth" });
  };

  const updateAutoScroll = () => {
    window.clearInterval(autoTimer);
    const paused = manuallyPaused || hovered || focused || document.hidden || prefersReducedMotion;
    certificateToggle.textContent = prefersReducedMotion ? "Paused" : manuallyPaused ? "Play" : "Pause";
    certificateToggle.setAttribute("aria-pressed", String(manuallyPaused));
    certificateToggle.setAttribute("aria-label", prefersReducedMotion ? "Automatic scrolling is off because reduced motion is enabled" : manuallyPaused ? "Start automatic scrolling" : "Pause automatic scrolling");
    certificateToggle.disabled = prefersReducedMotion;
    if (!paused && certificates.length > 1) {
      autoTimer = window.setInterval(() => moveCertificate(1), 4800);
    }
  };

  certificatePrevious.addEventListener("click", () => moveCertificate(-1));
  certificateNext.addEventListener("click", () => moveCertificate(1));
  certificateToggle.addEventListener("click", () => {
    manuallyPaused = !manuallyPaused;
    updateAutoScroll();
  });
  certificateInteractionArea.addEventListener("mouseenter", () => { hovered = true; updateAutoScroll(); });
  certificateInteractionArea.addEventListener("mouseleave", () => { hovered = false; updateAutoScroll(); });
  certificateInteractionArea.addEventListener("focusin", () => { focused = true; updateAutoScroll(); });
  certificateInteractionArea.addEventListener("focusout", (event) => {
    if (!certificateInteractionArea.contains(event.relatedTarget)) {
      focused = false;
      updateAutoScroll();
    }
  });
  document.addEventListener("visibilitychange", updateAutoScroll);
  updateAutoScroll();
}

if (!prefersReducedMotion && "IntersectionObserver" in window) {
  document.documentElement.classList.add("js-motion");
  const revealTargets = document.querySelectorAll(
    ".section-heading, .about-copy, .about-stats, .skill-card, .skills-note, .experience-card, .project-card, .project-honesty, .education-card, .certificate-card, .contact-inner > *"
  );
  const revealObserver = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.14, rootMargin: "0px 0px -36px 0px" });

  revealTargets.forEach((element) => {
    element.classList.add("reveal");
    revealObserver.observe(element);
  });
}

if (!prefersReducedMotion && "PointerEvent" in window) {
  const liveSparkles = new Set();
  const sparkleColors = ["", "pointer-sparkle--violet", "pointer-sparkle--white"];
  let lastSparkleAt = 0;
  let lastSparkleX = 0;
  let lastSparkleY = 0;

  const createPointerSparkle = (x, y, size = 7) => {
    if (liveSparkles.size >= 22) {
      const oldest = liveSparkles.values().next().value;
      oldest.remove();
      liveSparkles.delete(oldest);
    }

    const sparkle = document.createElement("span");
    const colorClass = sparkleColors[Math.floor(Math.random() * sparkleColors.length)];
    sparkle.className = `pointer-sparkle ${colorClass}`.trim();
    sparkle.setAttribute("aria-hidden", "true");
    sparkle.style.left = `${x}px`;
    sparkle.style.top = `${y}px`;
    sparkle.style.setProperty("--spark-size", `${size}px`);
    sparkle.style.setProperty("--spark-dx", `${Math.round((Math.random() - 0.5) * 26)}px`);
    sparkle.style.setProperty("--spark-dy", `${-10 - Math.round(Math.random() * 22)}px`);
    document.body.append(sparkle);
    liveSparkles.add(sparkle);
    window.setTimeout(() => {
      sparkle.remove();
      liveSparkles.delete(sparkle);
    }, 720);
  };

  document.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse" && event.pointerType !== "pen" && event.pointerType !== "touch") return;
    const now = performance.now();
    const elapsed = event.pointerType === "touch" ? 48 : 34;
    const distance = Math.hypot(event.clientX - lastSparkleX, event.clientY - lastSparkleY);
    if (now - lastSparkleAt < elapsed || distance < (event.pointerType === "touch" ? 5 : 11)) return;

    lastSparkleAt = now;
    lastSparkleX = event.clientX;
    lastSparkleY = event.clientY;
    createPointerSparkle(event.clientX, event.clientY, event.pointerType === "touch" ? 8 : 7);
  }, { passive: true });

  document.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "touch" && event.pointerType !== "mouse" && event.pointerType !== "pen") return;
    for (let index = 0; index < 3; index += 1) {
      const angle = (Math.PI * 2 * index) / 3 + Math.random() * 0.5;
      const radius = 7 + Math.random() * 12;
      createPointerSparkle(
        event.clientX + Math.cos(angle) * radius,
        event.clientY + Math.sin(angle) * radius,
        6 + Math.random() * 3
      );
    }
  }, { passive: true });
}

// The profile card lives inside the existing experience section. Its SVG
// strings follow the card's two hooks while it swings, moves, or is dragged.
const hangerStage = document.querySelector("#profile-hanger-stage");
const hangerCard = document.querySelector("#profile-card-mover");
const hangerNail = document.querySelector(".wall-nail");
const leftRope = document.querySelector("#rope-left");
const rightRope = document.querySelector("#rope-right");
const hangerStatus = document.querySelector("#hanger-status");

if (hangerStage && hangerCard && hangerNail && leftRope && rightRope) {
  let cardX = 0;
  let cardY = 0;
  let dragging = null;
  let rafId = 0;
  let stageIsVisible = false;

  const setCardPosition = () => {
    hangerCard.style.setProperty("--card-x", `${cardX}px`);
    hangerCard.style.setProperty("--card-y", `${cardY}px`);
    syncHangerRopes();
  };

  const syncHangerRopes = () => {
    const stageRect = hangerStage.getBoundingClientRect();
    const nailRect = hangerNail.getBoundingClientRect();
    const leftHook = hangerCard.querySelector(".card-hook-left").getBoundingClientRect();
    const rightHook = hangerCard.querySelector(".card-hook-right").getBoundingClientRect();
    const nailX = nailRect.left + nailRect.width / 2 - stageRect.left;
    const nailY = nailRect.top + nailRect.height / 2 - stageRect.top;

    leftRope.setAttribute("x1", nailX);
    leftRope.setAttribute("y1", nailY);
    leftRope.setAttribute("x2", leftHook.left + leftHook.width / 2 - stageRect.left);
    leftRope.setAttribute("y2", leftHook.top + leftHook.height / 2 - stageRect.top);
    rightRope.setAttribute("x1", nailX);
    rightRope.setAttribute("y1", nailY);
    rightRope.setAttribute("x2", rightHook.left + rightHook.width / 2 - stageRect.left);
    rightRope.setAttribute("y2", rightHook.top + rightHook.height / 2 - stageRect.top);
  };

  const animateRopes = () => {
    if (!stageIsVisible) return;
    syncHangerRopes();
    rafId = window.requestAnimationFrame(animateRopes);
  };

  const startRopeAnimation = () => {
    if (rafId) window.cancelAnimationFrame(rafId);
    rafId = window.requestAnimationFrame(animateRopes);
  };

  if ("IntersectionObserver" in window) {
    const hangerObserver = new IntersectionObserver(([entry]) => {
      stageIsVisible = entry.isIntersecting;
      if (stageIsVisible) startRopeAnimation();
      else if (rafId) window.cancelAnimationFrame(rafId);
    }, { threshold: 0.05 });
    hangerObserver.observe(hangerStage);
  } else {
    stageIsVisible = true;
    startRopeAnimation();
  }

  window.addEventListener("resize", syncHangerRopes, { passive: true });

  hangerCard.addEventListener("pointerdown", (event) => {
    if (event.button !== undefined && event.button !== 0) return;
    dragging = { pointerId: event.pointerId, startX: event.clientX, startY: event.clientY, cardX, cardY };
    hangerCard.classList.add("is-dragging");
    hangerCard.setPointerCapture(event.pointerId);
    event.preventDefault();
  });

  hangerCard.addEventListener("pointermove", (event) => {
    if (!dragging || dragging.pointerId !== event.pointerId) return;
    const stageRect = hangerStage.getBoundingClientRect();
    const maxX = Math.max(18, (stageRect.width - hangerCard.offsetWidth) / 2 - 5);
    const maxY = Math.max(12, stageRect.height - hangerCard.offsetTop - hangerCard.offsetHeight - 5);
    cardX = Math.max(-maxX, Math.min(maxX, dragging.cardX + event.clientX - dragging.startX));
    cardY = Math.max(-35, Math.min(maxY, dragging.cardY + event.clientY - dragging.startY));
    hangerCard.style.setProperty("--card-tilt", `${Math.max(-8, Math.min(8, (event.clientX - dragging.startX) * 0.11))}deg`);
    setCardPosition();
  });

  const stopCardDrag = (event) => {
    if (!dragging || dragging.pointerId !== event.pointerId) return;
    dragging = null;
    hangerCard.classList.remove("is-dragging");
    hangerCard.style.setProperty("--card-tilt", "0deg");
    if (hangerStatus) hangerStatus.textContent = "Profile card moved.";
  };

  hangerCard.addEventListener("pointerup", stopCardDrag);
  hangerCard.addEventListener("pointercancel", stopCardDrag);
  hangerCard.addEventListener("lostpointercapture", stopCardDrag);

  hangerCard.addEventListener("keydown", (event) => {
    const step = event.shiftKey ? 24 : 12;
    let moved = true;
    if (event.key === "ArrowLeft") cardX -= step;
    else if (event.key === "ArrowRight") cardX += step;
    else if (event.key === "ArrowUp") cardY -= step;
    else if (event.key === "ArrowDown") cardY += step;
    else if (event.key === "Home") { cardX = 0; cardY = 0; }
    else moved = false;
    if (!moved) return;
    event.preventDefault();
    const stageRect = hangerStage.getBoundingClientRect();
    const maxX = Math.max(18, (stageRect.width - hangerCard.offsetWidth) / 2 - 5);
    const maxY = Math.max(12, stageRect.height - hangerCard.offsetTop - hangerCard.offsetHeight - 5);
    cardX = Math.max(-maxX, Math.min(maxX, cardX));
    cardY = Math.max(-35, Math.min(maxY, cardY));
    setCardPosition();
    if (hangerStatus) hangerStatus.textContent = event.key === "Home" ? "Profile card reset." : "Profile card moved.";
  });

  setCardPosition();
}


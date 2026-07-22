/* ==========================================================
   PAGE LOADER FIX
========================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const loader = document.getElementById("loader");

  if (loader) {
    setTimeout(() => {
      loader.classList.add("hide");

      setTimeout(() => {
        loader.remove();
      }, 800);
    }, 1200);
  }
});

/* ==========================================================
   FOOTER YEAR
========================================================== */

const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}

/* ==========================================================
   THEME TOGGLE
========================================================== */

const themeToggle = document.getElementById("themeToggle");

const body = document.body;

// LOAD SAVED THEME

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") {
  body.classList.add("light");
}

// UPDATE ICON

function updateThemeIcon() {
  if (!themeToggle) return;

  const icon = themeToggle.querySelector("i");

  if (!icon) return;

  if (body.classList.contains("light")) {
    icon.className = "fa-solid fa-sun";
  } else {
    icon.className = "fa-solid fa-moon";
  }
}

updateThemeIcon();

// CHANGE THEME

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    body.classList.toggle("light");

    if (body.classList.contains("light")) {
      localStorage.setItem("theme", "light");
    } else {
      localStorage.setItem("theme", "dark");
    }

    updateThemeIcon();
  });
}

/* ==========================================================
   MOBILE MENU
========================================================== */

const menuBtn = document.querySelector(".menu-btn");

const mobileMenu = document.querySelector(".mobile-menu");

if (menuBtn && mobileMenu) {
  menuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("active");

    const icon = menuBtn.querySelector("i");

    if (icon) {
      if (mobileMenu.classList.contains("active")) {
        icon.className = "fa-solid fa-xmark";
      } else {
        icon.className = "fa-solid fa-bars";
      }
    }
  });
}

// CLOSE MOBILE MENU

document.querySelectorAll(".mobile-menu a").forEach((link) => {
  link.addEventListener("click", () => {
    if (mobileMenu) {
      mobileMenu.classList.remove("active");
    }

    const icon = menuBtn?.querySelector("i");

    if (icon) {
      icon.className = "fa-solid fa-bars";
    }
  });
});

/* ==========================================================
   TYPING EFFECT
========================================================== */

const typingText = document.getElementById("typing");

if (typingText) {
  const words = [
    "Laravel Developer",

    "PHP Programmer",

    "Full Stack Developer",

    "System Builder",
  ];

  let wordIndex = 0;

  let charIndex = 0;

  let deleting = false;

  function typeEffect() {
    const current = words[wordIndex];

    if (!deleting) {
      typingText.textContent = current.substring(0, charIndex);

      charIndex++;

      if (charIndex > current.length) {
        deleting = true;

        setTimeout(typeEffect, 1200);

        return;
      }
    } else {
      typingText.textContent = current.substring(0, charIndex);

      charIndex--;

      if (charIndex < 0) {
        deleting = false;

        charIndex = 0;

        wordIndex = (wordIndex + 1) % words.length;
      }
    }

    setTimeout(
      typeEffect,

      deleting ? 60 : 120,
    );
  }

  typeEffect();
}

/* ==========================================================
   SCROLL REVEAL
========================================================== */

const revealElements = document.querySelectorAll(".reveal");

function revealOnScroll() {
  const trigger = window.innerHeight * 0.85;

  revealElements.forEach((el) => {
    const top = el.getBoundingClientRect().top;

    if (top < trigger) {
      el.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();

/* ==========================================================
   END JS PART 1
========================================================== */

/* ==========================================================
   END JS PART 1
========================================================== */
/* ==========================================================
   DIMENSION 2026 PORTFOLIO
   SCRIPT.JS
   PART 2

   FILTER
   COUNTER
   LIGHTBOX
   VIDEO MODAL
   SCROLL PROGRESS
   BACK TO TOP
========================================================== */

/* ==========================================================
   PROJECT FILTER
========================================================== */

const filterButtons = document.querySelectorAll(".filter-btn");

const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    const filter = button.getAttribute("data-filter");

    projectCards.forEach((card) => {
      const category = card.getAttribute("data-category");

      if (filter === "all" || category === filter) {
        card.style.display = "block";

        setTimeout(() => {
          card.style.opacity = "1";

          card.style.transform = "translateY(0)";
        }, 50);
      } else {
        card.style.opacity = "0";

        card.style.transform = "translateY(30px)";

        setTimeout(() => {
          card.style.display = "none";
        }, 300);
      }
    });
  });
});

/* ==========================================================
   STATISTICS COUNTER
========================================================== */

const counters = document.querySelectorAll("[data-count]");

let counterStarted = false;

function startCounter() {
  if (counterStarted) return;

  const statsSection = document.querySelector(".stats");

  if (!statsSection) return;

  const position = statsSection.getBoundingClientRect().top;

  if (position < window.innerHeight - 100) {
    counterStarted = true;

    counters.forEach((counter) => {
      let target = Number(counter.getAttribute("data-count"));

      let count = 0;

      let speed = target / 80;

      function update() {
        if (count < target) {
          count += speed;

          counter.textContent = Math.ceil(count);

          requestAnimationFrame(update);
        } else {
          counter.textContent = target;
        }
      }

      update();
    });
  }
}

window.addEventListener(
  "scroll",

  startCounter,
);

/* ==========================================================
   IMAGE LIGHTBOX
========================================================== */

const galleryImages = document.querySelectorAll(".gallery-item img");

const imageModal = document.getElementById("imageModal");

const modalImage = document.getElementById("modalImage");

const closeModal = document.getElementById("closeModal");

galleryImages.forEach((image) => {
  image.addEventListener(
    "click",

    () => {
      if (imageModal) {
        imageModal.classList.add("active");

        modalImage.src = image.src;
      }
    },
  );
});

if (closeModal) {
  closeModal.addEventListener(
    "click",

    () => {
      imageModal.classList.remove("active");
    },
  );
}

if (imageModal) {
  imageModal.addEventListener(
    "click",

    (e) => {
      if (e.target === imageModal) {
        imageModal.classList.remove("active");
      }
    },
  );
}

/* ==========================================================
   VIDEO MODAL
========================================================== */

const videoButtons = document.querySelectorAll("[data-video]");

const videoModal = document.getElementById("videoModal");

const modalVideo = document.getElementById("modalVideo");

const closeVideo = document.getElementById("closeVideo");

videoButtons.forEach((button) => {
  button.addEventListener(
    "click",

    () => {
      const videoPath = button.getAttribute("data-video");

      if (videoModal) {
        videoModal.classList.add("active");

        modalVideo.src = videoPath;

        modalVideo.play();
      }
    },
  );
});

if (closeVideo) {
  closeVideo.addEventListener(
    "click",

    () => {
      videoModal.classList.remove("active");

      modalVideo.pause();

      modalVideo.src = "";
    },
  );
}

/* ==========================================================
   SCROLL PROGRESS BAR
========================================================== */

const progressBar = document.createElement("div");

progressBar.className = "scroll-progress";

document.body.appendChild(progressBar);

window.addEventListener(
  "scroll",

  () => {
    let scrollTop = document.documentElement.scrollTop;

    let height =
      document.documentElement.scrollHeight -
      document.documentElement.clientHeight;

    let progress = (scrollTop / height) * 100;

    progressBar.style.width = progress + "%";
  },
);

/* ==========================================================
   BACK TO TOP BUTTON
========================================================== */

const backTop = document.createElement("button");

backTop.className = "back-top";

backTop.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';

document.body.appendChild(backTop);

window.addEventListener(
  "scroll",

  () => {
    if (window.scrollY > 500) {
      backTop.classList.add("show");
    } else {
      backTop.classList.remove("show");
    }
  },
);

backTop.addEventListener(
  "click",

  () => {
    window.scrollTo({
      top: 0,

      behavior: "smooth",
    });
  },
);

/* ==========================================================
   END JS PART 2
========================================================== */
/* ==========================================================
   DIMENSION 2026 PORTFOLIO
   SCRIPT.JS
   PART 3

   PREMIUM EFFECTS
   CURSOR
   PARTICLES
   CARD TILT
   GSAP READY
========================================================== */

/* ==========================================================
   MOUSE GLOW EFFECT
========================================================== */

const mouseGlow = document.createElement("div");

mouseGlow.className = "mouse-glow";

document.body.appendChild(mouseGlow);

document.addEventListener(
  "mousemove",

  (e) => {
    mouseGlow.style.left = e.clientX + "px";

    mouseGlow.style.top = e.clientY + "px";
  },
);

/* ==========================================================
   CURSOR TRAIL
========================================================== */

let trailDelay = 0;

document.addEventListener(
  "mousemove",

  (e) => {
    setTimeout(() => {
      const dot = document.createElement("span");

      dot.className = "cursor-dot";

      dot.style.left = e.clientX + "px";

      dot.style.top = e.clientY + "px";

      document.body.appendChild(dot);

      setTimeout(() => {
        dot.remove();
      }, 600);
    }, trailDelay);
  },
);

/* ==========================================================
   FLOATING PARTICLES
========================================================== */

const particleContainer = document.querySelector(".particles");

if (particleContainer) {
  for (let i = 0; i < 80; i++) {
    const particle = document.createElement("span");

    particle.className = "particle";

    particle.style.left = Math.random() * 100 + "%";

    particle.style.top = Math.random() * 100 + "%";

    particle.style.animationDuration = 5 + Math.random() * 10 + "s";

    particle.style.animationDelay = Math.random() * 5 + "s";

    particleContainer.appendChild(particle);
  }
}

/* ==========================================================
   APPLE STYLE CARD TILT
========================================================== */

const tiltCards = document.querySelectorAll(
  ".project-card, .skill-card, .certificate-card, .video-card",
);

tiltCards.forEach((card) => {
  card.addEventListener(
    "mousemove",

    (e) => {
      const rect = card.getBoundingClientRect();

      const x = e.clientX - rect.left;

      const y = e.clientY - rect.top;

      const rotateX = ((y - rect.height / 2) / rect.height) * -10;

      const rotateY = ((x - rect.width / 2) / rect.width) * 10;

      card.style.transform = `

perspective(1000px)

rotateX(${rotateX}deg)

rotateY(${rotateY}deg)

translateY(-10px)

`;
    },
  );

  card.addEventListener(
    "mouseleave",

    () => {
      card.style.transform = "";
    },
  );
});

/* ==========================================================
   GSAP READY CHECK
========================================================== */

if (typeof gsap !== "undefined") {
  gsap.from(
    ".hero-left",

    {
      opacity: 0,

      y: 60,

      duration: 1,
    },
  );

  gsap.from(
    ".hero-right",

    {
      opacity: 0,

      scale: 0.8,

      duration: 1.2,
    },
  );
}

/* ==========================================================
   CONTACT FORM UI
========================================================== */

const contactForm = document.querySelector(".contact-form form");

if (contactForm) {
  contactForm.addEventListener(
    "submit",

    (e) => {
      e.preventDefault();

      const button = contactForm.querySelector("button");

      button.innerHTML = "Message Ready ✓";

      setTimeout(() => {
        button.innerHTML = "Send Message";

        contactForm.reset();
      }, 2000);
    },
  );
}

/* ==========================================================
   PREVENT IMAGE DRAG
========================================================== */

document

  .querySelectorAll("img")

  .forEach((img) => {
    img.addEventListener(
      "dragstart",

      (e) => {
        e.preventDefault();
      },
    );
  });

/* ==========================================================
   FINAL CONSOLE
========================================================== */

console.log("🚀 DIMENSION 2026 Portfolio Loaded Successfully");

/* ==========================================================
   END JS PART 3
========================================================== */

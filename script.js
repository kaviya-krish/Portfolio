const roles = ["Fullstack Developer", "UI/UX Designer", "Data Analyst"];
let index = 0;
let char = 0;
const typing = document.querySelector(".typing");

function typeEffect() {
  if (char < roles[index].length) {
    typing.textContent += roles[index].charAt(char);
    char++;
    setTimeout(typeEffect, 100);
  } else {
    setTimeout(eraseEffect, 1200);
  }
}

function eraseEffect() {
  if (char > 0) {
    typing.textContent = roles[index].substring(0, char - 1);
    char--;
    setTimeout(eraseEffect, 50);
  } else {
    index = (index + 1) % roles.length;
    setTimeout(typeEffect, 500);
  }
}
typeEffect();

const toggleBtn = document.getElementById("modeToggle");
const icon = toggleBtn.querySelector("i");

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");
  if (document.body.classList.contains("light")) {
    icon.classList.remove("fa-moon");
    icon.classList.add("fa-sun");
  } else {
    icon.classList.remove("fa-sun");
    icon.classList.add("fa-moon");
  }
});

const skillTabs = document.querySelectorAll(".skill-tab");
const skillContents = document.querySelectorAll(".skill-content");

skillTabs.forEach(tab => {
  tab.addEventListener("click", () => {
    const target = tab.getAttribute("data-tab");

    skillTabs.forEach(t => t.classList.remove("active"));
    skillContents.forEach(c => c.classList.remove("active"));

    tab.classList.add("active");
    document.getElementById("tab-" + target).classList.add("active");

    if (target === "soft") {
      document.querySelectorAll(".soft-fill").forEach(bar => {
        const w = bar.style.getPropertyValue("--w") || "90%";
        bar.style.setProperty("--w", "0%");
        setTimeout(() => { bar.style.setProperty("--w", w); }, 50);
      });
    }
  });
});

const expTabs = document.querySelectorAll(".exp-tab");
const expContents = document.querySelectorAll(".exp-content");

expTabs.forEach(tab => {
  tab.addEventListener("click", () => {
    const target = tab.getAttribute("data-exptab");
    expTabs.forEach(t => t.classList.remove("active"));
    expContents.forEach(c => c.classList.remove("active"));
    tab.classList.add("active");
    document.getElementById("exptab-" + target).classList.add("active");
  });
});

const lightboxOverlay = document.getElementById("lightboxOverlay");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxClose = document.getElementById("lightboxClose");

document.querySelectorAll(".clickable-cert").forEach(img => {
  img.addEventListener("click", (e) => {
    e.stopPropagation(); // prevents triggering proj-card flip logic if nested
    lightboxImg.src = img.src;
    lightboxOverlay.classList.add("active");
  });
});

lightboxOverlay.addEventListener("click", () => {
  lightboxOverlay.classList.remove("active");
});

lightboxClose.addEventListener("click", (e) => {
  e.stopPropagation();
  lightboxOverlay.classList.remove("active");
});

let counted = false;

function animateCounters() {
  document.querySelectorAll(".proj-dash-num").forEach(el => {
    const target = parseInt(el.getAttribute("data-count"));
    let count = 0;
    const duration = 1200;
    const stepTime = 30;
    const steps = duration / stepTime;
    const increment = target / steps;

    const timer = setInterval(() => {
      count += increment;
      if (count >= target) {
        el.textContent = target;
        clearInterval(timer);
      } else {
        el.textContent = Math.ceil(count);
      }
    }, stepTime);
  });
}

const projSection = document.getElementById("projects");

window.addEventListener("scroll", () => {
  if (!counted && projSection) {
    const rect = projSection.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      animateCounters();
      counted = true;
    }
  }
});

window.addEventListener("load", () => {
  if (projSection) {
    const rect = projSection.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      animateCounters();
      counted = true;
    }
  }
});

const header = document.querySelector("[data-header]");
const nav = document.querySelector("[data-nav]");
const navToggle = document.querySelector("[data-nav-toggle]");

function updateHeader() {
  header.classList.toggle("is-scrolled", window.scrollY > 16);
}

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

navToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("is-open");
  header.classList.toggle("is-open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    header.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

document.querySelectorAll(".faq-answer").forEach((answer) => {
  const content = document.createElement("div");
  content.textContent = answer.textContent;
  answer.textContent = "";
  answer.append(content);
});

document.querySelectorAll(".faq-item").forEach((button) => {
  button.addEventListener("click", () => {
    const answer = button.nextElementSibling;
    const isOpen = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!isOpen));
    answer.classList.toggle("is-open", !isOpen);
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const galleryImages = Array.from(document.querySelectorAll(".lesson-gallery img"));
const nextButton = document.querySelector("[data-gallery-next]");
let activeGalleryIndex = 0;

function setActiveGallery(index) {
  galleryImages.forEach((image, imageIndex) => {
    image.classList.toggle("is-active", imageIndex === index);
  });
}

if (galleryImages.length) {
  setActiveGallery(activeGalleryIndex);
  window.setInterval(() => {
    activeGalleryIndex = (activeGalleryIndex + 1) % galleryImages.length;
    setActiveGallery(activeGalleryIndex);
  }, 2600);
}

nextButton?.addEventListener("click", () => {
  activeGalleryIndex = (activeGalleryIndex + 1) % galleryImages.length;
  setActiveGallery(activeGalleryIndex);
});

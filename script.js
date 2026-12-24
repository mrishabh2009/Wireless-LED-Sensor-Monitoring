
// ESP32 Project Website
// Smooth navigation and reveal animations

document.addEventListener("DOMContentLoaded", () => {
  // Add a subtle reveal effect as sections enter the viewport.
  const revealItems = document.querySelectorAll(
    ".section-heading, .overview-copy, .info-panel, .feature-card, .hardware-image, .connection-panel, .dashboard-image, .video-frame, .workflow > div"
  );

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealItems.forEach(item => {
      item.classList.add("reveal");
      observer.observe(item);
    });
  }

  // Highlight the navigation link for the current section.
  const navLinks = document.querySelectorAll('.navbar nav a');
  const sections = document.querySelectorAll('main section[id]');

  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => {
            const active = link.getAttribute("href") === `#${entry.target.id}`;
            link.classList.toggle("active", active);
          });
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px" });

    sections.forEach(section => sectionObserver.observe(section));
  }

  // Keep the demo video from downloading until the visitor plays it.
  const video = document.querySelector(".video-frame video");
  if (video) {
    video.addEventListener("error", () => {
      console.warn("The demonstration video could not be loaded.");
    });
  }
});

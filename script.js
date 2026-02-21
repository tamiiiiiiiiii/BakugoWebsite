const allSections = document.querySelectorAll("main section");

allSections.forEach((sectionBlock) => {
  sectionBlock.classList.add("anim");
});

const revealOnScroll = new IntersectionObserver(
  (entries) => {
    entries.forEach((oneEntry) => {
      if (!oneEntry.isIntersecting) return;

      oneEntry.target.classList.add("show");
      revealOnScroll.unobserve(oneEntry.target);
    });
  },
  { threshold: 0.2 }
);

allSections.forEach((sectionBlock) => {
  revealOnScroll.observe(sectionBlock);
});

const heroSection = document.querySelector(".section1");

heroSection?.addEventListener("mousemove", (event) => {
  const sectionBox = heroSection.getBoundingClientRect();
  const x = event.clientX - sectionBox.left;
  const y = event.clientY - sectionBox.top;

  heroSection.style.setProperty("--mx", `${x}px`);
  heroSection.style.setProperty("--my", `${y}px`);
});

const updateScrollProgress = () => {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const currentScroll = window.scrollY;
  const progress = maxScroll > 0 ? (currentScroll / maxScroll) * 100 : 0;

  document.body.style.setProperty("--scroll-progress", progress.toFixed(2));
};

window.addEventListener("scroll", updateScrollProgress);
window.addEventListener("resize", updateScrollProgress);
updateScrollProgress();

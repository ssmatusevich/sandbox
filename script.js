(() => {
  // Подсветка активного пункта навигации
  const links = [...document.querySelectorAll(".desktop-nav a")];
  const sections = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => {
          link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      });
    },
    { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
  );
  sections.forEach((section) => navObserver.observe(section));

  // Reveal-анимация: только при отсутствии prefers-reduced-motion
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealEls = [...document.querySelectorAll(".reveal")];
  if (reduceMotion) {
    revealEls.forEach((el) => el.classList.add("is-in"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          obs.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  // Прототип: сценарий M5 на синтетических данных
  const proto = document.querySelector("[data-proto]");
  if (!proto) return;
  const screens = {
    tasks: proto.querySelector('[data-screen="tasks"]'),
    result: proto.querySelector('[data-screen="result"]'),
  };
  const show = (name) => {
    Object.entries(screens).forEach(([key, el]) => {
      el.classList.toggle("active", key === name);
    });
  };
  proto.querySelector("[data-open-result]")?.addEventListener("click", () => show("result"));
  proto.querySelector("[data-back]")?.addEventListener("click", () => show("tasks"));
})();

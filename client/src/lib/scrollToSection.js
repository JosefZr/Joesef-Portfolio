// Click handler for in-page links such as <a href="#work">.
export function scrollToSection(event) {
  const id = event.currentTarget.getAttribute("href").slice(1);
  const section = document.getElementById(id);
  if (!section) return;

  event.preventDefault();
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  section.scrollIntoView({ behavior: reduceMotion ? "instant" : "smooth" });
}

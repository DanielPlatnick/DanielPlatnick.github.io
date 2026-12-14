// Three small behaviours: the email link, the news fold, and teaser clips that play only while visible.

// Email: the address is split in the markup so it is not harvested as one string.
for (const a of document.querySelectorAll("[data-email]")) {
  const [user, domain] = a.dataset.email.split("|");
  a.href = `mailto:${user}@${domain}`;
}

// The printed CV shows the contact details as text.
for (const p of document.querySelectorAll("[data-contact]")) {
  const [user, domain, host] = p.dataset.contact.split("|");
  p.textContent = `${user}@${domain} · ${host}`;
}

// News: show the first few items, fold the rest behind a button. Without script, everything shows.
for (const list of document.querySelectorAll("[data-news]")) {
  const shown = Number(list.dataset.news);
  const extra = [...list.children].slice(shown);
  if (!extra.length) continue;
  for (const item of extra) item.classList.add("extra");
  list.classList.add("folded");
  const button = document.createElement("button");
  button.type = "button";
  button.className = "fold";
  const label = () => (list.classList.contains("folded") ? `Show ${extra.length} earlier` : "Show less");
  button.textContent = label();
  button.setAttribute("aria-expanded", "false");
  button.addEventListener("click", () => {
    const folded = list.classList.toggle("folded");
    button.textContent = label();
    button.setAttribute("aria-expanded", String(!folded));
  });
  list.after(button);
}

// Teaser clips: play while on screen, pause otherwise; a click toggles. With reduced motion, show controls instead.
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
for (const video of document.querySelectorAll(".teaser-video video")) {
  if (calm) {
    video.controls = true;
    continue;
  }
  let paused = false;
  new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting && !paused) video.play().catch(() => {});
      else video.pause();
    },
    { threshold: 0.35 },
  ).observe(video);
  video.addEventListener("click", () => {
    paused = !video.paused;
    if (paused) video.pause();
    else video.play().catch(() => {});
  });
}

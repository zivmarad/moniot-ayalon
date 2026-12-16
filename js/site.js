const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector("#site-nav");
const inquiry = document.querySelector("#inquiry");

toggle?.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", open ? "true" : "false");
});

nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    toggle?.setAttribute("aria-expanded", "false");
  });
});

function setInquiryOpen(open) {
  document.body.classList.toggle("modal-open", open);
}

document.querySelectorAll("[data-open-inquiry]").forEach((button) => {
  button.addEventListener("click", () => {
    nav?.classList.remove("is-open");
    toggle?.setAttribute("aria-expanded", "false");
    inquiry?.showModal();
    setInquiryOpen(true);
    inquiry?.querySelector("input")?.focus();
  });
});

document.querySelectorAll("[data-close-inquiry]").forEach((button) => {
  button.addEventListener("click", () => inquiry?.close());
});

inquiry?.addEventListener("click", (event) => {
  if (event.target === inquiry) inquiry.close();
});

inquiry?.addEventListener("close", () => setInquiryOpen(false));

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav?.classList.contains("is-open")) {
    nav.classList.remove("is-open");
    toggle?.setAttribute("aria-expanded", "false");
  }
});

document.addEventListener("click", (event) => {
  if (!nav?.classList.contains("is-open")) return;
  if (nav.contains(event.target) || toggle?.contains(event.target)) return;
  nav.classList.remove("is-open");
  toggle?.setAttribute("aria-expanded", "false");
});

document.querySelectorAll("form.quote").forEach((form) => {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const lines = [];
    for (const [key, value] of data.entries()) {
      const text = String(value).trim();
      if (text) lines.push(`${key}: ${text}`);
    }
    const email = form.dataset.email || "";
    const subject = "בקשת הצעת מחיר להסעה — מוניות קניון איילון";
    const body = lines.join("\n");
    const note = form.querySelector(".form-note");
    let copied = false;
    try {
      await navigator.clipboard.writeText(`אל: ${email}\nנושא: ${subject}\n\n${body}`);
      copied = true;
    } catch {
      copied = false;
    }
    if (note) {
      note.textContent = copied
        ? "הפרטים הועתקו, ונפתח מייל עם אותו תוכן. אם החלון לא נפתח, מדביקים את הפרטים או מתקשרים למוקד."
        : "אם חלון המייל לא נפתח, מתקשרים למוקד 03-5709595.";
    }
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
});

const dock = document.querySelector(".dock");
const dockAnchors = [...document.querySelectorAll(".hero .actions, .cta .actions, .rail-card")];
if (dock && dockAnchors.length && "IntersectionObserver" in window) {
  const seen = new Set();
  const syncDock = () => {
    const show = seen.size === 0;
    document.body.classList.toggle("dock-on", show);
    dock.toggleAttribute("aria-hidden", !show);
  };
  const dockObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) seen.add(entry.target);
        else seen.delete(entry.target);
      }
      syncDock();
    },
    { threshold: 0.35 },
  );
  dockAnchors.forEach((item) => dockObserver.observe(item));
}

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
document.documentElement.classList.add("js");
const reveals = document.querySelectorAll(".reveal");
if (reduceMotion || !("IntersectionObserver" in window)) {
  reveals.forEach((item) => item.classList.add("is-in"));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) entry.target.classList.add("is-in");
      }
    },
    { threshold: 0.18 },
  );
  reveals.forEach((item) => observer.observe(item));
}

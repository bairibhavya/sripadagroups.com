export default function initialize() {
const icons = {
  chevron: "M9 5l7 7-7 7",
  arrow: "M4 12h15m-6-6 6 6-6 6",
  calendar: "M4 6h16v15H4zM4 10h16M8 3v5m8-5v5",
  pin: "M20 10c0 6-8 11-8 11s-8-5-8-11a8 8 0 1 1 16 0z M12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  road: "M5 7h12a2.5 2.5 0 1 0 0-5m2 15H7a2.5 2.5 0 1 0 0 5m10-10H7a2.5 2.5 0 0 1 0-5m10 5a2.5 2.5 0 0 1 0 5",
  shield: "M12 22s7-3 7-9V5l-7-3-7 3v8c0 6 7 9 7 9zM9 12l2 2 4-4",
  compass: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm4 6-2.5 5.5L8 16l2.5-5.5L16 8z",
  bank: "M3 8h18L12 3 3 8zm2 3v6m5-6v6m4-6v6m5-6v6M3 20h18",
  plane: "M3 11l7 1 7-7c1-1 3-1 4 0s1 3 0 4l-7 7 1 6-3-1-2-4-4-2-1-3z",
  water: "M3 6c2 0 2 2 4.5 2S10 6 12 6s2 2 4.5 2S19 6 21 6M3 12c2 0 2 2 4.5 2s2.5-2 4.5-2 2 2 4.5 2 2.5-2 4.5-2M3 18c2 0 2 2 4.5 2s2.5-2 4.5-2 2 2 4.5 2 2.5-2 4.5-2",
  train: "M6 4c0-2 12-2 12 0v12c0 3-12 3-12 0zM6 10h12M9 15h.01M15 15h.01M8 20l-2 2m10-2 2 2",
  box: "M4 7l8-4 8 4v10l-8 4-8-4zM4 7l8 4 8-4m-8 4v10",
  power: "M13 2 4 14h7l-1 8 10-12h-7l1-8z",
  drop: "M12 2C9 7 5 11 5 15a7 7 0 0 0 14 0c0-4-4-8-7-13z",
  tree: "M12 22v-6m0-13L6 10h3l-5 6h16l-5-6h3z",
  wall: "M3 5h18v14H3zM3 12h18M9 5v7m6 0v7",
  walk: "M13 4a2 2 0 1 0-4 0 2 2 0 0 0 4 0zm-6 8 3-3 3 1 3 4 4 1m-8-5-1 6 4 2 1 4m-5-6-3 4-3 2",
  plan: "M3 3h18v18H3zM3 11h8v10m0-10h10m-6-8v8",
  download: "M12 3v12m-4-4 4 4 4-4m-12 4v6h16v-6",
  office: "M4 21V9h5V3h10v18H4zm8-14h3m-3 4h3m-3 4h3m-8-2v2",
  send: "M22 2 9 15m13-13-8 20-5-7-7-5z",
  chat: "M20 11a8 8 0 0 1-8 8H4l1.4-3.4A8 8 0 1 1 20 11z",
  external: "M13 4h7v7m0-7-9 9m7 0v7H4V6h7",
};
const svgns = "http://www.w3.org/2000/svg";
for (const element of document.querySelectorAll("[data-icon]")) {
  const svg = document.createElementNS(svgns, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("stroke-width", "1.7");
  const path = document.createElementNS(svgns, "path");
  path.setAttribute("d", icons[element.dataset.icon]);
  svg.append(path);
  element.append(svg);
}

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const nav = document.querySelector("#nav");
const hero = document.querySelector(".hero");
const mainLinks = document.querySelector("#main-links");
const menuToggle = document.querySelector(".menu-toggle");

function setMenu(open) {
  mainLinks.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
}
menuToggle.addEventListener("click", () => setMenu(menuToggle.getAttribute("aria-expanded") !== "true"));
mainLinks.addEventListener("click", event => {
  if (event.target.closest("a")) setMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && mainLinks.classList.contains("open")) {
    setMenu(false);
    menuToggle.focus();
  }
});

let scrollFrame = 0;
function updateScroll() {
  scrollFrame = 0;
  nav.classList.toggle("scrolled", scrollY > 45);
  if (hero && !reducedMotion.matches) {
    const position = Math.min(Math.max(scrollY, 0), hero.offsetHeight);
    hero.style.setProperty("--hero-shift", `${position * .22}px`);
    hero.style.setProperty("--copy-shift", `${position * .07}px`);
    hero.style.setProperty("--copy-opacity", Math.max(0, 1 - position / (hero.offsetHeight * .8)));
  }
}
addEventListener("scroll", () => {
  if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScroll);
}, { passive: true });
addEventListener("pageshow", updateScroll);
updateScroll();

if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("js-ready");
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: .14, rootMargin: "0px 0px -20px 0px" });
  document.querySelectorAll("[data-reveal]").forEach(element => observer.observe(element));
}

const lightbox = document.querySelector(".lightbox");
const enlargedImage = lightbox.querySelector("img");
const lightboxCaption = lightbox.querySelector("figcaption");
for (const trigger of document.querySelectorAll("[data-expand]")) {
  trigger.addEventListener("click", () => {
    enlargedImage.src = trigger.dataset.expand;
    enlargedImage.alt = trigger.querySelector("img")?.alt || trigger.dataset.caption || 'Location map';
    lightboxCaption.textContent = trigger.dataset.caption;
    lightbox.showModal();
  });
}
lightbox.querySelector(".close").addEventListener("click", () => lightbox.close());
lightbox.addEventListener("click", event => {
  if (event.target === lightbox) lightbox.close();
});

const visitForm = document.querySelector("#visit-form");
if (visitForm) {
  const share = document.querySelector("#visit-share");
  const whatsApp = document.querySelector("#whatsapp");
  const status = document.querySelector("#copy-status");
  const date = visitForm.elements.date;
  const phone = visitForm.elements.phone;
  let draft = "";
  date.min = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());

  visitForm.addEventListener("input", () => {
    phone.setCustomValidity("");
    share.hidden = true;
    status.textContent = "";
  });
  visitForm.addEventListener("submit", event => {
    event.preventDefault();
    const digits = phone.value.replace(/[^0-9]/g, "");
    if (digits.length < 8 || digits.length > 15) {
      phone.setCustomValidity("Enter a valid phone number, including the country code if needed.");
      phone.reportValidity();
      return;
    }
    const data = new FormData(visitForm);
    const dateText = new Intl.DateTimeFormat("en-IN", {
      day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
    }).format(new Date(data.get("date")));
    draft = [
      "Hello, I’d like to visit Sripada Capital Avenue at Chevitikallu–Kanchikacherla.",
      `Name: ${data.get("fullname").trim()}`,
      `Phone: ${phone.value.trim()}`,
      `Preferred date: ${dateText}`,
      data.get("message").trim(),
    ].filter(Boolean).join("\n");
    whatsApp.href = "https://wa.me/919297669999?text=" + encodeURIComponent(draft);
    share.hidden = false;
    whatsApp.focus();
    window.open(whatsApp.href, '_blank', 'noopener,noreferrer');
  });
  document.querySelector("#copy").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(draft);
      status.textContent = "Visit message copied.";
    } catch {
      status.textContent = "Copy is unavailable. Open WhatsApp to access your draft.";
    }
  });
}

const detailPage = document.body.hasAttribute("data-project");
function giveTransitionName(event, counterpart) {
  if (!event.viewTransition || reducedMotion.matches || !counterpart) return;
  const path = new URL(counterpart).pathname;
  const match = detailPage ? path === "/" || path === "/projects/" : path === "/project/";
  if (!match) return;
  const image = document.querySelector(detailPage ? ".detail-hero img" : ".card-photo[data-transition] img");
  if (!image) return;
  image.style.viewTransitionName = "sripada-gate";
}
addEventListener("pageswap", event => giveTransitionName(event, event.activation?.entry?.url));
addEventListener("pagereveal", event => giveTransitionName(event, event.activation?.from?.url));

if (document.body.hasAttribute("data-home")) {
  const previousSections = {
    "#book": "/contact/#book",
    "#highlights": "/project/#highlights",
    "#location": "/project/#location",
    "#amenities": "/project/#amenities",
    "#gallery": "/project/#location",
  };
  if (Object.hasOwn(previousSections, location.hash)) {
    location.replace(previousSections[location.hash]);
  }
} else if (detailPage && location.hash === "#project-amenities") {
  location.replace("#amenities");
}

const numbers = [...document.querySelectorAll("[data-count]")];
if (numbers.length && "IntersectionObserver" in window && !reducedMotion.matches) {
  const counterObserver = new IntersectionObserver(entries => {
    if (!entries[0].isIntersecting) return;
    counterObserver.disconnect();

    for (const number of numbers) number.textContent = "0";

    function count(timestamp) {
      if (start === undefined) start = timestamp;
      const progress = reducedMotion.matches ? 1 : Math.min(1, (timestamp - start) / 980);
      const eased = 1 - (1 - progress) ** 3;
      for (const number of numbers) {
        number.textContent = Math.round(Number(number.dataset.count) * eased);
      }
      if (progress < 1) requestAnimationFrame(count);
    }
    let start;
    requestAnimationFrame(count);
  }, { threshold: .45 });
  counterObserver.observe(document.querySelector(".metrics"));
}

}

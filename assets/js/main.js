const EMAIL = "eliteplandesigns@gmail.com";

// Quote buttons: open a pre-filled email
const quoteHref =
  "mailto:" + EMAIL +
  "?subject=" + encodeURIComponent("Floor plan quote request") +
  "&body=" + encodeURIComponent(
    "Hi Elite Plan Designs,\n\n" +
    "I'd like a quote for a floor plan.\n\n" +
    "Project type (custom home / renovation / listing plan / other):\n" +
    "Location (city):\n" +
    "Approximate square footage:\n" +
    "Timeline:\n" +
    "Other details:\n\n" +
    "Thank you,\n"
  );
document.querySelectorAll("[data-quote]").forEach((a) => { a.href = quoteHref; });

// Copy-email fallback for visitors without a mail app
document.querySelectorAll("[data-copy]").forEach((btn) => {
  const label = btn.textContent;
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      btn.textContent = "Copied: " + btn.dataset.copy;
    } catch {
      btn.textContent = btn.dataset.copy;
    }
    setTimeout(() => { btn.textContent = label; }, 2500);
  });
});

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

// Mobile nav
const toggle = document.querySelector(".nav-toggle");
const links = document.querySelector(".nav-links");
if (toggle && links) {
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
  links.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      links.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
}

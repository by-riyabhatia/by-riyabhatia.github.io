const root = document.documentElement;
document.querySelector(".theme").addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  localStorage.setItem("theme", next);
});

const copy = document.querySelector("[data-email]");
copy?.addEventListener("click", async () => {
  const status = document.querySelector(".status");
  try {
    await navigator.clipboard.writeText(copy.dataset.email);
    status.textContent = "Email address copied";
  } catch {
    status.textContent = copy.dataset.email;
  }
});

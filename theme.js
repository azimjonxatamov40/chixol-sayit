const THEME_STORAGE_KEY = "site-theme";

function getPreferredTheme(){
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
  if(savedTheme === "dark" || savedTheme === "light"){
    return savedTheme;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyTheme(theme){
  document.body.dataset.theme = theme;

  document.querySelectorAll("[data-theme-label]").forEach((label) => {
    label.textContent = theme === "dark" ? "Svetlaya tema" : "Temnaya tema";
  });

  document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
    button.setAttribute(
      "aria-label",
      theme === "dark" ? "Svetlaya temaga o'tish" : "Temnaya temaga o'tish"
    );
  });
}

function toggleTheme(){
  const nextTheme = document.body.dataset.theme === "dark" ? "light" : "dark";
  localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
  applyTheme(nextTheme);
}

function initThemeToggle(){
  applyTheme(getPreferredTheme());

  document.querySelectorAll("[data-theme-toggle]").forEach((button) => {
    button.addEventListener("click", toggleTheme);
  });
}

document.addEventListener("DOMContentLoaded", initThemeToggle);

window.addEventListener("storage", (event) => {
  if(event.key === THEME_STORAGE_KEY && (event.newValue === "dark" || event.newValue === "light")){
    applyTheme(event.newValue);
  }
});

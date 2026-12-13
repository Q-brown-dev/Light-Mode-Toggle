
const themeBtn = document.getElementById("themeBtn");
const themeStatus = document.getElementById("themeStatus");

function applyTheme(theme) {
  document.body.classList.toggle("dark", theme === "dark");

  themeBtn.textContent = theme === "dark"
    ? "☀️ Enable Light Mode"
    : "🌙 Enable Dark Mode";

  themeStatus.textContent = `Current theme: ${
    theme === "dark" ? "Dark" : "Light"
  }`;
}

const savedTheme = localStorage.getItem("theme") || "light";

applyTheme(savedTheme);

themeBtn.addEventListener("click", function () {
  const newTheme = document.body.classList.contains("dark")
    ? "light"
    : "dark";

  localStorage.setItem("theme", newTheme);
  applyTheme(newTheme);
});

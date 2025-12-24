const themeBtn = document.getElementById("themeToggle");
const langBtn = document.getElementById("langToggle");
const showAlertBtn = document.getElementById("showAlert");
const alertBox = document.getElementById("alertBox");

/* ===== Load saved settings ===== */
const savedTheme = localStorage.getItem("theme");
const savedLang = localStorage.getItem("lang");

if(savedTheme === "dark") {
  document.body.classList.add("dark");
  themeBtn.textContent = "☀️";
}

if(savedLang === "ar") {
  setLanguage("ar");
}

/* ===== Theme Toggle ===== */
themeBtn.onclick = () => {
  const isDark = document.body.classList.toggle("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
  themeBtn.textContent = isDark ? "☀️" : "🌙";
};

/* ===== Language Toggle ===== */
langBtn.onclick = () => {
  const newLang = document.body.classList.contains("ar") ? "en" : "ar";
  setLanguage(newLang);
};

function setLanguage(lang) {
  document.body.classList.toggle("ar", lang==="ar");
  localStorage.setItem("lang", lang);

  document.querySelectorAll("[data-en]").forEach(el => {
    el.textContent = lang==="ar" ? el.dataset.ar : el.dataset.en;
  });

  document.querySelectorAll("[data-en-placeholder]").forEach(el => {
    el.placeholder = lang==="ar" ? el.dataset.arPlaceholder : el.dataset.enPlaceholder;
  });

  // Alert box text
  if(alertBox) alertBox.textContent = lang==="ar" ? alertBox.dataset.ar : alertBox.dataset.en;

  langBtn.textContent = lang==="ar" ? "EN" : "AR";
}

/* ===== Alert Box ===== */
showAlertBtn.onclick = () => {
  alertBox.style.display = "block";
  setTimeout(() => { alertBox.style.display = "none"; }, 3000);
};


const translations = {
  en: {
    title: "Create your profile",
    name: "Name",
    email: "Email",
    country: "Country",
    continue: "Continue",
    message: "This is a demo. Connect a backend for real registration."
  },
  ru: {
    title: "Создать анкету",
    name: "Имя",
    email: "Электронная почта",
    country: "Страна",
    continue: "Продолжить",
    message: "Это демонстрация. Для регистрации подключите сервер."
  }
};

const languageSelect = document.getElementById("language");

function changeLanguage(lang) {
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-en]").forEach(element => {
    element.textContent =
      element.dataset[lang] || element.dataset.en;
  });

  localStorage.setItem("nextgen-language", lang);
}

const savedLanguage =
  localStorage.getItem("nextgen-language") || "en";

languageSelect.value = savedLanguage;
changeLanguage(savedLanguage);

languageSelect.addEventListener("change", event => {
  changeLanguage(event.target.value);
});

// Mobile menu
document.getElementById("menuBtn").addEventListener("click", () => {
  document.querySelector("nav").classList.toggle("mobile");
});

// Profile modal
function openModal(plan = "STARTER") {
  const modal = document.getElementById("profileModal");
  const planSelect = document.getElementById("plan");

  modal.classList.add("open");

  planSelect.value = plan === "PRO"
    ? "PRO — €8.99/month"
    : "STARTER — €4.99/month";
}

function closeModal() {
  document.getElementById("profileModal").classList.remove("open");
}

// Close modal when clicking outside
document.getElementById("profileModal").addEventListener("click", event => {
  if (event.target.id === "profileModal") {
    closeModal();
  }
});

// Search profiles
const searchInput = document.getElementById("search");
const categoryFilter = document.getElementById("categoryFilter");

function filterProfiles() {
  const query = searchInput.value.toLowerCase();
  const category = categoryFilter.value;

  const profiles = document.querySelectorAll(".profile");
  let visible = 0;

  profiles.forEach(profile => {
    const text = profile.textContent.toLowerCase();

    const matchesSearch = text.includes(query);
    const matchesCategory =
      !category || profile.dataset.category === category;

    const show = matchesSearch && matchesCategory;

    profile.style.display = show ? "flex" : "none";

    if (show) visible++;
  });

  document.getElementById("emptyMessage").hidden = visible !== 0;
}

searchInput.addEventListener("input", filterProfiles);
categoryFilter.addEventListener("change", filterProfiles);

// Category buttons
document.querySelectorAll("[data-filter]").forEach(category => {
  category.addEventListener("click", () => {
    categoryFilter.value = category.dataset.filter;
    filterProfiles();
  });
});

// Registration demo
document.getElementById("profileForm").addEventListener("submit", event => {
  event.preventDefault();

  alert(translations[languageSelect.value].message);

  closeModal();
  event.target.reset();
});

// Escape key closes modal
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeModal();
  }
});

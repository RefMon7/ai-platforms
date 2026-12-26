
const translations = {
  en: {
    message: "Your profile has been published successfully!"
  },
  ru: {
    message: "Ваша анкета успешно опубликована!"
  }
};

// STORAGE
const STORAGE_KEY = "nextgen-profiles";
const LANGUAGE_KEY = "nextgen-language";

function getProfiles() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveProfiles(profiles) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(profiles));
}

// LANGUAGE
const languageSelect = document.getElementById("language");

function changeLanguage(lang) {
  document.documentElement.lang = lang;

  document.querySelectorAll("[data-en]").forEach(element => {
    element.textContent =
      element.dataset[lang] || element.dataset.en;
  });

  localStorage.setItem(LANGUAGE_KEY, lang);
}

const savedLanguage =
  localStorage.getItem(LANGUAGE_KEY) || "en";

languageSelect.value = savedLanguage;
changeLanguage(savedLanguage);

languageSelect.addEventListener("change", event => {
  changeLanguage(event.target.value);
});

// MOBILE MENU
document.getElementById("menuBtn").addEventListener("click", () => {
  document.querySelector("nav").classList.toggle("mobile");
});

// MODAL
function openModal(plan = "STARTER") {
  const modal = document.getElementById("profileModal");

  document.getElementById("plan").value =
    plan === "PRO" ? "PRO" : "STARTER";

  modal.classList.add("open");
}

function closeModal() {
  document.getElementById("profileModal").classList.remove("open");
}

document.getElementById("profileModal").addEventListener("click", event => {
  if (event.target.id === "profileModal") {
    closeModal();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeModal();
  }
});

// PROFILE ELEMENTS
const profilesContainer = document.getElementById("profiles");
const searchInput = document.getElementById("search");
const categoryFilter = document.getElementById("categoryFilter");
const emptyMessage = document.getElementById("emptyMessage");

// CREATE PROFILE CARD
function createProfileCard(profile) {
  const article = document.createElement("article");
  article.className = "profile";
  article.dataset.category = profile.category;

  const avatar = document.createElement("div");
  avatar.className = "avatar";
  avatar.textContent = profile.name.charAt(0).toUpperCase();

  const name = document.createElement("h3");
  name.textContent = profile.name;

  const country = document.createElement("small");
  country.textContent = profile.country;

  const tags = document.createElement("div");
  tags.className = "tags";
  tags.textContent = profile.category;

  const description = document.createElement("p");
  description.textContent = profile.description;

  const price = document.createElement("strong");
  price.textContent = `From €${profile.price}`;

  const contact = document.createElement("a");
  contact.href = `mailto:${profile.email}`;
  contact.textContent = "Contact ↗";

  article.append(
    avatar,
    name,
    country,
    tags,
    description,
    price,
    contact
  );

  if (profile.plan === "PRO") {
    const badge = document.createElement("span");
    badge.textContent = "✦ PRO MEMBER";
    badge.style.cssText = `
      color: #b7a4ff;
      font-size: 10px;
      font-weight: bold;
      margin-top: 10px;
    `;
    article.appendChild(badge);
  }

  return article;
}

// DISPLAY ALL PROFILES
function renderProfiles() {
  // Remove previously generated local profiles
  profilesContainer.querySelectorAll("[data-local-profile]")
    .forEach(element => element.remove());

  const savedProfiles = getProfiles();

  savedProfiles.forEach(profile => {
    const card = createProfileCard(profile);
    card.dataset.localProfile = "true";
    profilesContainer.appendChild(card);
  });

  filterProfiles();
}

// SEARCH AND FILTER
function filterProfiles() {
  const query = searchInput.value.toLowerCase().trim();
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

  emptyMessage.hidden = visible !== 0;
}

searchInput.addEventListener("input", filterProfiles);

categoryFilter.addEventListener("change", filterProfiles);

// CATEGORY BUTTONS
document.querySelectorAll("[data-filter]").forEach(category => {
  category.addEventListener("click", () => {
    categoryFilter.value = category.dataset.filter;
    filterProfiles();
  });
});

// REGISTRATION
const profileForm = document.getElementById("profileForm");

profileForm.addEventListener("submit", event => {
  event.preventDefault();

  const profile = {
    id: crypto.randomUUID(),

    name: document.getElementById("profileName")
      .value.trim(),

    email: document.getElementById("profileEmail")
      .value.trim(),

    country: document.getElementById("profileCountry")
      .value.trim(),

    category: document.getElementById("profileCategory")
      .value,

    description: document.getElementById("profileDescription")
      .value.trim(),

    price: Number(document.getElementById("profilePrice").value),

    plan: document.getElementById("plan").value,

    createdAt: new Date().toISOString()
  };

  if (
    !profile.name ||
    !profile.email ||
    !profile.country ||
    !profile.category ||
    !profile.description ||
    !Number.isFinite(profile.price) ||
    profile.price < 1 ||
    profile.price > 100000
  ) {
    alert("Please complete all fields correctly.");
    return;
  }

  const profiles = getProfiles();

  profiles.push(profile);

  try {
    saveProfiles(profiles);
  } catch (error) {
    alert("Could not save your profile. Browser storage may be full.");
    return;
  }

  renderProfiles();

  profileForm.reset();

  closeModal();

  alert(
    translations[languageSelect.value].message
  );

  document.getElementById("talent").scrollIntoView({
    behavior: "smooth"
  });
});

// INITIAL LOAD
renderProfiles();

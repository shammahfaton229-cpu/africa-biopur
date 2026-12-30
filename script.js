// 1. Menu mobile
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// 2. Données du Centre Pilote de Bonou
const cropsData = [
  { name: "Cultures fourragères et alimentation animale", category: "elevage", label: "Élevage & Fourrage", area: "40 à 50 ha" },
  { name: "Banane Cavendish dessert", category: "fruitier", label: "Bananes & Fruits", area: "50 ha" },
  { name: "Maïs associé au haricot", category: "vivrier", label: "Vivrier & Céréales", area: "40 ha" },
  { name: "Banane plantain", category: "fruitier", label: "Bananes & Fruits", area: "20 ha" },
  { name: "Soja (provenderie)", category: "vivrier", label: "Vivrier & Céréales", area: "20 ha" },
  { name: "Cultures fruitières diversifiées", category: "fruitier", label: "Bananes & Fruits", area: "20 ha" },
  { name: "Poivre noir", category: "epice", label: "Épices & Maraîchage", area: "10 ha" },
  { name: "Piment Teja et autres variétés", category: "epice", label: "Épices & Maraîchage", area: "10 ha" },
  { name: "Haricot niébé (doyihoué)", category: "vivrier", label: "Vivrier & Céréales", area: "10 ha" },
  { name: "Arachide", category: "vivrier", label: "Vivrier & Céréales", area: "10 ha" },
  { name: "Curcuma et gingembre", category: "epice", label: "Épices & Maraîchage", area: "10 ha" },
  { name: "Tomate", category: "epice", label: "Épices & Maraîchage", area: "10 ha" },
  { name: "Igname", category: "vivrier", label: "Vivrier & Céréales", area: "10 ha" },
  { name: "Manioc panifiable", category: "vivrier", label: "Vivrier & Céréales", area: "10 ha" },
  { name: "Cultures maraîchères diversifiées", category: "epice", label: "Épices & Maraîchage", area: "5 ha" },
  { name: "Oignon", category: "epice", label: "Épices & Maraîchage", area: "5 ha" },
  { name: "Patate douce", category: "vivrier", label: "Vivrier & Céréales", area: "5 ha" },
  { name: "Riz", category: "vivrier", label: "Vivrier & Céréales", area: "5 ha" },
  { name: "Pomme de terre", category: "vivrier", label: "Vivrier & Céréales", area: "2 ha" },
  { name: "Retenue d’eau (40 étangs piscicoles de 1 000 m²)", category: "elevage", label: "Élevage & Pisciculture", area: "4 ha" },
  { name: "Habitat, voiries et terrassements", category: "infra", label: "Infrastructures", area: "8 ha ou plus" }
];

const tbody = document.getElementById("cropsTableBody");
const filterButtons = document.querySelectorAll(".filter-btn");

function renderCrops(category) {
  if (!tbody) return;

  const filtered = category === "all"
    ? cropsData
    : cropsData.filter((item) => item.category === category);

  tbody.innerHTML = filtered
    .map((item) => `
      <tr>
        <td><strong>${item.name}</strong></td>
        <td>${item.label}</td>
        <td>${item.area}</td>
      </tr>
    `)
    .join("");
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderCrops(btn.dataset.category);
  });
});

renderCrops("all");

// 3. Simulateur Banane Cavendish (50 ha à 2 € / kg)
const yieldRange = document.getElementById("yieldRange");
const yieldValue = document.getElementById("yieldValue");
const totalTons = document.getElementById("totalTons");
const totalRevenue = document.getElementById("totalRevenue");

function updateSimulator() {
  if (!yieldRange || !yieldValue || !totalTons || !totalRevenue) return;

  const yieldPerHa = Number(yieldRange.value);
  const tons = yieldPerHa * 50;
  const revenue = tons * 1000 * 2;

  yieldValue.textContent = String(yieldPerHa);
  totalTons.textContent = `${tons.toLocaleString("fr-FR")} tonnes`;
  totalRevenue.textContent = `${revenue.toLocaleString("fr-FR")} €`;
}

yieldRange?.addEventListener("input", updateSimulator);
updateSimulator();

// 4. Formulaire WhatsApp vers la Trésorerie (+229 66 40 71 00)
const whatsappForm = document.getElementById("whatsappForm");

whatsappForm?.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("fullName")?.value.trim() || "";
  const phone = document.getElementById("phone")?.value.trim() || "";
  const tier = document.getElementById("tier")?.value || "";

  const rawMessage = [
    "Bonjour Trésorerie AFRICA BIOPUR,",
    "Je souhaite m'inscrire à la coopérative.",
    "",
    `• Nom : ${name}`,
    `• Téléphone : ${phone}`,
    `• Niveau souhaité : ${tier}`
  ].join("\n");

  const url = `https://wa.me/22966407100?text=${encodeURIComponent(rawMessage)}`;
  window.open(url, "_blank", "noopener,noreferrer");
});

// 5. Galerie photos & bannière vedette (lightbox)
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");

let lastFocusedElement = null;

function openLightbox(src, caption, triggerEl) {
  if (!lightbox || !lightboxImg) return;

  lastFocusedElement = triggerEl || document.activeElement;
  lightboxImg.src = src;
  lightboxImg.alt = caption || "Aperçu de la galerie";

  if (lightboxCaption) {
    lightboxCaption.textContent = caption || "";
  }

  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  lightboxClose?.focus();
}

function closeLightbox() {
  if (!lightbox) return;

  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");

  if (lightboxImg) {
    lightboxImg.src = "";
    lightboxImg.alt = "";
  }

  lastFocusedElement?.focus();
  lastFocusedElement = null;
}

document.querySelectorAll(".gallery-item").forEach((item) => {
  item.setAttribute("tabindex", "0");
  item.setAttribute("role", "button");

  const handleOpen = () => {
    const img = item.querySelector("img");
    if (!img) return;
    const src = item.dataset.src || img.currentSrc || img.src;
    const baseCaption = item.dataset.caption || img.alt || "";
    const caption = img.dataset.fallback === "true"
      ? `${baseCaption} (aperçu logo — vérifier le fichier dans images/)`
      : baseCaption;
    openLightbox(src, caption, item);
  };

  item.addEventListener("click", handleOpen);
  item.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleOpen();
    }
  });
});

lightboxClose?.addEventListener("click", closeLightbox);

lightbox?.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

// 6. FAQ accordéon
document.querySelectorAll(".faq-question").forEach((button) => {
  button.addEventListener("click", () => {
    const item = button.closest(".faq-item") || button.parentElement;
    if (!item) return;
    const isOpen = item.classList.toggle("open");
    button.setAttribute("aria-expanded", String(isOpen));
  });
});

// 7. Accueil visuel + détails à la demande (modale)
const detailModal = document.getElementById("detailModal");
const detailClose = document.getElementById("detailClose");
const detailTitle = document.getElementById("detailTitle");
const detailKicker = document.getElementById("detailKicker");
const detailBody = document.getElementById("detailBody");
const toggleAllBtn = document.getElementById("toggleAllSections");

const sectionTitles = {
  vision: "Vision & Architecture Intégrée",
  bonou: "Centre Pilote Agro-Industriel de Bonou",
  simulateur: "Illustration Économique : Banane Cavendish (50 ha)",
  adhesion: "Conditions d'Adhésion & Niveaux de Participation",
  faq: "Questions Fréquentes (FAQ)",
  inscription: "Devenir membre — Pré-inscription en ligne (WhatsApp)"
};

let lastDetailTrigger = null;
let placeholderComment = null;
let movedSection = null;

function restoreMovedSection() {
  if (movedSection && placeholderComment?.parentNode) {
    movedSection.style.padding = "";
    movedSection.classList.add("collapsible-section");
    placeholderComment.parentNode.insertBefore(movedSection, placeholderComment);
    placeholderComment.remove();
  }
  movedSection = null;
  placeholderComment = null;
}

function openSectionModal(sectionId, triggerEl) {
  const section = document.getElementById(sectionId);
  if (!section || !detailModal || !detailBody) return;

  restoreMovedSection();

  lastDetailTrigger = triggerEl || document.activeElement;
  if (detailKicker) detailKicker.textContent = "AFRICA BIOPUR • DÉTAILS";
  if (detailTitle) detailTitle.textContent = sectionTitles[sectionId] || "Détails";

  placeholderComment = document.createComment(`placeholder-${sectionId}`);
  section.parentNode.insertBefore(placeholderComment, section);

  section.classList.remove("collapsible-section");
  section.style.padding = "0.5rem 0 0";
  detailBody.innerHTML = "";
  detailBody.appendChild(section);
  movedSection = section;

  detailModal.classList.add("open");
  detailModal.setAttribute("aria-hidden", "false");
  detailClose?.focus();
}

function closeDetailModal() {
  if (!detailModal) return;
  detailModal.classList.remove("open");
  detailModal.setAttribute("aria-hidden", "true");
  restoreMovedSection();
  lastDetailTrigger?.focus();
  lastDetailTrigger = null;
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  const targetId = link.getAttribute("href").slice(1);
  if (!sectionTitles[targetId]) return;

  link.addEventListener("click", (e) => {
    if (document.body.classList.contains("compact-mode")) {
      e.preventDefault();
      openSectionModal(targetId, link);
    }
  });
});

toggleAllBtn?.addEventListener("click", () => {
  const isCompact = document.body.classList.toggle("compact-mode");
  toggleAllBtn.textContent = isCompact ? "Voir tout le texte" : "Mode images / compact";
  if (!isCompact) {
    closeDetailModal();
  }
});

detailClose?.addEventListener("click", closeDetailModal);
detailModal?.addEventListener("click", (e) => {
  if (e.target === detailModal) closeDetailModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (lightbox?.classList.contains("open")) {
      closeLightbox();
    } else if (detailModal?.classList.contains("open")) {
      closeDetailModal();
    }
  }
});
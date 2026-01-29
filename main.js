// ==========================
// MULTI-LANGUE
// ==========================
const translations = {
  fr: {
    "header-title": "Transport & Tourisme à Djerba",
    "header-subtitle":
      "Transfert Aéroport • Circuits Sud • Location de voiture",
    "card1-title": "🚗 Transfert Aéroport Djerba",
    "card1-text": "Service principal – Chauffeur privé 24h/24h",
    "card1-btn": "Réserver",
    "card2-title": "🏜️ Circuits Sud Tunisie",
    "card2-text": "Douz – Tataouine – Ksar Ghilane – Djerba",
    "card2-btn": "Découvrir",
    "card3-title": "🚙 Location de voiture",
    "card3-text": "Via partenaires locaux",
    "card3-btn": "Voir voitures",
  },
  en: {
    "header-title": "Transport & Tourism in Djerba",
    "header-subtitle": "Airport Transfer • Southern Tours • Car Rental",
    "card1-title": "🚗 Djerba Airport Transfer",
    "card1-text": "Private driver 24/7",
    "card1-btn": "Book Now",
    "card2-title": "🏜️ Southern Tunisia Tours",
    "card2-text": "Douz – Tataouine – Ksar Ghilane – Djerba",
    "card2-btn": "Discover",
    "card3-title": "🚙 Car Rental",
    "card3-text": "Local partners",
    "card3-btn": "See cars",
  },
  ar: {
    "header-title": "النقل والسياحة في جربة",
    "header-subtitle": "نقل المطار • جولات الجنوب • تأجير سيارات",
    "card1-title": "🚗 نقل مطار جربة",
    "card1-text": "سائق خاص 24/24",
    "card1-btn": "احجز الآن",
    "card2-title": "🏜️ جولات الجنوب",
    "card2-text": "دوز – تطاوين – قصر غيلان – جربة",
    "card2-btn": "اكتشف",
    "card3-title": "🚙 تأجير سيارات",
    "card3-text": "شركاء محليين",
    "card3-btn": "عرض السيارات",
  },
};

function changeLanguage(lang) {
  for (let key in translations[lang]) {
    const el = document.getElementById(key);
    if (el) el.innerText = translations[lang][key];
  }
  localStorage.setItem("lang", lang);
}

document.addEventListener("DOMContentLoaded", () => {
  const select = document.getElementById("lang-select");
  if (select) {
    const saved = localStorage.getItem("lang") || "fr";
    select.value = saved;
    changeLanguage(saved);
    select.addEventListener("change", () => changeLanguage(select.value));
  }
});

// ==========================
// WHATSAPP (UNE SEULE FOIS)
// ==========================
function openWhatsApp(message) {
  const phone = "21654055485";
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}

// ==========================
// FORMULAIRE CIRCUIT
// ==========================
const circuitForm = document.getElementById("circuitForm");

if (circuitForm) {
  circuitForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const text =
      `Bonjour, je souhaite réserver un circuit 🏜️\n\n` +
      `Nom : ${name.value}\n` +
      `Téléphone : ${phone.value}\n` +
      `Circuit : ${circuit.value}\n` +
      `Personnes : ${people.value}\n` +
      `Message : ${message.value}`;

    openWhatsApp(text);
  });
}

// ==========================
// FORMULAIRE LOCATION VOITURE
// ==========================
const carForm = document.getElementById("carForm");

if (carForm) {
  carForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const text =
      `Bonjour, je souhaite louer une voiture 🚗\n\n` +
      `Nom : ${name.value}\n` +
      `Téléphone : ${phone.value}\n` +
      `Voiture : ${car.value}\n` +
      `Jours : ${days.value}\n` +
      `Message : ${message.value}`;

    openWhatsApp(text);
  });
}

// ==========================
// LIGHTBOX IMAGES
// ==========================
function openLightbox(src) {
  const lightbox = document.getElementById("lightbox");
  const img = document.getElementById("lightbox-img");
  if (lightbox && img) {
    img.src = src;
    lightbox.style.display = "flex";
  }
}

function closeLightbox() {
  const lightbox = document.getElementById("lightbox");
  if (lightbox) lightbox.style.display = "none";
}

// ==========================
// BOUTON RETOUR
// ==========================
function goBack() {
  window.history.back();
}
/*header blk nfasskha*/
function openWhatsApp(message) {
  const phone = "21654055485";
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}

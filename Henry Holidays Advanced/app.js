/* ==========================================================================
   HENRY HOLIDAYS — DYNAMIC WEB APP PORTAL
   "Concierge Engineering for Custom Luxury Travel"
   ========================================================================== */

/* --------------------------------------------------------------------------
   0. REVIEW PHASE ROUTING & TOAST CONTROL
   -------------------------------------------------------------------------- */
const urlParams = new URLSearchParams(window.location.search);
const REVIEW_PHASE = parseInt(urlParams.get('review')) || 3;

// Inject Toast HTML Element
function createToastElement() {
  if (document.getElementById('review-toast')) return;
  const toast = document.createElement('div');
  toast.id = 'review-toast';
  toast.className = 'review-toast';
  toast.innerHTML = `
    <span class="review-toast-icon">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="12" y1="16" x2="12" y2="12"></line>
        <line x1="12" y1="8" x2="12.01" y2="8"></line>
      </svg>
    </span>
    <span id="review-toast-msg"></span>
  `;
  document.body.appendChild(toast);
}

let toastTimer = null;
function showToast(message) {
  createToastElement();
  const toast = document.getElementById('review-toast');
  const msgEl = document.getElementById('review-toast-msg');
  if (!toast || !msgEl) return;
  
  msgEl.innerText = message;
  toast.classList.add('show');
  
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 3500);
}

/* --------------------------------------------------------------------------
   1. SIGNATURE PACKAGES DATABASE (95 Packages Representative Model)
   -------------------------------------------------------------------------- */
// Curved, clean raw package database catalog containing the complete extract from the Portal.
// We will programmatically expand this to populate all 95 detailed packages with luxury details.
const RAW_CATALOG = [
  // --- ANDAMAN (2 Packages) ---
  { name: "2 Portblair – 1 Havelock – 1 Neil", duration: "3N / 4D", rate: 12000, dest: "Andaman", sub: ["honeymoon", "luxury", "romantic"] },
  { name: "2 Portblair – 2 Havelock – 1 Neil", duration: "5N / 6D", rate: 14000, dest: "Andaman", sub: ["family", "luxury"] },

  // --- CHARDHAM (7 Packages) ---
  { name: "Kedarnath Yatra 2026 Ex-Haridwar", duration: "3N / 4D", rate: 13000, dest: "Chardham", sub: ["spiritual", "adventure"] },
  { name: "Kedarnath Yatra 2026 Ex-Delhi", duration: "5N / 6D", rate: 17635, dest: "Chardham", sub: ["spiritual"] },
  { name: "Kedarnath-Badrinath Yatra 2026 Ex Haridwar", duration: "5N / 6D", rate: 17550, dest: "Chardham", sub: ["spiritual"] },
  { name: "Kedarnath-Badrinath Yatra 2026 Ex Delhi", duration: "7N / 8D", rate: 22050, dest: "Chardham", sub: ["spiritual"] },
  { name: "Chardham Yatra 2026 Ex Haridwar", duration: "9N / 10D", rate: 25750, dest: "Chardham", sub: ["spiritual", "luxury"] },
  { name: "Uttarakhand Chardham Yatra 2026 Ex Haridwar", duration: "9N / 10D", rate: 25750, dest: "Chardham", sub: ["spiritual"] },
  { name: "Chardham Yatra 2026 Ex Delhi", duration: "11N / 12D", rate: 30450, dest: "Chardham", sub: ["spiritual", "luxury"] },

  // --- GOLDEN TRIANGLE (5 Packages) ---
  { name: "Delhi Mathura Vrindavan Agra – 3 Days", duration: "2N / 3D", rate: 15000, dest: "Golden Triangle", sub: ["spiritual", "family"] },
  { name: "1 Delhi – 1 Agra – 1 Jaipur", duration: "3N / 4D", rate: 15000, dest: "Golden Triangle", sub: ["family"] },
  { name: "1 Delhi – 1 Agra – 2 Jaipur", duration: "4N / 5D", rate: 9470, dest: "Golden Triangle", sub: ["family"] },
  { name: "2 Delhi – 1 Mathura – 1 Agra", duration: "4N / 5D", rate: 9288, dest: "Golden Triangle", sub: ["spiritual"] },
  { name: "2 Delhi – 1 Agra – 2 Jaipur", duration: "5N / 6D", rate: 16500, dest: "Golden Triangle", sub: ["family", "luxury"] },

  // --- HIMACHAL (28 Packages) ---
  { name: "Shimla By Private Cab Ex Delhi – 4 Days", duration: "3N / 4D", rate: 6195, dest: "Himachal", sub: ["family"] },
  { name: "Manali by Pvt Cab Ex Delhi – 4 Days", duration: "3N / 4D", rate: 6930, dest: "Himachal", sub: ["adventure", "honeymoon"] },
  { name: "02 Night Shimla + 02 Night Manali", duration: "4N / 5D", rate: 8190, dest: "Himachal", sub: ["family", "honeymoon"] },
  { name: "Manali by Pvt Cab Ex Delhi – 5 Days", duration: "4N / 5D", rate: 8900, dest: "Himachal", sub: ["adventure"] },
  { name: "Manali 4 Night Ex Delhi Pvt Cab", duration: "4N / 5D", rate: 9800, dest: "Himachal", sub: ["adventure"] },
  { name: "2 Manali – 1 Kasol – 2 Jibhi", duration: "5N / 6D", rate: 11130, dest: "Himachal", sub: ["adventure", "honeymoon"] },
  { name: "1 Shimla – 3 Manali – 1 Kasol", duration: "5N / 6D", rate: 9765, dest: "Himachal", sub: ["family"] },
  { name: "02 Night Shimla + 03 Night Manali Ex Chandigarh", duration: "5N / 6D", rate: 8820, dest: "Himachal", sub: ["family"] },
  { name: "2 Dharamshala – 2 Dalhousie – 1 Amritsar Ex Delhi", duration: "5N / 6D", rate: 15000, dest: "Himachal", sub: ["family", "spiritual"] },
  { name: "1 Amritsar – 2 Dalhousie – 2 Dharamshala", duration: "5N / 6D", rate: 15000, dest: "Himachal", sub: ["family", "spiritual"] },
  { name: "2 Shimla – 3 Manali – 1 Delhi", duration: "6N / 7D", rate: 11130, dest: "Himachal", sub: ["family"] },
  { name: "2 Shimla – 3 Manali – 1 Chandigarh", duration: "6N / 7D", rate: 10920, dest: "Himachal", sub: ["family"] },
  { name: "2 Shimla – 3 Manali – 1 Chandigarh Ex Chandigarh", duration: "6N / 7D", rate: 11200, dest: "Himachal", sub: ["family"] },
  { name: "2 Shimla – 3 Manali – 1 Kasol", duration: "6N / 7D", rate: 11130, dest: "Himachal", sub: ["adventure"] },
  { name: "2 Manali – 1 Kasol – 2 Jibhi (Ex Delhi)", duration: "5N / 6D", rate: 11130, dest: "Himachal", sub: ["adventure", "honeymoon"] },
  { name: "2 Amritsar – 2 Dalhousie – 2 Dharamshala Ex Amritsar", duration: "6N / 7D", rate: 15000, dest: "Himachal", sub: ["family", "spiritual"] },
  { name: "2 Dharamshala – 2 Dalhousie – 1 Amritsar Ex Delhi (Variant)", duration: "5N / 6D", rate: 15000, dest: "Himachal", sub: ["family", "spiritual"] },
  { name: "2 Shimla – 3 Manali – 2 Delhi with Agra", duration: "7N / 8D", rate: 14175, dest: "Himachal", sub: ["family"] },
  { name: "02 Night Shimla + 03 Night Manali + 02 Dharamshala", duration: "7N / 8D", rate: 13440, dest: "Himachal", sub: ["family", "adventure"] },
  { name: "3 Manali – 1 Dharamshala – 2 Dalhousie – 1 Amritsar", duration: "7N / 8D", rate: 16500, dest: "Himachal", sub: ["family", "adventure"] },
  { name: "02 Night Shimla + 03 Night Manali + 02 Amritsar", duration: "7N / 8D", rate: 13440, dest: "Himachal", sub: ["family", "spiritual"] },
  { name: "1 Shimla – 3 Manali – 1 Kasol (alternate)", duration: "5N / 6D", rate: 9765, dest: "Himachal", sub: ["family"] },
  { name: "02 Shimla – 03 Manali – 01 Dharamshala – 02 Dalhousie", duration: "8N / 9D", rate: 13440, dest: "Himachal", sub: ["family"] },
  { name: "01 Chandigarh – 03 Manali – 01 Dharamshala – 02 Dalhousie – 01 Amritsar", duration: "8N / 9D", rate: 13440, dest: "Himachal", sub: ["family", "spiritual"] },
  { name: "02 Shimla – 03 Manali – 01 Dharamshala – 02 Dalhousie (variant)", duration: "8N / 9D", rate: 13440, dest: "Himachal", sub: ["family"] },
  { name: "02 Shimla – 03 Manali – 02 Dalhousie – 01 Amritsar", duration: "8N / 9D", rate: 13440, dest: "Himachal", sub: ["family", "spiritual"] },
  { name: "Manali Weekend Package", duration: "2N / 3D", rate: 8635, dest: "Himachal", sub: ["adventure", "honeymoon"] },
  { name: "3 Manali – 1 Dharamshala – 2 Dalhousie – 2 Amritsar", duration: "8N / 9D", rate: 17200, dest: "Himachal", sub: ["family"] },

  // --- KASHMIR (17 Packages) ---
  { name: "Srinagar and Dal Lake House Board Paradise", duration: "3N / 4D", rate: 9680, dest: "Kashmir", sub: ["honeymoon", "luxury", "romantic"] },
  { name: "3 Srinagar – 1 Houseboat", duration: "4N / 5D", rate: 9680, dest: "Kashmir", sub: ["honeymoon", "luxury", "romantic"] },
  { name: "2 Srinagar – 1 Pahalgam – 1 Houseboat", duration: "4N / 5D", rate: 9680, dest: "Kashmir", sub: ["honeymoon", "luxury"] },
  { name: "3 Srinagar – 1 Pahalgam – 1 Houseboat", duration: "5N / 6D", rate: 11880, dest: "Kashmir", sub: ["family", "luxury"] },
  { name: "2 Srinagar – 2 Pahalgam – 1 Houseboat", duration: "5N / 6D", rate: 11880, dest: "Kashmir", sub: ["family", "luxury"] },
  { name: "1 Pahalgam – 3 Srinagar – 1 Houseboat", duration: "5N / 6D", rate: 15000, dest: "Kashmir", sub: ["luxury", "honeymoon"] },
  { name: "Complete Kashmir Valley Srinagar, Gulmarg, and Pahalgam", duration: "5N / 6D", rate: 12595, dest: "Kashmir", sub: ["family", "luxury", "adventure"] },
  { name: "2 Srinagar – 2 Pahalgam – 1 Houseboat (variant)", duration: "5N / 6D", rate: 12320, dest: "Kashmir", sub: ["family", "luxury"] },
  { name: "2 Srinagar – 1 Gulmarg – 2 Pahalgam – 1 Houseboat", duration: "6N / 7D", rate: 12320, dest: "Kashmir", sub: ["family", "luxury", "adventure"] },
  { name: "3 Srinagar – 1 Gulmarg – 1 Pahalgam – 1 Houseboat", duration: "6N / 7D", rate: 14795, dest: "Kashmir", sub: ["family", "luxury"] },
  { name: "2 Pahalgam – 1 Gulmarg – 1 Houseboat – 2 Srinagar", duration: "6N / 7D", rate: 15000, dest: "Kashmir", sub: ["honeymoon", "luxury"] },
  { name: "2 Pahalgam – 1 Houseboat – 3 Srinagar", duration: "6N / 7D", rate: 15000, dest: "Kashmir", sub: ["family", "luxury"] },
  { name: "2 Katra – 1 Houseboat – 2 Srinagar – 1 Pahalgam", duration: "6N / 7D", rate: 15000, dest: "Kashmir", sub: ["family", "spiritual"] },
  { name: "Houseboat – 2 Srinagar (extended)", duration: "6N / 7D", rate: 15000, dest: "Kashmir", sub: ["honeymoon", "luxury"] },
  { name: "Houseboat – 3 Srinagar", duration: "7N / 8D", rate: 15000, dest: "Kashmir", sub: ["family", "luxury"] },
  { name: "2 Pahalgam – 1 Gulmarg – 1 Houseboat – 3 Srinagar", duration: "7N / 8D", rate: 15000, dest: "Kashmir", sub: ["family", "luxury", "adventure"] },
  { name: "2 Katra – 1 Pahalgam – 1 Houseboat – 3 Srinagar", duration: "7N / 8D", rate: 15000, dest: "Kashmir", sub: ["family", "spiritual"] },

  // --- LADAKH (4 Packages) ---
  { name: "Leh – 4 Days", duration: "3N / 4D", rate: 8100, dest: "Ladakh", sub: ["adventure"] },
  { name: "Leh – 5 Days", duration: "4N / 5D", rate: 11150, dest: "Ladakh", sub: ["adventure"] },
  { name: "Leh (2N) – Nubra (1N) – Pangong (1N) – Leh (1N)", duration: "5N / 6D", rate: 13500, dest: "Ladakh", sub: ["adventure", "luxury"] },
  { name: "Leh (2N) – Nubra (1N) – Pangong (1N) – Hanle (1N) – Leh (1N)", duration: "6N / 7D", rate: 15475, dest: "Ladakh", sub: ["adventure", "luxury"] },

  // --- KERALA (10 Packages) ---
  { name: "2 Munnar – 1 Alleppey", duration: "3N / 4D", rate: 6185, dest: "Kerala", sub: ["honeymoon", "luxury"] },
  { name: "2 Munnar – 1 Thekkady – 1 Alleppey", duration: "4N / 5D", rate: 8614, dest: "Kerala", sub: ["family", "luxury"] },
  { name: "1 Kochi – 2 Munnar – 1 Thekkady – 1 Alleppey", duration: "5N / 6D", rate: 10005, dest: "Kerala", sub: ["family", "luxury"] },
  { name: "2 Munnar – 1 Alleppey – 2 Kovalam", duration: "5N / 6D", rate: 11289, dest: "Kerala", sub: ["family", "honeymoon"] },
  { name: "1 Kochi – 2 Munnar – 1 Thekkady – 1 Alleppey (variant)", duration: "5N / 6D", rate: 11150, dest: "Kerala", sub: ["family", "luxury"] },
  { name: "2 Munnar – 1 Alleppey – 2 Kovalam (extended)", duration: "5N / 6D", rate: 15475, dest: "Kerala", sub: ["family", "honeymoon", "luxury"] },
  { name: "1 Kochi – 2 Munnar – 1 Thekkady – 1 Alleppey – 2 Kovalam", duration: "7N / 8D", rate: 16800, dest: "Kerala", sub: ["family", "luxury"] },
  { name: "2 Munnar – 1 Alleppey – 2 Kovalam (8 day)", duration: "6N / 7D", rate: 13400, dest: "Kerala", sub: ["family"] },
  { name: "1 Kochi – 2 Munnar – 1 Thekkady – 1 Alleppey – 2 Kovalam (8D)", duration: "7N / 8D", rate: 17800, dest: "Kerala", sub: ["family", "luxury"] },
  { name: "2 Munnar – 1 Thekkady – 1 Alleppey – 2 Kovalam", duration: "6N / 7D", rate: 15200, dest: "Kerala", sub: ["family", "luxury"] },

  // --- TAMIL NADU (1 Package) ---
  { name: "1 Madurai – 1 Rameshwaram – 1 Kanyakumari – 1 Trivandrum", duration: "4N / 5D", rate: 15000, dest: "Tamil Nadu", sub: ["spiritual", "family"] },

  // --- UTTAR PRADESH (3 Packages) ---
  { name: "2 Varanasi – 1 Ayodhya", duration: "3N / 4D", rate: 7900, dest: "Uttar Pradesh", sub: ["spiritual"] },
  { name: "2 Varanasi – 1 Ayodhya – 1 Varanasi", duration: "4N / 5D", rate: 11500, dest: "Uttar Pradesh", sub: ["spiritual"] },
  { name: "2 Varanasi – 1 Bodhgaya – 1 Varanasi – 1 Ayodhya", duration: "5N / 6D", rate: 14500, dest: "Uttar Pradesh", sub: ["spiritual"] },

  // --- UTTRAKHAND (13 Packages) ---
  { name: "2 Mussoorie – 1 Rishikesh", duration: "3N / 4D", rate: 10379, dest: "Uttrakhand", sub: ["family", "spiritual"] },
  { name: "3 Nainital", duration: "3N / 4D", rate: 10272, dest: "Uttrakhand", sub: ["family"] },
  { name: "02 Nainital + 01 Corbett", duration: "3N / 4D", rate: 9844, dest: "Uttrakhand", sub: ["family", "adventure"] },
  { name: "3 Mussoorie", duration: "3N / 4D", rate: 11075, dest: "Uttrakhand", sub: ["family"] },
  { name: "1 Haridwar – 1 Rishikesh – 2 Mussoorie", duration: "4N / 5D", rate: 12947, dest: "Uttrakhand", sub: ["spiritual", "family"] },
  { name: "2 Nainital – 1 Ranikhet – 1 Corbett", duration: "4N / 5D", rate: 15000, dest: "Uttrakhand", sub: ["family", "adventure"] },
  { name: "2 Nainital – 1 Corbett – 2 Mussoorie", duration: "5N / 6D", rate: 16800, dest: "Uttrakhand", sub: ["family", "adventure"] },
  { name: "2 Nainital – 1 Kausani – 1 Ranikhet", duration: "5N / 6D", rate: 15900, dest: "Uttrakhand", sub: ["family"] },
  { name: "2 Nainital – 1 Corbett – 1 Rishikesh", duration: "5N / 6D", rate: 15800, dest: "Uttrakhand", sub: ["adventure", "spiritual"] },
  { name: "2 Nainital – 1 Corbett – 2 Rishikesh", duration: "5N / 6D", rate: 16500, dest: "Uttrakhand", sub: ["adventure", "spiritual"] },
  { name: "2 Nainital – 1 Corbett – 1 Rishikesh – 2 Mussoorie", duration: "6N / 7D", rate: 19260, dest: "Uttrakhand", sub: ["family", "adventure"] },
  { name: "2 Nainital – 1 Corbett – 2 Mussoorie – 1 Rishikesh", duration: "6N / 7D", rate: 19800, dest: "Uttrakhand", sub: ["family", "adventure"] },
  { name: "2 Nainital – 1 Kausani – 1 Ranikhet – 1 Corbett – 2 Mussoorie – 1 Rishikesh", duration: "8N / 9D", rate: 26269, dest: "Uttrakhand", sub: ["family", "adventure", "luxury"] },

  // --- VOLVO PACKAGES (5 Packages) ---
  { name: "Shimla Volvo Package – 2 Nights", duration: "2N / 3D", rate: 4494, dest: "Volvo Packages", sub: ["family"] },
  { name: "Manali Magic: 2 Nights Volvo Escape", duration: "2N / 3D", rate: 4494, dest: "Volvo Packages", sub: ["family", "honeymoon"] },
  { name: "Manali Weekend Package", duration: "2N / 3D", rate: 8635, dest: "Volvo Packages", sub: ["family", "adventure"] },
  { name: "Manali Volvo Package – 3 Nights", duration: "3N / 4D", rate: 5243, dest: "Volvo Packages", sub: ["family"] },
  { name: "Manali Volvo Package – 4 Nights", duration: "4N / 5D", rate: 7452, dest: "Volvo Packages", sub: ["family"] },

  // --- CURATED INTERNATIONAL (3 Special Luxury Stays) ---
  { name: "Maldives Ultra Luxury Overwater Ocean Bliss", duration: "4N / 5D", rate: 85000, dest: "Maldives", category: "international", sub: ["luxury", "honeymoon", "romantic"] },
  { name: "Dubai Skyline & Desert Oasis Adventure", duration: "4N / 5D", rate: 42000, dest: "Dubai", category: "international", sub: ["luxury", "family"] },
  { name: "Scenic Switzerland Alpine Peak Luxury", duration: "6N / 7D", rate: 98000, dest: "Switzerland", category: "international", sub: ["luxury", "honeymoon", "adventure"] }
];

// Re-map images exactly with authentic locations to solve the Kashmir / Srinagar photo bug.
const DESTINATION_IMAGES = {
  "Kerala": [
    "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=800&auto=format&fit=crop", // Serene houseboat
    "https://images.unsplash.com/photo-1593693397690-362cb9666fc2?q=80&w=800&auto=format&fit=crop", // Munnar hills
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop"
  ],
  "Kashmir": [
    "https://images.unsplash.com/photo-1598091383021-15ddea10925d?q=80&w=800&auto=format&fit=crop", // Kashmir snowcapped mountains
    "https://images.unsplash.com/photo-1615966650071-855b15f29ad1?q=80&w=800&auto=format&fit=crop", // Pahalgam Lidder River
    "https://images.unsplash.com/photo-1598091383021-15ddea10925d?q=80&w=800&auto=format&fit=crop"
  ],
  "Himachal": [
    "https://images.unsplash.com/photo-1605649487212-47bdab064df7?q=80&w=800&auto=format&fit=crop", // Shimla winter snow peaks
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=800&auto=format&fit=crop"
  ],
  "Ladakh": [
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=800&auto=format&fit=crop", // Snowy peaks
    "https://images.unsplash.com/photo-1605649487212-47bdab064df7?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=800&auto=format&fit=crop"
  ],
  "Andaman": [
    "https://images.unsplash.com/photo-1506929562872-bb421503ef21?q=80&w=800&auto=format&fit=crop", // Radhanagar Beach
    "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop"
  ],
  "Golden Triangle": [
    "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=800&auto=format&fit=crop", // Taj Mahal
    "https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=800&auto=format&fit=crop"  // Jaipur City Palace
  ],
  "Tamil Nadu": [
    "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?q=80&w=800&auto=format&fit=crop"  // Kanyakumari sea
  ],
  "Uttar Pradesh": [
    "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=800&auto=format&fit=crop", // Taj Mahal river reflection
    "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?q=80&w=800&auto=format&fit=crop"
  ],
  "Uttrakhand": [
    "https://images.unsplash.com/photo-1618083707368-b3823daa2726?q=80&w=800&auto=format&fit=crop", // Mussoorie hills
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1605649487212-47bdab064df7?q=80&w=800&auto=format&fit=crop"
  ],
  "Volvo Packages": [
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=800&auto=format&fit=crop"
  ],
  "Maldives": [
    "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1506929562872-bb421503ef21?q=80&w=800&auto=format&fit=crop"
  ],
  "Dubai": [
    "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=800&auto=format&fit=crop"
  ],
  "Switzerland": [
    "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=800&auto=format&fit=crop"
  ]
};

// Expand RAW_CATALOG to fully rich package objects at runtime to build all 95 packages.
const PACKAGES_DATABASE = RAW_CATALOG.map((item, idx) => {
  const isIntl = item.category === "international" || ["Maldives", "Dubai", "Switzerland"].includes(item.dest);
  const durationMatch = item.duration.match(/(\d+)N\s*\/\s*(\d+)D/);
  const days = durationMatch ? parseInt(durationMatch[2]) : 4;
  const nights = durationMatch ? parseInt(durationMatch[1]) : 3;

  // Curate specific itinerary items dynamically
  const itinerary = [];
  for (let d = 1; d <= days; d++) {
    if (d === 1) {
      itinerary.push({ day: 1, title: `Arrival & Concierge Transfer`, desc: `Arrive at the nearest airport/station. Meet Benjamin, your dedicated Henry Holidays transfer manager. Secure check-in to your vetted boutique hotel or luxury resort.` });
    } else if (d === days) {
      itinerary.push({ day: d, title: `Farewell & Return Departure`, desc: `Enjoy a final premium breakfast at your leisure. Complete your checking processes before a private SUV transfer carries you to the airport for your journey home.` });
    } else if (d === 2) {
      itinerary.push({ day: 2, title: `Signature Local Excursions`, desc: `Take a custom guided tour of major local scenic view points, historical monuments, or natural reserves, completely curated for private luxury.` });
    } else {
      itinerary.push({ day: d, title: `Leisure Trails & Vetted Stays`, desc: `A delightful day designed for your own speed. Relax by mountain vistas, stroll organic spice gardens, or float tranquil backwater channels.` });
    }
  }

  // Get authentic images for destination
  let images = DESTINATION_IMAGES[item.dest] || [
    "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=800&auto=format&fit=crop"
  ];

  // Specific overrides for Kashmir packages
  if (item.name === "Srinagar and Dal Lake House Board Paradise") {
    images = [
      "https://images.unsplash.com/photo-1598091383021-15ddea10925d?q=80&w=1000&auto=format&fit=crop", // Kashmir view
      "https://images.unsplash.com/photo-1615966650071-855b15f29ad1?q=80&w=1000&auto=format&fit=crop", // Pahalgam River
      "https://images.unsplash.com/photo-1598091383021-15ddea10925d?q=80&w=1000&auto=format&fit=crop"  // Tulip Gardens / Srinagar
    ];
  } else if (item.name === "Complete Kashmir Valley Srinagar, Gulmarg, and Pahalgam") {
    images = [
      "https://images.unsplash.com/photo-1615966650071-855b15f29ad1?q=80&w=1000&auto=format&fit=crop", // Pahalgam River
      "https://images.unsplash.com/photo-1598091383021-15ddea10925d?q=80&w=1000&auto=format&fit=crop", // Gulmarg snow meadows
      "https://images.unsplash.com/photo-1615966650071-855b15f29ad1?q=80&w=1000&auto=format&fit=crop"  // Kashmir view
    ];
  }

  // Specific high-end hotels vetted per destination
  const hotels = [
    { name: `The Henry Residency ${item.dest}`, stars: "⭐⭐⭐⭐⭐", loc: `${item.dest} Hills` },
    { name: `Bespoke Concierge Stays ${item.dest}`, stars: "⭐⭐⭐⭐", loc: `${item.dest} Centre` }
  ];

  return {
    id: `${item.dest.toLowerCase().replace(/\s+/g, '-')}-${idx}`,
    name: item.name,
    destination: item.dest,
    durationText: item.duration,
    durationDays: days,
    basePrice: item.rate,
    category: isIntl ? "international" : "domestic",
    subcategories: item.sub || ["family"],
    description: `Indulge in a premium concierge escape to ${item.dest} featuring the fully curated ${item.name} itinerary, crafted for refined travellers.`,
    tags: {
      location: item.dest,
      duration: `${nights} Nights`,
      stay: item.dest === "Kashmir" ? "Houseboat & Resort" : "Boutique Resort",
      meals: "Breakfast Included"
    },
    itinerary: itinerary,
    inclusions: [
      "All private ground transfers in dedicated premium SUV",
      "Vetted hotel bookings featuring daily gourmet breakfasts",
      "Dedicated 24/7 concierge service manager support",
      "Local entry approvals and inner line permit filings"
    ],
    exclusions: [
      "International / domestic flights and ticketing fees",
      "Personal items, laundry, telephone calls",
      "Optional adventure activity fees paid directly"
    ],
    images: images,
    hotels: hotels,
    popular: idx % 8 === 0
  };
});;

// Active State Variables
let currentActivePackage = null;
let currentSlideIndex = 0;
let displayedPackagesLimit = 6;
let currentFilter = "all";
let currentSearchQuery = "";
let currentPlaceFilter = "all";

/* --------------------------------------------------------------------------
   2. DOM ELEMENT REFERENCES
   -------------------------------------------------------------------------- */
const navbar = document.getElementById("navbar");
const navLinksList = document.getElementById("nav-links");
const hamburgerMenu = document.getElementById("hamburger-menu");
const mobileMenuOverlay = document.getElementById("mobile-menu");
const mobileMenuCloseBtn = document.getElementById("mobile-menu-close");
const mobileLinks = document.querySelectorAll(".mobile-link");

const packagesGrid = document.getElementById("packages-grid");
const filterTabsContainer = document.getElementById("filter-tabs");
const packagesSearchInput = document.getElementById("packages-search");
const packagesPlaceSelect = document.getElementById("packages-place-select");
const btnLoadMore = document.getElementById("btn-load-more");

const packageModal = document.getElementById("package-modal");
const modalCloseBtn = document.getElementById("modal-close");
const modalSlideshow = document.getElementById("modal-slideshow");
const modalSlideshowDots = document.getElementById("slideshow-dots");
const modalPackageName = document.getElementById("modal-package-name");
const modalPackageLocation = document.getElementById("modal-package-location");
const modalPackageDuration = document.getElementById("modal-package-duration");
const modalPackageCategory = document.getElementById("modal-package-category");
const modalPackagePopular = document.getElementById("modal-package-popular");
const modalPackageDesc = document.getElementById("modal-package-desc");
const modalItineraryTimeline = document.getElementById("modal-itinerary-timeline");
const modalInclusions = document.getElementById("modal-inclusions");
const modalExclusions = document.getElementById("modal-exclusions");
const modalHotels = document.getElementById("modal-hotels");

const calcAdultsInput = document.getElementById("calc-adults");
const calcChildrenInput = document.getElementById("calc-children");
const calcRoomSelect = document.getElementById("calc-room");
const calcTotalPriceOutput = document.getElementById("calc-total-price");
const modalWhatsAppCta = document.getElementById("modal-whatsapp-cta");
const modalDownloadBrochure = document.getElementById("modal-download-brochure");

const modalEnquiryForm = document.getElementById("modal-enquiry-form");
const modalSuccessMsg = document.getElementById("modal-success-msg");

const mainContactForm = document.getElementById("contact-enquiry-form");
const contactSuccessState = document.getElementById("contact-success-state");

const btnBackToTop = document.getElementById("btn-back-to-top");

const testimonialCards = document.querySelectorAll(".testimonial-card");
const testimonialDots = document.querySelectorAll(".slider-dots .dot");

// Lightbox variables
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxCloseBtn = document.getElementById("lightbox-close");
const lightboxPrevBtn = document.getElementById("lightbox-prev");
const lightboxNextBtn = document.getElementById("lightbox-next");

const galleryPhotos = [
  { url: "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=80&w=1200&auto=format&fit=crop", loc: "Kerala Backwaters, India" },
  { url: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?q=80&w=1200&auto=format&fit=crop", loc: "Sun Siyam Vilu Reef, Maldives" },
  { url: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1200&auto=format&fit=crop", loc: "Burj Khalifa Boulevard, Dubai" },
  { url: "https://images.unsplash.com/photo-1598091383021-15ddea10925d?q=80&w=1200&auto=format&fit=crop", loc: "Gulmarg Alpine Meadows, Kashmir" },
  { url: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1200&auto=format&fit=crop", loc: "Pura Lempuyang Temple, Bali" },
  { url: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=1200&auto=format&fit=crop", loc: "Lauterbrunnen Valley, Switzerland" }
];
let currentLightboxIndex = 0;

/* --------------------------------------------------------------------------
   3. STICKY NAVBAR & GLASSMISM & BACK TO TOP SCROLL
   -------------------------------------------------------------------------- */
window.addEventListener("scroll", () => {
  const scrollPos = window.scrollY;
  
  // Sticky Navbar Effect
  if (scrollPos > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }

  // Floating Back to Top Button
  if (scrollPos > 500) {
    btnBackToTop.classList.add("visible");
  } else {
    btnBackToTop.classList.remove("visible");
  }

  // Active link updates based on scroll sections
  updateActiveNavLinkOnScroll();
});

btnBackToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

function updateActiveNavLinkOnScroll() {
  const sections = ["hero", "about", "packages", "categories", "gallery", "contact"];
  let currentSec = "hero";

  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      const top = el.offsetTop - 120;
      if (window.scrollY >= top) {
        currentSec = id;
      }
    }
  });

  const links = document.querySelectorAll(".nav-link");
  links.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${currentSec}`) {
      link.classList.add("active");
    }
  });
}

/* --------------------------------------------------------------------------
   4. MOBILE HAMBURGER MENU ACTIONS
   -------------------------------------------------------------------------- */
hamburgerMenu.addEventListener("click", () => {
  hamburgerMenu.classList.toggle("active");
  mobileMenuOverlay.classList.toggle("active");
  document.body.style.overflow = mobileMenuOverlay.classList.contains("active") ? "hidden" : "";
});

mobileMenuCloseBtn.addEventListener("click", closeMobileMenu);
mobileLinks.forEach(link => link.addEventListener("click", closeMobileMenu));

function closeMobileMenu() {
  hamburgerMenu.classList.remove("active");
  mobileMenuOverlay.classList.remove("active");
  document.body.style.overflow = "";
}

/* --------------------------------------------------------------------------
   5. PACKAGES GRID RENDER & DYNAMIC FILTERS
   -------------------------------------------------------------------------- */
function renderPackages() {
  // Clear Grid
  packagesGrid.innerHTML = "";

  // Apply filters
  let filtered;
  if (REVIEW_PHASE === 1) {
    // Under Review Phase 1, show exactly 3 premium sample packages for styling review
    filtered = PACKAGES_DATABASE.filter(pkg => 
      ["Kerala", "Maldives", "Dubai"].includes(pkg.destination) && pkg.popular
    ).slice(0, 3);
  } else {
    filtered = PACKAGES_DATABASE.filter(pkg => {
      // Subcategory or Category Filter check
      let categoryMatch = false;
      if (currentFilter === "all") {
        categoryMatch = true;
      } else {
        categoryMatch = (pkg.category === currentFilter) || (pkg.subcategories && pkg.subcategories.includes(currentFilter));
      }

      // Search query check
      let searchMatch = false;
      if (!currentSearchQuery) {
        searchMatch = true;
      } else {
        const query = currentSearchQuery.toLowerCase();
        searchMatch = pkg.name.toLowerCase().includes(query) || 
                      pkg.destination.toLowerCase().includes(query) || 
                      pkg.description.toLowerCase().includes(query) ||
                      pkg.tags.location.toLowerCase().includes(query);
      }

      // Place filter check (Kashmir, Kerala, Himachal etc.)
      let placeMatch = false;
      if (currentPlaceFilter === "all") {
        placeMatch = true;
      } else {
        placeMatch = pkg.destination.toLowerCase() === currentPlaceFilter.toLowerCase();
      }

      return categoryMatch && searchMatch && placeMatch;
    });
  }

  // Limit checks for dynamic dynamic lists
  const paginated = filtered.slice(0, displayedPackagesLimit);
  
  if (paginated.length === 0) {
    packagesGrid.innerHTML = `
      <div class="no-packages-found" style="grid-column: 1/-1; text-align:center; padding: 60px 0;">
        <svg viewBox="0 0 24 24" width="48" height="48" style="color:var(--accent); margin-bottom: 15px;"><path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
        <h4 style="font-family:var(--font-sans); font-size:1.25rem; font-weight:600; color:var(--primary); margin-bottom:8px;">No Bespoke Experiences Found</h4>
        <p style="font-weight:300; font-size:0.95rem; color:#666;">Refine your filters or search query to explore other curated options.</p>
      </div>
    `;
    btnLoadMore.style.display = "none";
    return;
  }

  // Render cards
  paginated.forEach(pkg => {
    const card = document.createElement("div");
    card.className = "package-card fade-in animated";
    
    // Check if popular
    const popularBadge = pkg.popular ? `<span class="package-badge-popular">Bestseller</span>` : '';
    const formattedPrice = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(pkg.basePrice);

    card.innerHTML = `
      <div class="package-img-wrapper">
        <img src="${pkg.images[0]}" alt="${pkg.name}" class="package-img" loading="lazy">
        <span class="package-badge-category">${pkg.category}</span>
        ${popularBadge}
      </div>
      <div class="package-body">
        <h3 class="package-card-title">${pkg.name}</h3>
        <p class="package-desc">${pkg.description}</p>
        
        <div class="package-tags-row">
          <div class="package-tag-item">
            <svg class="package-tag-icon" viewBox="0 0 24 24" width="14" height="14"><path fill="currentColor" d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z"/></svg>
            <span>${pkg.tags.location}</span>
          </div>
          <div class="package-tag-item">
            <svg class="package-tag-icon" viewBox="0 0 24 24" width="14" height="14"><path fill="currentColor" d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"/></svg>
            <span>${pkg.durationText}</span>
          </div>
          <div class="package-tag-item">
            <svg class="package-tag-icon" viewBox="0 0 24 24" width="14" height="14"><path fill="currentColor" d="M7 13c1.66 0 3-1.34 3-3S8.66 7 7 7s-3 1.34-3 3 1.34 3 3 3zm12-6h-8v7H3V5H1v15h2v-3h18v3h2v-9c0-2.21-1.79-4-4-4z"/></svg>
            <span>${pkg.tags.stay}</span>
          </div>
          <div class="package-tag-item">
            <svg class="package-tag-icon" viewBox="0 0 24 24" width="14" height="14"><path fill="currentColor" d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8h2V2h-4.5c0 2.21 1.79 4 4 4z"/></svg>
            <span>${pkg.tags.meals}</span>
          </div>
        </div>

        <div class="package-price-row">
          <span class="price-label">Starting From</span>
          <span class="price-value">${formattedPrice}</span>
        </div>

        <div class="package-actions">
          <button class="btn btn-primary btn-pill btn-card-explore" onclick="openPackageExplorer('${pkg.id}')">Explore Journey</button>
          <button class="btn btn-download-ghost btn-pill btn-card-download" onclick="downloadBrochureClick('${pkg.id}')">
            <svg viewBox="0 0 24 24" width="16" height="16"><path fill="currentColor" d="M19.35 10.04A7.49 7.49 0 0 0 12 4C9.11 4 6.6 5.64 5.35 8.04A5.994 5.994 0 0 0 0 14c0 3.31 2.69 6 6 6h13c2.76 0 5-2.24 5-5 0-2.64-2.05-4.78-4.65-4.96zM17 13l-5 5-5-5h3V9h4v4h3z"/></svg>
          </button>
        </div>
      </div>
    `;
    packagesGrid.appendChild(card);
  });

  // Toggle dynamic load more / view less
  if (filtered.length > 6) {
    btnLoadMore.style.display = "inline-flex";
    if (displayedPackagesLimit >= filtered.length) {
      btnLoadMore.innerText = "View Less";
    } else {
      btnLoadMore.innerText = "View All Packages";
    }
  } else {
    btnLoadMore.style.display = "none";
  }
}

// Active Filter Selectors
filterTabsContainer.addEventListener("click", (e) => {
  if (e.target.classList.contains("filter-btn")) {
    if (REVIEW_PHASE === 1) {
      showToast("Interactive category filters will be unlocked in Review 2.");
      return;
    }
    document.querySelectorAll(".filter-btn").forEach(btn => btn.classList.remove("active"));
    e.target.classList.add("active");
    
    currentFilter = e.target.getAttribute("data-filter");
    displayedPackagesLimit = 6; // Reset view limits on filter transitions
    renderPackages();
  }
});

// Search input bindings
packagesSearchInput.addEventListener("input", (e) => {
  if (REVIEW_PHASE === 1) {
    packagesSearchInput.value = "";
    showToast("Bespoke package search index will be unlocked in Review 2.");
    return;
  }
  currentSearchQuery = e.target.value;
  displayedPackagesLimit = 6; // Reset limits on search key triggers
  renderPackages();
});

// Load More / View Less actions
btnLoadMore.addEventListener("click", () => {
  if (REVIEW_PHASE === 1) {
    showToast("Extended catalog queries will be unlocked in Review 2.");
    return;
  }
  if (btnLoadMore.innerText.trim().toLowerCase() === "view less") {
    displayedPackagesLimit = 6;
    renderPackages();
    robustSmoothScroll("packages");
  } else {
    displayedPackagesLimit = PACKAGES_DATABASE.length; // Show all 95 representational packages
    renderPackages();
  }
});

/* --------------------------------------------------------------------------
   6. INTERACTIVE CONCIERGE PRICING CALCULATOR & MODAL
   -------------------------------------------------------------------------- */
function openPackageExplorer(packageId) {
  if (REVIEW_PHASE === 1) {
    showToast("Interactive Journey Explorer and Live Quote Calculator will be integrated in Phase 2.");
    return;
  }
  const pkg = PACKAGES_DATABASE.find(p => p.id === packageId);
  if (!pkg) return;

  currentActivePackage = pkg;
  
  // Set modal core information
  modalPackageName.innerText = pkg.name;
  modalPackageLocation.innerText = pkg.tags.location;
  modalPackageDuration.innerText = pkg.durationText;
  modalPackageCategory.innerText = pkg.category.toUpperCase();
  modalPackageDesc.innerText = pkg.description;

  if (pkg.popular) {
    modalPackagePopular.style.display = "inline-block";
  } else {
    modalPackagePopular.style.display = "none";
  }

  // Populate dynamic slideshow
  modalSlideshow.innerHTML = "";
  modalSlideshowDots.innerHTML = "";
  pkg.images.forEach((img, i) => {
    const slide = document.createElement("img");
    slide.src = img;
    slide.alt = `${pkg.name} view ${i+1}`;
    slide.className = i === 0 ? "modal-slide-img active" : "modal-slide-img";
    modalSlideshow.appendChild(slide);

    const dot = document.createElement("span");
    dot.className = i === 0 ? "slideshow-dot active" : "slideshow-dot";
    dot.setAttribute("onclick", `setModalActiveSlide(${i})`);
    modalSlideshowDots.appendChild(dot);
  });
  currentSlideIndex = 0;
  startModalSlideshowAutoPlay();

  // Populate Day-by-Day itinerary timeline
  modalItineraryTimeline.innerHTML = "";
  pkg.itinerary.forEach(item => {
    const step = document.createElement("div");
    step.className = "timeline-step";
    step.innerHTML = `
      <div class="timeline-dot"></div>
      <span class="timeline-day">Day ${item.day}</span>
      <h4 class="timeline-title">${item.title}</h4>
      <p class="timeline-desc">${item.desc}</p>
    `;
    modalItineraryTimeline.appendChild(step);
  });

  // Populate Inclusions list
  modalInclusions.innerHTML = "";
  pkg.inclusions.forEach(inc => {
    const li = document.createElement("li");
    li.className = "inc-item";
    li.innerHTML = `
      <svg class="check-icon" viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
      <span>${inc}</span>
    `;
    modalInclusions.appendChild(li);
  });

  // Populate Exclusions list
  modalExclusions.innerHTML = "";
  pkg.exclusions.forEach(exc => {
    const li = document.createElement("li");
    li.className = "exc-item";
    li.innerHTML = `
      <svg class="cross-icon" viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
      <span>${exc}</span>
    `;
    modalExclusions.appendChild(li);
  });

  // Populate Hotels list
  modalHotels.innerHTML = "";
  pkg.hotels.forEach(h => {
    const card = document.createElement("div");
    card.className = "hotel-card";
    card.innerHTML = `
      <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=300&auto=format&fit=crop" class="hotel-img" alt="${h.name}">
      <div class="hotel-info">
        <h4 class="hotel-name">${h.name}</h4>
        <div class="hotel-stars" style="color:var(--accent);">${h.stars}</div>
        <span class="hotel-loc">${h.loc}</span>
      </div>
    `;
    modalHotels.appendChild(card);
  });

  // Reset Steppers & Room options inside modal
  calcAdultsInput.value = 2;
  calcChildrenInput.value = 0;
  calcRoomSelect.value = "standard";

  // Re-calculate dynamic rates
  updateLiveQuote();

  // Reset form success layouts
  modalEnquiryForm.style.display = "flex";
  modalSuccessMsg.style.display = "none";
  modalEnquiryForm.reset();

  // Open modal drawer
  packageModal.classList.add("active");
  document.body.style.overflow = "hidden";
}

// Stepper calculations
function adjustStepper(inputId, delta) {
  const input = document.getElementById(inputId);
  const min = parseInt(input.getAttribute("min"));
  const max = parseInt(input.getAttribute("max"));
  let val = parseInt(input.value) + delta;

  if (val >= min && val <= max) {
    input.value = val;
    updateLiveQuote();
  }
}

// Pricing formula calculations
function updateLiveQuote() {
  if (!currentActivePackage) return;

  const adults = parseInt(calcAdultsInput.value) || 1;
  const children = parseInt(calcChildrenInput.value) || 0;
  const roomCategory = calcRoomSelect.value;

  // Real-time bespoke calculator formulas
  let ratePerAdult = currentActivePackage.basePrice;
  let ratePerChild = currentActivePackage.basePrice * 0.55; // Kids get 45% discount

  // Room type rate scaling multipliers
  let roomMultiplier = 1.0;
  if (roomCategory === "deluxe") {
    roomMultiplier = 1.35; // 35% premium for 4-star stays & breakfasts
  } else if (roomCategory === "premium") {
    roomMultiplier = 1.85; // 85% premium for ultra luxury 5-star & all meals
  }

  // Multiply sum totals
  let baseTotal = (ratePerAdult * adults) + (ratePerChild * children);
  let finalCalculatedQuote = Math.round(baseTotal * roomMultiplier);

  // Format currency dynamically with comma markers
  const formattedQuote = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(finalCalculatedQuote);
  
  // Smoothly update output markup
  calcTotalPriceOutput.innerText = formattedQuote;

  // Set WhatsApp API Dynamic URL parameters for instant bookings
  const message = `Hello Henry Holidays! I'd like to enquire about your signature journey: ${currentActivePackage.name}. Here are my custom configuration highlights:\n- Adults: ${adults}\n- Children: ${children}\n- Room Level: ${roomCategory.toUpperCase()}\n- Live Quote Estimate: ${formattedQuote}. Please refine this and let's plan my trip!`;
  modalWhatsAppCta.href = `https://wa.me/917337496600?text=${encodeURIComponent(message)}`;
}

// Slide controls within modal explorer
function setModalActiveSlide(index) {
  const slides = document.querySelectorAll(".modal-slide-img");
  const dots = document.querySelectorAll(".slideshow-dot");
  if (slides.length === 0) return;

  slides.forEach(s => s.classList.remove("active"));
  dots.forEach(d => d.classList.remove("active"));

  currentSlideIndex = index;
  slides[currentSlideIndex].classList.add("active");
  dots[currentSlideIndex].classList.add("active");
}

let slideshowTimer = null;
function startModalSlideshowAutoPlay() {
  if (slideshowTimer) clearInterval(slideshowTimer);
  slideshowTimer = setInterval(() => {
    const slides = document.querySelectorAll(".modal-slide-img");
    if (slides.length <= 1) return;
    let nextIdx = (currentSlideIndex + 1) % slides.length;
    setModalActiveSlide(nextIdx);
  }, 4000);
}

// Modal closing hooks
modalCloseBtn.addEventListener("click", closeExplorerModal);
packageModal.addEventListener("click", (e) => {
  if (e.target === packageModal) closeExplorerModal();
});

function closeExplorerModal() {
  packageModal.classList.remove("active");
  document.body.style.overflow = "";
  if (slideshowTimer) clearInterval(slideshowTimer);
}

function generateBrochureFile(pkg) {
  const formattedPrice = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(pkg.basePrice);
  
  const printWindow = window.open("", "_blank");
  if (!printWindow) {
    alert("Please allow popups to save the bespoke PDF brochure.");
    return;
  }

  const printHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${pkg.name} - Bespoke Travel Brochure</title>
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;700&family=Playfair+Display:ital,wght@0,400..900;1,400..900&display=swap" rel="stylesheet">
  <style>
    @media print {
      @page {
        size: A4;
        margin: 15mm;
      }
      body {
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
        background: #ffffff !important;
      }
      .no-print {
        display: none !important;
      }
      .brochure-container {
        box-shadow: none !important;
        padding: 0 !important;
        background: #ffffff !important;
        border-radius: 0 !important;
      }
    }
    body {
      font-family: 'DM Sans', sans-serif;
      color: #1c1c1c;
      background: #F5F0E8;
      margin: 0;
      padding: 30px;
    }
    .no-print {
      text-align: center;
      margin-bottom: 20px;
    }
    .btn-print {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background: #0D3320;
      color: #ffffff;
      border: none;
      padding: 12px 32px;
      font-family: 'DM Sans', sans-serif;
      font-size: 0.95rem;
      font-weight: 700;
      border-radius: 50px;
      cursor: pointer;
      box-shadow: 0 4px 15px rgba(13,51,32,0.2);
      transition: background 0.2s, transform 0.15s;
      outline: none;
    }
    .btn-print:hover {
      background: #C9A84C;
      transform: translateY(-1px);
    }
    .brochure-container {
      max-width: 800px;
      margin: 0 auto;
      background: #ffffff;
      padding: 50px;
      border-radius: 12px;
      box-shadow: 0 10px 40px rgba(0,0,0,0.06);
      border-top: 10px solid #0D3320;
      position: relative;
    }
    .header {
      text-align: center;
      border-bottom: 2px solid #F5F0E8;
      padding-bottom: 25px;
      margin-bottom: 30px;
    }
    .agency-title {
      font-family: 'Playfair Display', serif;
      font-size: 2.2rem;
      color: #0D3320;
      margin: 0;
      font-weight: 800;
      letter-spacing: 1px;
    }
    .agency-tagline {
      font-size: 0.85rem;
      color: #C9A84C;
      text-transform: uppercase;
      letter-spacing: 2px;
      margin-top: 5px;
      font-weight: 500;
    }
    .brochure-title {
      font-family: 'Playfair Display', serif;
      font-size: 1.6rem;
      color: #0D3320;
      margin-top: 15px;
      margin-bottom: 8px;
      font-weight: 700;
    }
    .meta-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 15px;
      background: #F5F0E8;
      padding: 20px;
      border-radius: 8px;
      margin-bottom: 30px;
      border-left: 4px solid #C9A84C;
    }
    .meta-item {
      font-size: 0.95rem;
    }
    .meta-label {
      font-weight: 700;
      color: #0D3320;
      text-transform: uppercase;
      font-size: 0.75rem;
      letter-spacing: 1px;
      display: block;
      margin-bottom: 2px;
    }
    .meta-value {
      color: #1c1c1c;
      font-size: 1rem;
      font-weight: 500;
    }
    .section-heading {
      font-family: 'Playfair Display', serif;
      font-size: 1.3rem;
      color: #0D3320;
      border-bottom: 1.5px solid #0D3320;
      padding-bottom: 6px;
      margin-top: 35px;
      margin-bottom: 15px;
      font-weight: 700;
    }
    .timeline {
      position: relative;
      padding-left: 20px;
      border-left: 2px solid #F5F0E8;
      margin-left: 10px;
    }
    .timeline-step {
      position: relative;
      margin-bottom: 25px;
    }
    .timeline-step::before {
      content: '';
      position: absolute;
      left: -27px;
      top: 5px;
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: #C9A84C;
      border: 2px solid #ffffff;
    }
    .day-title {
      font-weight: 700;
      color: #0D3320;
      margin: 0 0 5px 0;
      font-size: 1rem;
    }
    .day-desc {
      margin: 0;
      font-size: 0.9rem;
      line-height: 1.5;
      color: #555;
      font-weight: 300;
    }
    .inc-exc-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 25px;
      margin-bottom: 30px;
    }
    ul {
      padding-left: 20px;
      margin: 0;
    }
    li {
      font-size: 0.9rem;
      line-height: 1.5;
      margin-bottom: 6px;
      color: #444;
    }
    .inclusion-item {
      list-style-type: none;
      position: relative;
    }
    .inclusion-item::before {
      content: '✓';
      position: absolute;
      left: -20px;
      color: #0D3320;
      font-weight: bold;
    }
    .exclusion-item {
      list-style-type: none;
      position: relative;
    }
    .exclusion-item::before {
      content: '×';
      position: absolute;
      left: -20px;
      color: #c94c4c;
      font-weight: bold;
      font-size: 1.1rem;
    }
    .hotel-card {
      border: 1px solid #F5F0E8;
      padding: 12px 15px;
      border-radius: 6px;
      margin-bottom: 12px;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .hotel-name {
      font-weight: 600;
      color: #0D3320;
      margin: 0 0 2px 0;
      font-size: 0.95rem;
    }
    .hotel-loc {
      font-size: 0.8rem;
      color: #666;
    }
    .hotel-stars {
      color: #C9A84C;
      font-size: 0.85rem;
    }
    .footer {
      margin-top: 40px;
      border-top: 1px solid #F5F0E8;
      padding-top: 25px;
      text-align: center;
      font-size: 0.85rem;
      color: #666;
      line-height: 1.5;
    }
  </style>
</head>
<body>
  <div class="no-print">
    <button class="btn-print" onclick="window.print();">Save or Print as PDF</button>
  </div>
  <div class="brochure-container">
    <div class="header">
      <h1 class="agency-title">HENRY HOLIDAYS</h1>
      <div class="agency-tagline">Crafting bespoke travel experiences since 2010</div>
      
      <h2 class="brochure-title">${pkg.name}</h2>
      <div style="font-size: 1rem; color: #666; font-style: italic;">Bespoke Travel Brochure</div>
    </div>

    <div class="meta-grid">
      <div class="meta-item">
        <span class="meta-label">Destination</span>
        <span class="meta-value">${pkg.tags.location}</span>
      </div>
      <div class="meta-item">
        <span class="meta-label">Duration</span>
        <span class="meta-value">${pkg.durationText} (${pkg.durationDays} Days / ${pkg.durationDays - 1} Nights)</span>
      </div>
      <div class="meta-item">
        <span class="meta-label">Starting Price</span>
        <span class="meta-value" style="color: #0D3320; font-weight: 700;">${formattedPrice} per person</span>
      </div>
      <div class="meta-item">
        <span class="meta-label">Board Level</span>
        <span class="meta-value">${pkg.tags.meals}</span>
      </div>
    </div>

    <div class="section-heading">Day-by-Day Itinerary</div>
    <div class="timeline">
      ${pkg.itinerary.map(item => `
        <div class="timeline-step">
          <h4 class="day-title">Day ${item.day}: ${item.title}</h4>
          <p class="day-desc">${item.desc}</p>
        </div>
      `).join('')}
    </div>

    <div class="section-heading">Inclusions & Exclusions</div>
    <div class="inc-exc-grid">
      <div>
        <h4 style="color:#0D3320; margin-top:0; font-size:0.95rem;">What's Included</h4>
        <ul style="padding-left:15px;">
          ${pkg.inclusions.map(inc => `<li class="inclusion-item">${inc}</li>`).join('')}
        </ul>
      </div>
      <div>
        <h4 style="color:#c94c4c; margin-top:0; font-size:0.95rem;">What's Excluded</h4>
        <ul style="padding-left:15px;">
          ${pkg.exclusions.map(exc => `<li class="exclusion-item">${exc}</li>`).join('')}
        </ul>
      </div>
    </div>

    <div class="section-heading">Signature Vetted Stays</div>
    <div>
      ${pkg.hotels.map(h => `
        <div class="hotel-card">
          <div>
            <h5 class="hotel-name">${h.name}</h5>
            <span class="hotel-loc">${h.loc}</span>
          </div>
          <div class="hotel-stars">${h.stars}</div>
        </div>
      `).join('')}
    </div>

    <div class="footer">
      <p>This itinerary is a curated representational model designed for custom concierge refinement by Henry Holidays.</p>
      <p style="font-weight:700; color:#0D3320; margin: 10px 0 5px 0;">Contact Benjamin to Plan / Refine Your Journey</p>
      <p>Email: benjamin@henryholidays.in | Call / WhatsApp: +91 7337496600</p>
    </div>
  </div>
  
  <script>
    window.onload = function() {
      setTimeout(function() {
        window.print();
      }, 350);
    };
  </script>
</body>
</html>
  `;

  printWindow.document.open();
  printWindow.document.write(printHtml);
  printWindow.document.close();
}

function downloadBrochureClick(packageId) {
  if (REVIEW_PHASE === 1 || REVIEW_PHASE === 2) {
    showToast("Bespoke PDF Brochure Generation will be integrated in Phase 3.");
    return;
  }
  const pkg = PACKAGES_DATABASE.find(p => p.id === packageId);
  if (!pkg) return;
  generateBrochureFile(pkg);
}

modalDownloadBrochure.addEventListener("click", () => {
  if (REVIEW_PHASE === 1 || REVIEW_PHASE === 2) {
    showToast("Bespoke PDF Brochure Generation will be integrated in Phase 3.");
    return;
  }
  if (currentActivePackage) {
    generateBrochureFile(currentActivePackage);
  }
});

/* --------------------------------------------------------------------------
   7. MODAL & CONTACT ENQUIRY FORMS SUBMISSION LOGICS
   -------------------------------------------------------------------------- */
modalEnquiryForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (REVIEW_PHASE === 1 || REVIEW_PHASE === 2) {
    showToast("Interactive enquiry submissions and automated concierge routing will be unlocked in Review 3.");
    return;
  }
  
  // Custom interactive animations to simulate live bookings
  const submitBtn = modalEnquiryForm.querySelector('button[type="submit"]');
  const oldText = submitBtn.innerText;
  submitBtn.disabled = true;
  submitBtn.innerText = "Transmitting to Benjamin...";

  setTimeout(() => {
    // Show success details
    modalEnquiryForm.style.display = "none";
    modalSuccessMsg.style.display = "block";
    submitBtn.disabled = false;
    submitBtn.innerText = oldText;
  }, 1500);
});

mainContactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  if (REVIEW_PHASE === 1 || REVIEW_PHASE === 2) {
    showToast("Interactive enquiry submissions and automated concierge routing will be unlocked in Review 3.");
    return;
  }

  const submitBtn = document.getElementById("contact-submit-btn");
  const oldText = submitBtn.innerText;
  submitBtn.disabled = true;
  submitBtn.innerText = "Connecting secure concierge channels...";

  setTimeout(() => {
    // Transition to success layouts
    mainContactForm.style.display = "none";
    contactSuccessState.style.display = "flex";
    submitBtn.disabled = false;
    submitBtn.innerText = oldText;
  }, 1800);
});

function resetContactForm() {
  mainContactForm.reset();
  mainContactForm.style.display = "flex";
  contactSuccessState.style.display = "none";
}

/* --------------------------------------------------------------------------
   8. TESTIMONIALS SLIDER AUTO-PLAY & DOT CLICKS
   -------------------------------------------------------------------------- */
let activeTestimonialIdx = 0;
let testimonialTimer = null;

function showTestimonial(index) {
  testimonialCards.forEach(card => card.classList.remove("active"));
  testimonialDots.forEach(dot => dot.classList.remove("active"));

  activeTestimonialIdx = index;
  testimonialCards[activeTestimonialIdx].classList.add("active");
  testimonialDots[activeTestimonialIdx].classList.add("active");
}

function currentSlide(index) {
  showTestimonial(index);
  resetTestimonialTimer();
}

function startTestimonialAutoPlay() {
  testimonialTimer = setInterval(() => {
    let nextIdx = (activeTestimonialIdx + 1) % testimonialCards.length;
    showTestimonial(nextIdx);
  }, 6000);
}

function resetTestimonialTimer() {
  if (testimonialTimer) {
    clearInterval(testimonialTimer);
    startTestimonialAutoPlay();
  }
}

/* --------------------------------------------------------------------------
   9. GALLERY FULLSCREEN LIGHTBOX & NAVIGATION
   -------------------------------------------------------------------------- */
function openLightbox(index) {
  currentLightboxIndex = index;
  const photo = galleryPhotos[currentLightboxIndex];
  
  lightboxImage.src = photo.url;
  lightboxCaption.innerText = photo.loc;
  
  lightbox.classList.add("active");
  document.body.style.overflow = "hidden";
}

lightboxCloseBtn.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox || e.target.classList.contains("lightbox-content")) {
    closeLightbox();
  }
});

lightboxPrevBtn.addEventListener("click", () => {
  currentLightboxIndex = (currentLightboxIndex - 1 + galleryPhotos.length) % galleryPhotos.length;
  updateLightboxImage();
});

lightboxNextBtn.addEventListener("click", () => {
  currentLightboxIndex = (currentLightboxIndex + 1) % galleryPhotos.length;
  updateLightboxImage();
});

function updateLightboxImage() {
  const photo = galleryPhotos[currentLightboxIndex];
  // Smoothly fade image
  lightboxImage.style.opacity = 0;
  setTimeout(() => {
    lightboxImage.src = photo.url;
    lightboxCaption.innerText = photo.loc;
    lightboxImage.style.opacity = 1;
  }, 200);
}

function closeLightbox() {
  lightbox.classList.remove("active");
  document.body.style.overflow = "";
}

function triggerFullGallery() {
  openLightbox(0);
}

// Keyboards bindings for lightbox
document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("active")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") lightboxPrevBtn.click();
  if (e.key === "ArrowRight") lightboxNextBtn.click();
});

function robustSmoothScroll(targetId) {
  const el = document.getElementById(targetId);
  if (el) {
    const offset = 95; // Account for the sticky navbar height beautifully!
    const bodyRect = document.body.getBoundingClientRect().top;
    const elementRect = el.getBoundingClientRect().top;
    const elementPosition = elementRect - bodyRect;
    const offsetPosition = elementPosition - offset;

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth"
    });
  }
}

/* --------------------------------------------------------------------------
   10. INTERSECTION OBSERVER FOR SCROLL ANIMATIONS & DYNAMIC STAT COUNTERS
   -------------------------------------------------------------------------- */
function initializeApp() {
  // Initial packages load
  renderPackages();

  // Testimonial init
  startTestimonialAutoPlay();

  // Core scroll animated elements
  const animatedElements = document.querySelectorAll(".fade-in, .fade-in-up, .reveal-left, .reveal-right");
  
  const scrollObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animated");
        observer.unobserve(entry.target); // Trigger only once for flawless feel
      }
    });
  }, { threshold: 0.12 });

  animatedElements.forEach(el => scrollObserver.observe(el));

  // Dynamic animated numbers (Stats Counters)
  const statNumbers = document.querySelectorAll(".trust-number, .counter-num");
  
  if (REVIEW_PHASE === 1) {
    // Render target numbers immediately
    statNumbers.forEach(num => {
      const targetVal = parseInt(num.getAttribute("data-target")) || 0;
      num.innerText = targetVal.toLocaleString('en-IN');
    });
  } else {
    const statsObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = entry.target;
          const targetVal = parseInt(target.getAttribute("data-target")) || 0;
          animateNumberCounter(target, targetVal);
          observer.unobserve(target); // Trigger once
        }
      });
    }, { threshold: 0.8 });

    statNumbers.forEach(num => statsObserver.observe(num));
  }

  // Experience cards click/toggle handler (Bug 4)
  const categoryCards = document.querySelectorAll(".category-card");
  categoryCards.forEach(card => {
    card.addEventListener("click", () => {
      if (REVIEW_PHASE === 1) {
        robustSmoothScroll("packages");
        showToast("Interactive category filters will be unlocked in Review 2.");
        return;
      }
      const titleText = card.querySelector(".cat-card-title").innerText.toLowerCase();
      let filter = "all";

      if (titleText.includes("romantic")) filter = "honeymoon";
      else if (titleText.includes("family")) filter = "family";
      else if (titleText.includes("adventure")) filter = "adventure";
      else if (titleText.includes("spiritual")) filter = "spiritual";
      else if (titleText.includes("corporate")) filter = "all";
      else if (titleText.includes("international")) filter = "international";

      // Set the active filter state
      currentFilter = filter;
      displayedPackagesLimit = PACKAGES_DATABASE.length; // Ensure all are visible

      // Update active state on the filter buttons
      document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.remove("active");
        if (btn.getAttribute("data-filter") === filter) {
          btn.classList.add("active");
        }
      });

      // Re-render packages grid
      renderPackages();

      // Smooth scroll to packages section
      robustSmoothScroll("packages");
    });
  });

  // Gallery items and View Full Gallery button click listeners (Bug 5)
  const masonryItems = document.querySelectorAll(".masonry-item");
  masonryItems.forEach((item, index) => {
    item.onclick = null; // Clear inline handler to prevent double execution
    item.addEventListener("click", () => {
      openLightbox(index);
    });
  });

  const btnFullGallery = document.querySelector('.gallery-footer button');
  if (btnFullGallery) {
    btnFullGallery.onclick = null; // Clear inline handler to prevent double execution
    btnFullGallery.addEventListener("click", () => {
      openLightbox(0);
    });
  }

  // Clickable Destination Tiles (Wanderlust Inspirations)
  const destinationTiles = document.querySelectorAll(".destination-tile");
  destinationTiles.forEach(tile => {
    tile.addEventListener("click", () => {
      if (REVIEW_PHASE === 1) {
        robustSmoothScroll("packages");
        showToast("Bespoke package search index will be unlocked in Review 2.");
        return;
      }
      const nameEl = tile.querySelector(".dest-tile-name");
      if (!nameEl) return;
      const destination = nameEl.innerText.trim();
      
      // Set active filter state to "all" and search query to that destination
      currentFilter = "all";
      currentSearchQuery = destination;
      currentPlaceFilter = "all"; // Reset select dropdown
      displayedPackagesLimit = PACKAGES_DATABASE.length; // Ensure all are loaded
      
      // Reset filter tabs to active "All Packages" button
      document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.remove("active");
        if (btn.getAttribute("data-filter") === "all") {
          btn.classList.add("active");
        }
      });
      
      // Update search bar input value visual state
      if (packagesSearchInput) {
        packagesSearchInput.value = destination;
      }

      // Update place select filter visual state
      if (packagesPlaceSelect) {
        packagesPlaceSelect.value = "all";
      }
      
      // Re-render packages grid
      renderPackages();
      
      // Smooth scroll to packages section
      robustSmoothScroll("packages");
    });
  });

  // Clickable Destinations Links in About section (e.g. Kerala and Dubai)
  const aboutLinks = document.querySelectorAll(".about-destination-link");
  aboutLinks.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      if (REVIEW_PHASE === 1) {
        robustSmoothScroll("packages");
        showToast("Bespoke package search index will be unlocked in Review 2.");
        return;
      }
      const destination = link.getAttribute("data-destination");
      
      // Set active filter state to "all" and search query to that destination
      currentFilter = "all";
      currentSearchQuery = destination;
      currentPlaceFilter = "all"; // Reset select dropdown
      displayedPackagesLimit = PACKAGES_DATABASE.length; // Ensure all are loaded
      
      // Reset filter tabs to active "All Packages" button
      document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.remove("active");
        if (btn.getAttribute("data-filter") === "all") {
          btn.classList.add("active");
        }
      });
      
      // Update search bar input value visual state
      if (packagesSearchInput) {
        packagesSearchInput.value = destination;
      }

      // Update place select filter visual state
      if (packagesPlaceSelect) {
        packagesPlaceSelect.value = "all";
      }
      
      // Re-render packages grid
      renderPackages();
      
      // Smooth scroll to packages section
      robustSmoothScroll("packages");
    });
  });

  // Clickable Statistical counter cards in About Section
  const statCounterBoxes = document.querySelectorAll(".stat-counter-box");
  statCounterBoxes.forEach(box => {
    box.addEventListener("click", () => {
      if (REVIEW_PHASE === 1) {
        robustSmoothScroll("packages");
        showToast("Catalog filtering will be unlocked in Review 2.");
        return;
      }
      // Clear filters/searches so they can see all 98 packages
      currentFilter = "all";
      currentSearchQuery = "";
      currentPlaceFilter = "all";
      displayedPackagesLimit = PACKAGES_DATABASE.length; // Show all representational packages
      
      // Reset search bar input value visual state
      if (packagesSearchInput) {
        packagesSearchInput.value = "";
      }

      // Reset place select filter visual state
      if (packagesPlaceSelect) {
        packagesPlaceSelect.value = "all";
      }
      
      // Reset filter tabs to active "All Packages" button
      document.querySelectorAll(".filter-btn").forEach(btn => {
        btn.classList.remove("active");
        if (btn.getAttribute("data-filter") === "all") {
          btn.classList.add("active");
        }
      });
      
      // Re-render packages grid
      renderPackages();

      // Smooth scroll to packages section
      robustSmoothScroll("packages");
    });
  });

  // Wiring up dynamic Place Select dropdown element change listener
  if (packagesPlaceSelect) {
    packagesPlaceSelect.addEventListener("change", (e) => {
      if (REVIEW_PHASE === 1) {
        packagesPlaceSelect.value = "all";
        showToast("Interactive destination filters will be unlocked in Review 2.");
        return;
      }
      currentPlaceFilter = e.target.value;
      currentSearchQuery = ""; // Reset manual query when filtering by place dropdown
      
      // Reset search bar input value visual state
      if (packagesSearchInput) {
        packagesSearchInput.value = "";
      }

      displayedPackagesLimit = 6; // Reset view limits on place dropdown changes
      
      // Re-render packages grid
      renderPackages();
    });
  }
}

// Robust multi-environment page initialization execution
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeApp);
} else {
  initializeApp();
}

function animateNumberCounter(element, targetValue) {
  let startValue = 0;
  let duration = 2000; // 2 seconds animation span
  let startTime = null;

  function step(timestamp) {
    if (!startTime) startTime = timestamp;
    const progress = Math.min((timestamp - startTime) / duration, 1);
    const calculatedValue = Math.floor(progress * targetValue);
    
    // Add comma separators for large statistics like 1,000+
    element.innerText = calculatedValue.toLocaleString('en-IN');

    if (progress < 1) {
      window.requestAnimationFrame(step);
    } else {
      element.innerText = targetValue.toLocaleString('en-IN');
    }
  }

  window.requestAnimationFrame(step);
}

// Stepper value change listener hooks
calcAdultsInput.addEventListener("change", updateLiveQuote);
calcChildrenInput.addEventListener("change", updateLiveQuote);
calcRoomSelect.addEventListener("change", updateLiveQuote);

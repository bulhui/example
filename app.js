// ==========================================================================
// K-SOUL MATCHER - APPLICATION LOGIC
// ==========================================================================

// 1. Data Structures
const PERSONA_IMAGES = {
  THE_ROYAL_MYSTIC: "assets/hero_royal.jpg",
  THE_HANOK_CHILLER: "assets/hero_flaneur.jpg",
  THE_NEO_SEOUL_HIPSTER: "assets/hero_seoulite.jpg",
  THE_STREET_FOODIE: "assets/hero_foodie.jpg"
};

const DYNAMIC_SPOTS = {
  "AA": {
    spotName: "Seongsu Cafe Street",
    hook: "How Seongsu's raw metal mills transformed into Seoul's hot highball bars.",
    query: "성수동 카페거리",
    btnText: "📍 Open Seongsu Cafe Street in Google Maps"
  },
  "AB": {
    spotName: "Seoul Forest Cafe Street",
    hook: "The green matcha sanctuary hidden right in the middle of Seongsu's concrete maze.",
    query: "서울숲 카페거리",
    btnText: "📍 Open Seoul Forest in Google Maps"
  },
  "BA": {
    spotName: "Seochon Food Street",
    hook: "Paying with physical bronze brass coins for hot oil tteokbokki in Seochon.",
    query: "서촌 세종마을 음식문화거리",
    btnText: "📍 Open Seochon Food Street in Google Maps"
  },
  "BB": {
    spotName: "Bukchon Hanok Village",
    hook: "A deep zen escape inside a private 130-year-old traditional Hanok structure.",
    query: "북촌 한옥마을",
    btnText: "📍 Open Bukchon Hanok Village in Google Maps"
  }
};

const questions = [
  {
    id: 1,
    title: "Where is your ideal night spent?",
    subtitle: "Select the space that matches your heart's wavelength.",
    choices: [
      {
        title: "Seongsu Rooftop Bar",
        desc: "Sip highball drinks amidst glowing neon signs and concrete industrial beams.",
        image: "images/q1_seongsu.jpg",
        badge: "SEONGSU VIBE",
        scores: { street_foodie: 1, neo_seoul_hipster: 2, hanok_chiller: 0, royal_mystic: 0 },
        vibeStats: { tradition: 10, trend: 90, chill: 30 }
      },
      {
        title: "Seochon Hanok Cafe",
        desc: "Rest under curved rafters in a quiet, rain-scented traditional courtyard.",
        image: "images/q1_hanok.jpg",
        badge: "SEOCHON VIBE",
        scores: { street_foodie: 0, neo_seoul_hipster: 0, hanok_chiller: 2, royal_mystic: 1 },
        vibeStats: { tradition: 90, trend: 20, chill: 80 }
      }
    ]
  },
  {
    id: 2,
    title: "What flavor fuels your soul?",
    subtitle: "A taste that defines your visual style.",
    choices: [
      {
        title: "Spicy Street Tteokbokki",
        desc: "Intense, hot, sweet red sauce enjoyed on a busy midnight roadside stand.",
        image: "images/q2_tteokbokki.jpg",
        badge: "STREET BOLD",
        scores: { street_foodie: 2, neo_seoul_hipster: 1, hanok_chiller: 0, royal_mystic: 0 },
        vibeStats: { tradition: 15, trend: 85, chill: 10 }
      },
      {
        title: "Temple Tea Set",
        desc: "Delicate and cleansing herbal infusion served in a clay pot with seasonal rice cakes.",
        image: "images/q2_tea.jpg",
        badge: "TEMPLE MINIMAL",
        scores: { street_foodie: 0, neo_seoul_hipster: 0, hanok_chiller: 1, royal_mystic: 2 },
        vibeStats: { tradition: 85, trend: 15, chill: 90 }
      }
    ]
  },
  {
    id: 3,
    title: "Choose your K-Aesthetic wardrobe",
    subtitle: "How you express yourself through textures and shapes.",
    choices: [
      {
        title: "Y2K Streetwear",
        desc: "Bold cargo pants, chrome accessories, and neon tints inspired by retro-futurism.",
        image: "images/q3_y2k.jpg",
        badge: "Y2K STREET",
        scores: { street_foodie: 1, neo_seoul_hipster: 2, hanok_chiller: 0, royal_mystic: 0 },
        vibeStats: { tradition: 5, trend: 95, chill: 20 }
      },
      {
        title: "Modern Hanbok Layering",
        desc: "Earth-toned linen robes, asymmetric drapes, and traditional-modern fusion cuts.",
        image: "images/q3_hanbok.jpg",
        badge: "TRAD FUSION",
        scores: { street_foodie: 0, neo_seoul_hipster: 0, hanok_chiller: 1, royal_mystic: 2 },
        vibeStats: { tradition: 80, trend: 40, chill: 60 }
      }
    ]
  },
  {
    id: 4,
    title: "Which K-Vibe stage draws you in?",
    subtitle: "The soundscape and visual world you inhabit.",
    choices: [
      {
        title: "Cyberpunk Neon Stage",
        desc: "Pulsing futuristic bass lines under heavy acid fog and digital screen glare.",
        image: "images/q4_cyberpunk.jpg",
        badge: "NEO SEOUL",
        scores: { street_foodie: 1, neo_seoul_hipster: 2, hanok_chiller: 0, royal_mystic: 0 },
        vibeStats: { tradition: 5, trend: 95, chill: 10 }
      },
      {
        title: "Palace Moonlit Stage",
        desc: "Slow traditional drum rhythms echoing off ancient royal wooden pillars under moonlight.",
        image: "images/q4_palace.jpg",
        badge: "ROYAL MYSTIC",
        scores: { street_foodie: 0, neo_seoul_hipster: 0, hanok_chiller: 1, royal_mystic: 2 },
        vibeStats: { tradition: 95, trend: 10, chill: 50 }
      }
    ]
  }
];

const archetypes = {
  neo_seoul_hipster: {
    title: "THE_NEO_SEOUL_HIPSTER",
    displayName: "THE NEO-SEOUL HIPSTER",
    badge: "#SeongsuGlow",
    tags: "#FuturisticNeon #TrendyUrban",
    desc: "A bold trendsetter who walks the line between dystopian neon streets and high-tech street fashion. You represent Seoul's cutting-edge street-hop revolution.",
    palette: "Acid Cyan / Pink",
    bgm: "Synthwave / Cyber-pop",
    spot: "Seongsu Roofs",
    storyHook: "Seoul's Seongsu: The Red-Brick Factory Turn-Around",
    spotLink: "https://www.google.com/maps/search/?api=1&query=Seongsu-dong+Cafe+Street+Seoul",
    spotBtnText: "📍 Open Seongsu in Google Maps"
  },
  royal_mystic: {
    title: "THE_ROYAL_MYSTIC",
    displayName: "THE ROYAL MYSTIC",
    badge: "#DancheongVibe",
    tags: "#TraditionalFantasy #GrandHeritage",
    desc: "You carry a majestic aura, drawn to the deep historical mystery, royal court colors, and moonlit ancient architecture. You bridge dynastic lore with fantasy.",
    palette: "Deep Celadon / Crimson",
    bgm: "Fusion Gukak / Trap",
    spot: "Gyeongbokgung Night Tour",
    storyHook: "The Secret behind BTS M/V's Royal Dancheong Lighting",
    spotLink: "https://www.google.com/maps/search/?api=1&query=Gyeongbokgung+Palace+Night+Tour+Seoul",
    spotBtnText: "📍 Open Night Palace in Google Maps"
  },
  street_foodie: {
    title: "THE_STREET_FOODIE",
    displayName: "THE STREET FOODIE",
    badge: "#PojangmachaVibe",
    tags: "#MidnightFlavors #StreetBold",
    desc: "You thrive in the pulse of Seoul's food tents, seeking spicy midnight street delicacies and hot steaming pojangmacha atmospheres.",
    palette: "Chili Red / Amber",
    bgm: "K-HipHop / Future Bass",
    spot: "Street Tents",
    storyHook: "The Night Tent Culture: Understanding Seoul's Pojangmacha",
    spotLink: "https://www.google.com/maps/search/?api=1&query=Gwangjang+Market+Seoul",
    spotBtnText: "📍 Open Gwangjang Market in Google Maps"
  },
  hanok_chiller: {
    title: "THE_HANOK_CHILLER",
    displayName: "THE HANOK CHILLER",
    badge: "#SeochonZen",
    tags: "#MinimalistLinen #QuietCore",
    desc: "A thoughtful aesthetician who finds beauty in quiet spaces, blending traditional Korean wood silhouettes with contemporary minimalism and warm tea.",
    palette: "Sage Linen / Sand",
    bgm: "Acoustic Lo-Fi / Folk",
    spot: "Seochon Tea House",
    storyHook: "The Art of Empty Space: Hanok Architecture Principles",
    spotLink: "https://www.google.com/maps/search/?api=1&query=Seochon+Hanok+Village+Tea+House+Seoul",
    spotBtnText: "📍 Open Tea House in Google Maps"
  }
};

const loadingTagsList = [
  "#K-Aesthetic", "#RoyalMystic", "#DancheongVibe", "#NeonPulse", 
  "#ModernZen", "#Y2KVibes", "#SeongsuStyle", "#TradFusion", "#QuietCore"
];

// 2. Application State Variables
let currentQuestionIndex = 0;
let userScores = { street_foodie: 0, neo_seoul_hipster: 0, hanok_chiller: 0, royal_mystic: 0 };
let userChoices = [];

// 3. DOM Elements
const progressContainer = document.getElementById("progressContainer");
const progressBar = document.getElementById("progressBar");
const quizScreen = document.getElementById("quizScreen");
const loadingScreen = document.getElementById("loadingScreen");
const resultScreen = document.getElementById("resultScreen");

const questionTitle = document.getElementById("questionTitle");
const questionSubtitle = document.getElementById("questionSubtitle");
const choicesGrid = document.getElementById("choicesGrid");

const loadingTags = document.getElementById("loadingTags");

const personaTitle = document.getElementById("personaTitle");
const personaHeroImage = document.getElementById("personaHeroImage");
const personaBadge = document.getElementById("personaBadge");
const personaTags = document.getElementById("personaTags");
const personaDesc = document.getElementById("personaDesc");
const specPalette = document.getElementById("specPalette");
const specBgm = document.getElementById("specBgm");
const specSpot = document.getElementById("specSpot");

const storyHook = document.getElementById("storyHook");
const btnGoogleMaps = document.getElementById("btnGoogleMaps");
const spotBtnText = document.getElementById("spotBtnText");

const btnShare = document.getElementById("btnShare");
const btnRestart = document.getElementById("btnRestart");
const emailForm = document.getElementById("emailForm");
const emailInput = document.getElementById("emailInput");
const subscriptionFeedback = document.getElementById("subscriptionFeedback");

// 4. Initializer
function initApp() {
  currentQuestionIndex = 0;
  userScores = { street_foodie: 0, neo_seoul_hipster: 0, hanok_chiller: 0, royal_mystic: 0 };
  userChoices = [];
  
  progressContainer.style.display = "block";
  progressBar.style.width = "0%";
  
  showScreen("quizScreen");
  renderQuestion();
  lucide.createIcons();
}


// 5. Screen Switching
function showScreen(screenId) {
  const screens = document.querySelectorAll(".screen");
  screens.forEach(screen => {
    screen.classList.remove("active");
  });
  
  const targetScreen = document.getElementById(screenId);
  targetScreen.classList.add("active");
}

// 6. Render Question
function renderQuestion() {
  const q = questions[currentQuestionIndex];
  
  // Update texts
  questionTitle.textContent = q.title;
  questionSubtitle.textContent = q.subtitle;
  
  // Set progress width
  progressBar.style.width = `${(currentQuestionIndex / questions.length) * 100}%`;
  
  // Clear choices
  choicesGrid.innerHTML = "";
  
  // Render visual cards
  q.choices.forEach((choice, index) => {
    const card = document.createElement("div");
    card.className = "choice-card";
    
    card.innerHTML = `
      <img src="${choice.image}" alt="Korean ${choice.title} Vibe" class="choice-image" loading="lazy" crossorigin="anonymous">
      <div class="choice-overlay"></div>
      <div class="choice-content">
        <span class="choice-badge">${choice.badge}</span>
        <h3 class="choice-title">${choice.title}</h3>
        <p class="choice-desc">${choice.desc}</p>
      </div>
    `;
    
    const img = card.querySelector(".choice-image");
    
    // Safeguard: Fallback to high-quality default if image fails or 404s
    img.addEventListener("error", function handleError() {
      img.removeEventListener("error", handleError);
      img.src = "https://images.unsplash.com/photo-1517154421773-0529f29ea451?auto=format&fit=crop&w=800&q=80";
    });

    if (img.complete) {
      card.classList.add("loaded");
      img.classList.add("loaded");
    } else {
      img.addEventListener("load", () => {
        card.classList.add("loaded");
        img.classList.add("loaded");
      });
    }
    
    const choiceLetter = index === 0 ? 'A' : 'B';
    card.addEventListener("click", () => selectChoice(choiceLetter, choice.scores));
    choicesGrid.appendChild(card);
  });
}


// 7. Process Selection
function selectChoice(choiceLetter, scores) {
  // Record choice
  userChoices.push(choiceLetter);
  
  // Add scores
  for (const archetype in scores) {
    userScores[archetype] += scores[archetype];
  }
  
  currentQuestionIndex++;
  
  if (currentQuestionIndex < questions.length) {
    // Fade animation and render next
    quizScreen.style.opacity = "0";
    quizScreen.style.transform = "translateY(-10px)";
    
    setTimeout(() => {
      renderQuestion();
      quizScreen.style.opacity = "1";
      quizScreen.style.transform = "translateY(0)";
    }, 250);
  } else {
    // Complete progress and trigger matching
    progressBar.style.width = "100%";
    setTimeout(() => {
      progressContainer.style.display = "none";
      triggerMatching();
    }, 400);
  }
}

// 8. Matching (Loading Animation)
function triggerMatching() {
  showScreen("loadingScreen");
  
  // Fast hashtag cycling
  let tagIndex = 0;
  const tagInterval = setInterval(() => {
    loadingTags.textContent = loadingTagsList[tagIndex];
    tagIndex = (tagIndex + 1) % loadingTagsList.length;
  }, 180);
  
  // Transition to results after 1.5 seconds
  setTimeout(() => {
    clearInterval(tagInterval);
    const winnerKey = calculateWinner();
    populateResults(winnerKey);
    showScreen("resultScreen");
  }, 1500);
}

// 9. Scoring Calculation
function calculateWinner() {
  let maxScore = -1;
  let winner = "royal_mystic";
  
  for (const key in userScores) {
    if (userScores[key] > maxScore) {
      maxScore = userScores[key];
      winner = key;
    } else if (userScores[key] === maxScore) {
      // Tie breaker order
      const tieBreakerOrder = ["neo_seoul_hipster", "royal_mystic", "street_foodie", "hanok_chiller"];
      if (tieBreakerOrder.indexOf(key) < tieBreakerOrder.indexOf(winner)) {
        winner = key;
      }
    }
  }
  return winner;
}

// 9b. Sub-Modifier System Calculation
function calculateSubModifier() {
  const styleChoice = userChoices[2]; // Q3: 'A' (Y2K) or 'B' (Hanok Layering)
  const stageChoice = userChoices[3]; // Q4: 'A' (Cyberpunk) or 'B' (Palace)
  
  if (styleChoice === 'A' && stageChoice === 'A') return "CYBER";
  if (styleChoice === 'B' && stageChoice === 'B') return "HERITAGE";
  if (styleChoice === 'A' && stageChoice === 'B') return "VINTAGE";
  if (styleChoice === 'B' && stageChoice === 'A') return "MINIMAL";
  return "NEON";
}

function getCombinedTitle(primaryKey, subMod) {
  if (primaryKey === 'royal_mystic') {
    if (subMod === 'CYBER') return "THE CYBER ROYAL MYSTIC";
    if (subMod === 'HERITAGE') return "THE SACRED ROYAL MYSTIC";
    if (subMod === 'VINTAGE') return "THE VINTAGE ROYAL MYSTIC";
    if (subMod === 'MINIMAL') return "THE MINIMAL ROYAL MYSTIC";
  }
  if (primaryKey === 'hanok_chiller') {
    if (subMod === 'CYBER') return "THE CYBER HANOK CHILLER";
    if (subMod === 'HERITAGE') return "THE HERITAGE HANOK CHILLER";
    if (subMod === 'VINTAGE') return "THE VINTAGE HANOK CHILLER";
    if (subMod === 'MINIMAL') return "THE ZEN HANOK CHILLER";
  }
  if (primaryKey === 'neo_seoul_hipster') {
    if (subMod === 'CYBER') return "THE HYPER NEO-SEOUL HIPSTER";
    if (subMod === 'HERITAGE') return "THE HERITAGE NEO-SEOUL HIPSTER";
    if (subMod === 'VINTAGE') return "THE Y2K NEO-SEOUL HIPSTER";
    if (subMod === 'MINIMAL') return "THE MINIMAL NEO-SEOUL HIPSTER";
  }
  if (primaryKey === 'street_foodie') {
    if (subMod === 'CYBER') return "THE CYBER STREET FOODIE";
    if (subMod === 'HERITAGE') return "THE SACRED STREET FOODIE";
    if (subMod === 'VINTAGE') return "THE VINTAGE STREET FOODIE";
    if (subMod === 'MINIMAL') return "THE MINIMAL STREET FOODIE";
  }
  return archetypes[primaryKey].displayName;
}

// 9c. Dynamic Vibe Stats
function calculateVibeStats() {
  let totalTrad = 0;
  let totalTrend = 0;
  let totalChill = 0;
  
  for (let i = 0; i < questions.length; i++) {
    const selectedLetter = userChoices[i];
    const choiceIndex = selectedLetter === 'A' ? 0 : 1;
    const choice = questions[i].choices[choiceIndex];
    
    totalTrad += choice.vibeStats.tradition;
    totalTrend += choice.vibeStats.trend;
    totalChill += choice.vibeStats.chill;
  }
  
  return {
    tradition: Math.round(totalTrad / questions.length),
    trend: Math.round(totalTrend / questions.length),
    chill: Math.round(totalChill / questions.length)
  };
}

// 10. Populate Result DOM
function populateResults(key) {
  const result = archetypes[key];
  
  // Calculate sub-modifier combined title
  const subMod = calculateSubModifier();
  const combinedTitle = getCombinedTitle(key, subMod);
  personaTitle.textContent = combinedTitle;
  
  // Dynamic image assignment from static PERSONA_IMAGES mapping
  personaHeroImage.src = PERSONA_IMAGES[result.title];
  
  // Populate vibe stats progress bars
  const stats = calculateVibeStats();
  document.getElementById("barTradition").style.width = `${stats.tradition}%`;
  document.getElementById("statTradition").textContent = `${stats.tradition}%`;
  
  document.getElementById("barTrend").style.width = `${stats.trend}%`;
  document.getElementById("statTrend").textContent = `${stats.trend}%`;
  
  document.getElementById("barChill").style.width = `${stats.chill}%`;
  document.getElementById("statChill").textContent = `${stats.chill}%`;
  
  // Dynamic Spot Resolution (based on Q1/Q2 answer combo)
  const comboKey = userChoices[0] + userChoices[1];
  const spotInfo = DYNAMIC_SPOTS[comboKey] || DYNAMIC_SPOTS["AA"];
  
  personaBadge.textContent = result.badge;
  personaTags.textContent = result.tags;
  personaDesc.textContent = result.desc;
  
  specPalette.textContent = result.palette;
  specBgm.textContent = result.bgm;
  
  // Card spot spec matches dynamic spot name
  specSpot.textContent = spotInfo.spotName;
  
  // Post-experience retention maps spot
  storyHook.textContent = spotInfo.hook;
  btnGoogleMaps.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(spotInfo.query)}`;
  spotBtnText.textContent = spotInfo.btnText;
}

// 11. Instagram Story Card Image Generation & Sharing
async function handleShare() {
  const originalText = btnShare.innerHTML;
  btnShare.disabled = true;
  btnShare.innerHTML = `<span class="spinner"></span> Generating High-Res Vibe Card...`;
  
  // Inject spinner style dynamically if not styled
  if (!document.querySelector('#spinner-style')) {
    const style = document.createElement('style');
    style.id = 'spinner-style';
    style.innerHTML = `
      .spinner {
        display: inline-block;
        width: 16px;
        height: 16px;
        border: 2px solid rgba(255,255,255,0.3);
        border-radius: 50%;
        border-top-color: white;
        animation: spin 0.8s linear infinite;
        margin-right: 8px;
      }
      @keyframes spin { to { transform: rotate(360deg); } }
    `;
    document.head.appendChild(style);
  }

  const cardElement = document.getElementById("instagramCard");
  
  try {
    const canvas = await html2canvas(cardElement, {
      scale: 2, // 2x density for gorgeous Instagram resolution
      useCORS: true,
      allowTaint: false,
      backgroundColor: "#0f0f12",
      logging: false
    });
    
    // Convert to Blob
    canvas.toBlob(async (blob) => {
      if (!blob) {
        throw new Error("Blob conversion failed");
      }
      
      const file = new File([blob], "k-vibe-archetype.png", { type: "image/png" });
      
      // Check if Web Share API is available and can share file
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({
            files: [file],
            title: "My K-Vibe Archetype",
            text: `I got ${personaTitle.textContent}! Find yours with K-Soul Matcher.`
          });
          btnShare.disabled = false;
          btnShare.innerHTML = originalText;
          return;
        } catch (shareError) {
          console.warn("Web Share aborted or failed, falling back to direct download.", shareError);
        }
      }
      
      // Fallback: Direct Anchor Download
      const dataUrl = canvas.toDataURL("image/png");
      const downloadLink = document.createElement("a");
      downloadLink.href = dataUrl;
      downloadLink.download = `${personaTitle.textContent.replace(/\s+/g, '_')}_card.png`;
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
      
      // Success feedback in button
      btnShare.innerHTML = `<i class="lucide-check"></i> Card Saved to Device!`;
      setTimeout(() => {
        btnShare.disabled = false;
        btnShare.innerHTML = originalText;
        lucide.createIcons();
      }, 2500);
      
    }, "image/png");
    
  } catch (error) {
    console.error("html2canvas generation error", error);
    alert("Could not generate card image. Please take a screenshot!");
    btnShare.disabled = false;
    btnShare.innerHTML = originalText;
  }
}

// 12. Event Listeners
btnShare.addEventListener("click", handleShare);

btnRestart.addEventListener("click", () => {
  initApp();
});

emailForm.addEventListener("submit", (e) => {
  e.preventDefault();
  
  const submitBtn = emailForm.querySelector(".btn-submit");
  const inputEl = document.getElementById("emailInput");
  
  // Quick visual loading feedback
  submitBtn.disabled = true;
  inputEl.disabled = true;
  submitBtn.innerHTML = `<span class="spinner" style="margin-right:0;"></span>`;
  
  setTimeout(() => {
    // Show success message
    subscriptionFeedback.style.display = "flex";
    submitBtn.innerHTML = `<i data-lucide="check"></i>`;
    lucide.createIcons();
    
    // Clear and restore form input
    setTimeout(() => {
      emailForm.reset();
      inputEl.disabled = false;
      submitBtn.disabled = false;
      submitBtn.innerHTML = `<i data-lucide="send"></i>`;
      subscriptionFeedback.style.display = "none";
      lucide.createIcons();
    }, 5000);
  }, 1000);
});

// Start App on page load
window.addEventListener("DOMContentLoaded", initApp);

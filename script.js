/* ==========================================================================
   script.js — Main Interactive JavaScript for LPU Campus Guide
   Written with clean, basic vanilla JS functions so every team member can
   easily read and explain any feature during the viva.
   ========================================================================== */

// Load saved app data (menus, plans, rooms, polls, reviews, queries) from data.js
let appData = loadAppData();

// --------------------------------------------------------------------------
// 1. Mobile Hamburger Menu & Dark/Light Theme Toggle
// --------------------------------------------------------------------------
const menuBtn = document.getElementById("menu-toggle");
const navLinks = document.getElementById("navlinks");
const themeBtn = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");
const metaTheme = document.getElementById("meta-theme-color");

menuBtn.addEventListener("click", function () {
  const isOpen = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

function applyTheme(theme) {
  if (theme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
    themeIcon.textContent = "☀️";
    metaTheme.setAttribute("content", "#0e1916");
  } else {
    document.documentElement.removeAttribute("data-theme");
    themeIcon.textContent = "🌙";
    metaTheme.setAttribute("content", "#f7f6f1");
  }
}

// Restore previously chosen theme
const savedTheme = localStorage.getItem("lpu-guide-theme");
if (savedTheme) {
  applyTheme(savedTheme);
}

themeBtn.addEventListener("click", function () {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  const nextTheme = isDark ? "light" : "dark";
  applyTheme(nextTheme);
  localStorage.setItem("lpu-guide-theme", nextTheme);
});

// --------------------------------------------------------------------------
// 2. Live IST Dining Status (Hero Card + Dining Hour Cards)
// --------------------------------------------------------------------------
function getISTTimeParts() {
  const istString = new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" });
  const istDate = new Date(istString);
  const formatted = istDate
    .toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit", hour12: true })
    .toUpperCase();

  return {
    day: istDate.getDay(), // 0 = Sunday ... 6 = Saturday
    minutes: istDate.getHours() * 60 + istDate.getMinutes(),
    formatted: formatted
  };
}

function formatDuration(mins) {
  const hours = Math.floor(mins / 60);
  const remMins = mins % 60;
  if (hours > 0 && remMins > 0) return hours + "h " + remMins + "m";
  if (hours > 0) return hours + "h";
  return remMins + "m";
}

function updateLiveMessStatus() {
  const time = getISTTimeParts();
  const pill = document.getElementById("hero-live-pill");
  const statusText = document.getElementById("hero-live-status");
  const titleEl = document.getElementById("hero-meal-title");
  const subEl = document.getElementById("hero-meal-sub");

  let activeMeal = null;
  let nextMeal = null;
  let minsUntilNext = 0;

  for (let i = 0; i < MEAL_TIMINGS.length; i++) {
    const meal = MEAL_TIMINGS[i];
    if (time.minutes >= meal.startMin && time.minutes < meal.endMin) {
      activeMeal = meal;
      break;
    }
    if (time.minutes < meal.startMin && !nextMeal) {
      nextMeal = meal;
      minsUntilNext = meal.startMin - time.minutes;
    }
  }

  // After dinner ends, next meal is tomorrow's Breakfast
  if (!activeMeal && !nextMeal) {
    nextMeal = MEAL_TIMINGS[0];
    minsUntilNext = 24 * 60 - time.minutes + nextMeal.startMin;
  }

  // Highlight mini BF / LU / SN / DN pills in hero card
  document.querySelectorAll(".slot-pill").forEach(function (el) {
    el.classList.remove("active", "next");
    if (activeMeal && el.dataset.slot === activeMeal.id) {
      el.classList.add("active");
    } else if (!activeMeal && nextMeal && el.dataset.slot === nextMeal.id) {
      el.classList.add("next");
    }
  });

  // Highlight the 4 meal timing cards in #mess section
  document.querySelectorAll("[data-meal-card]").forEach(function (card) {
    card.classList.remove("is-active", "is-next");
    const badge = card.querySelector(".meal-badge");
    if (activeMeal && card.dataset.mealCard === activeMeal.id) {
      card.classList.add("is-active");
      badge.textContent = "Serving now";
    } else if (!activeMeal && nextMeal && card.dataset.mealCard === nextMeal.id) {
      card.classList.add("is-next");
      badge.textContent = "Up next";
    } else {
      badge.textContent = "Daily";
    }
  });

  if (activeMeal) {
    pill.classList.remove("closed");
    statusText.textContent = "Open now · " + time.formatted + " IST";
    titleEl.textContent = activeMeal.title + " is open";
    subEl.textContent = "Closes in " + formatDuration(activeMeal.endMin - time.minutes) + " (" + activeMeal.timeLabel + ")";
  } else {
    pill.classList.add("closed");
    statusText.textContent = "Closed · " + time.formatted + " IST";
    titleEl.textContent = "Next: " + nextMeal.title;
    subEl.textContent = "Opens in " + formatDuration(minsUntilNext) + " (" + nextMeal.timeLabel + ")";
  }
}

updateLiveMessStatus();
setInterval(updateLiveMessStatus, 30000);

// --------------------------------------------------------------------------
// 3. Copy Campus Address & Transit Hub Tabs
// --------------------------------------------------------------------------
const copyAddrBtn = document.getElementById("copy-address-btn");
copyAddrBtn.addEventListener("click", function () {
  const fullAddress = "Lovely Professional University, Jalandhar-Delhi G.T. Road, Phagwara, Punjab 144411, India";
  if (navigator.clipboard) {
    navigator.clipboard.writeText(fullAddress).then(function () {
      copyAddrBtn.textContent = "Copied ✓";
      setTimeout(function () {
        copyAddrBtn.textContent = "Copy address";
      }, 2000);
    });
  }
});

document.querySelectorAll(".transit-tab").forEach(function (tab) {
  tab.addEventListener("click", function () {
    document.querySelectorAll(".transit-tab").forEach(function (t) {
      t.classList.remove("active");
    });
    tab.classList.add("active");

    const info = TRANSIT_HUBS[tab.dataset.hub];
    document.getElementById("transit-dist").textContent = info.dist;
    document.getElementById("transit-note").textContent = info.note;
  });
});

// --------------------------------------------------------------------------
// 4. Campus Block Finder (Search + Zone Category Filter)
// --------------------------------------------------------------------------
let activeBlockCategory = "all";
const blockSearchInput = document.getElementById("block-search-input");
const blockSearchClear = document.getElementById("block-search-clear");
const blocksGrid = document.getElementById("blocks-grid");

function renderBlocks() {
  const query = blockSearchInput.value.trim().toLowerCase();
  blockSearchClear.style.display = query ? "block" : "none";

  const filtered = CAMPUS_BLOCKS.filter(function (block) {
    const matchesCategory =
      activeBlockCategory === "all" ||
      block.category.toLowerCase() === activeBlockCategory.toLowerCase();

    if (!matchesCategory) return false;
    if (!query) return true;

    const searchableText = (
      block.code + " " + block.title + " " + block.highlights + " " + block.nearest_gate + " " + block.category
    ).toLowerCase();

    return searchableText.includes(query);
  });

  if (filtered.length === 0) {
    blocksGrid.innerHTML =
      '<div class="blocks-empty">No campus block matched "<strong>' +
      escapeHTML(blockSearchInput.value) +
      '</strong>". Try "Block 34", "CSE", "Hospital", "Uni Mall", or "BH-1".</div>';
    return;
  }

  blocksGrid.innerHTML = filtered
    .map(function (b) {
      const mapUrl = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(b.map_query);
      return `
        <article class="block-card">
          <div>
            <div class="block-card-top">
              <span class="block-code">${escapeHTML(b.code)}</span>
              <span class="block-cat-tag">${escapeHTML(b.category)}</span>
            </div>
            <h3>${escapeHTML(b.title)}</h3>
            <p>${escapeHTML(b.highlights)}</p>
            <div class="block-meta-list">
              <span class="block-meta-pill">🚪 ${escapeHTML(b.nearest_gate)}</span>
              <span class="block-meta-pill">🚶 ${escapeHTML(b.walk_mins)}</span>
              <span class="block-meta-pill">🛺 ${escapeHTML(b.erickshaw_route)}</span>
            </div>
          </div>
          <a class="block-map-link" href="${mapUrl}" target="_blank" rel="noreferrer">Open in Google Maps ↗</a>
        </article>
      `;
    })
    .join("");
}

blockSearchInput.addEventListener("input", renderBlocks);
blockSearchClear.addEventListener("click", function () {
  blockSearchInput.value = "";
  renderBlocks();
  blockSearchInput.focus();
});

document.querySelectorAll("[data-block-cat]").forEach(function (chip) {
  chip.addEventListener("click", function () {
    activeBlockCategory = chip.dataset.blockCat;
    document.querySelectorAll("[data-block-cat]").forEach(function (c) {
      c.classList.remove("active");
    });
    chip.classList.add("active");
    renderBlocks();
  });
});

renderBlocks();

// --------------------------------------------------------------------------
// 5. Weekly Menu Explorer & Live Meal Poll
// --------------------------------------------------------------------------
let activeCuisine = "north";
let activeDay = getISTTimeParts().day;

function renderMenu() {
  const row = appData.menu.find(function (m) {
    return m.cuisine === activeCuisine && Number(m.day_of_week) === Number(activeDay);
  });

  if (!row) return;
  document.getElementById("m-breakfast").textContent = row.breakfast;
  document.getElementById("m-lunch").textContent = row.lunch;
  document.getElementById("m-snacks").textContent = row.snacks;
  document.getElementById("m-dinner").textContent = row.dinner;
}

document.querySelectorAll(".day-btn").forEach(function (btn) {
  const dayNum = Number(btn.dataset.day);
  if (dayNum === activeDay) {
    btn.classList.add("is-today", "active");
  }
  btn.addEventListener("click", function () {
    activeDay = dayNum;
    document.querySelectorAll(".day-btn").forEach(function (b) {
      b.classList.remove("active");
    });
    btn.classList.add("active");
    renderMenu();
  });
});

document.querySelectorAll(".cuisine-btn").forEach(function (btn) {
  btn.addEventListener("click", function () {
    activeCuisine = btn.dataset.cuisine;
    document.querySelectorAll(".cuisine-btn").forEach(function (b) {
      b.classList.remove("active");
    });
    btn.classList.add("active");
    renderMenu();
    renderPoll();
  });
});

// Live Meal Poll Logic
const istNowMins = getISTTimeParts().minutes;
let activePollSlot =
  istNowMins < 600 ? "breakfast" : istNowMins < 960 ? "lunch" : istNowMins < 1110 ? "snacks" : "dinner";

document.querySelectorAll(".poll-slot-btn").forEach(function (btn) {
  btn.classList.toggle("active", btn.dataset.pollSlot === activePollSlot);
  btn.addEventListener("click", function () {
    activePollSlot = btn.dataset.pollSlot;
    document.querySelectorAll(".poll-slot-btn").forEach(function (b) {
      b.classList.remove("active");
    });
    btn.classList.add("active");
    renderPoll();
  });
});

function getPollVoteKey() {
  const todayStr = new Date().toISOString().slice(0, 10);
  return "lpu_poll_" + todayStr + "_" + activeCuisine + "_" + activePollSlot;
}

function renderPoll() {
  const row = appData.polls.find(function (p) {
    return p.cuisine === activeCuisine && p.meal_slot === activePollSlot;
  }) || { up_votes: 0, down_votes: 0 };

  const up = Number(row.up_votes) || 0;
  const down = Number(row.down_votes) || 0;
  const total = up + down;
  const percent = total > 0 ? Math.round((up / total) * 100) : 85;

  document.getElementById("vote-up-count").textContent = String(up);
  document.getElementById("vote-down-count").textContent = String(down);
  document.getElementById("poll-bar-fill").style.width = percent + "%";

  const cuisineLabel = activeCuisine === "south" ? "South" : "North";
  document.getElementById("poll-stat-text").textContent =
    percent + "% Hit · " + total + " votes (" + cuisineLabel + " " + activePollSlot + ")";

  const myVote = localStorage.getItem(getPollVoteKey());
  document.getElementById("vote-up-btn").classList.toggle("voted-up", myVote === "up");
  document.getElementById("vote-down-btn").classList.toggle("voted-down", myVote === "down");
}

function handlePollVote(voteType) {
  const key = getPollVoteKey();
  const prevVote = localStorage.getItem(key) || "";
  if (prevVote === voteType) return;

  const row = appData.polls.find(function (p) {
    return p.cuisine === activeCuisine && p.meal_slot === activePollSlot;
  });

  if (row) {
    if (prevVote === "up") row.up_votes = Math.max(0, row.up_votes - 1);
    if (prevVote === "down") row.down_votes = Math.max(0, row.down_votes - 1);
    if (voteType === "up") row.up_votes += 1;
    if (voteType === "down") row.down_votes += 1;

    saveAppData(appData);
    localStorage.setItem(key, voteType);
    renderPoll();
  }
}

document.getElementById("vote-up-btn").addEventListener("click", function () {
  handlePollVote("up");
});
document.getElementById("vote-down-btn").addEventListener("click", function () {
  handlePollVote("down");
});

renderMenu();
renderPoll();

// --------------------------------------------------------------------------
// 6. Meal Plans & 2026–27 Session Budget Estimator
// --------------------------------------------------------------------------
const messSelect = document.getElementById("calc-mess");
const roomSelect = document.getElementById("calc-room");
const edbCheck = document.getElementById("edb-check");
const estTotalEl = document.getElementById("est-total");
const estBreakdownEl = document.getElementById("est-breakdown");

function renderPlansAndEstimator() {
  const vegPlans = appData.plans.filter(function (p) {
    return p.category === "veg";
  });
  const nvPlans = appData.plans.filter(function (p) {
    return p.category === "nonveg_vendor";
  });

  // Render clickable Vegetarian Mess plan rows
  const vegContainer = document.getElementById("veg-plans-rows");
  vegContainer.innerHTML = vegPlans
    .map(function (p, index) {
      return `
        <button class="price-row ${index === 0 ? "selected" : ""}" type="button" data-plan="${escapeHTML(p.plan_key)}">
          <span class="radio-dot" aria-hidden="true"></span>
          <span>
            <b>${escapeHTML(p.name)}</b>
            <small>${escapeHTML(p.subtitle)}</small>
          </span>
          <span class="price">${formatINR(p.fee)} <em>${escapeHTML(p.period_label)}</em></span>
        </button>
      `;
    })
    .join("");

  // Render Non-Veg nearby vendor list
  document.getElementById("nonveg-plans-rows").innerHTML = nvPlans
    .map(function (p) {
      return `
        <div class="nv-row">
          <span>${escapeHTML(p.name)}</span>
          <b>${formatINR(p.fee)} ${escapeHTML(p.period_label)}</b>
        </div>
      `;
    })
    .join("");

  // Populate Estimator Select Dropdowns
  messSelect.innerHTML =
    vegPlans
      .map(function (p) {
        return `<option value="${p.fee}" data-plan-key="${escapeHTML(p.plan_key)}">${escapeHTML(p.name)} (${formatINR(p.fee)})</option>`;
      })
      .join("") +
    '<option value="0" data-plan-key="none">Self-managed / No mess (₹0)</option>';

  roomSelect.innerHTML = appData.rooms
    .map(function (r) {
      const feeLabel = r.fee > 0 ? " (" + formatINR(r.fee) + ")" : "";
      const selectedAttr = r.room_key === "4s_ac" ? "selected" : "";
      return `<option value="${r.fee}" data-units="${escapeHTML(r.electricity_units)}" ${selectedAttr}>${escapeHTML(r.name)}${feeLabel}</option>`;
    })
    .join("");

  // Clicking a plan row syncs the calculator dropdown
  vegContainer.querySelectorAll(".price-row").forEach(function (row) {
    row.addEventListener("click", function () {
      const planKey = row.dataset.plan;
      for (let i = 0; i < messSelect.options.length; i++) {
        if (messSelect.options[i].dataset.planKey === planKey) {
          messSelect.selectedIndex = i;
          break;
        }
      }
      updateEstimate();
    });
  });

  updateEstimate();
}

function updateEstimate() {
  const messFee = Number(messSelect.value) || 0;
  let roomFee = Number(roomSelect.value) || 0;
  const edbApplied = edbCheck.checked && roomFee > 0;

  if (edbApplied) {
    roomFee = Math.max(0, roomFee - 10000);
  }

  const total = messFee + roomFee;
  const monthly = Math.round(total / 10);
  const selectedRoomOpt = roomSelect.options[roomSelect.selectedIndex];
  const unitsText = selectedRoomOpt ? selectedRoomOpt.dataset.units : "";

  estTotalEl.textContent = formatINR(total);
  estBreakdownEl.textContent =
    "~" + formatINR(monthly) + "/mo (10 mos) · " + unitsText + (edbApplied ? " · EDB applied" : "");

  // Highlight matching plan row
  const activeKey = messSelect.options[messSelect.selectedIndex].dataset.planKey;
  document.querySelectorAll(".price-row").forEach(function (row) {
    row.classList.toggle("selected", row.dataset.plan === activeKey);
  });
}

messSelect.addEventListener("change", updateEstimate);
roomSelect.addEventListener("change", updateEstimate);
edbCheck.addEventListener("change", updateEstimate);

document.getElementById("copy-est-btn").addEventListener("click", function (e) {
  const btn = e.currentTarget;
  const messLabel = messSelect.options[messSelect.selectedIndex].text;
  const roomLabel = roomSelect.options[roomSelect.selectedIndex].text;
  const summary =
    "LPU 2026–27 Estimate:\n• Mess: " +
    messLabel +
    "\n• Hostel: " +
    roomLabel +
    "\n• Total: " +
    estTotalEl.textContent +
    " (" +
    estBreakdownEl.textContent +
    ")";

  if (navigator.clipboard) {
    navigator.clipboard.writeText(summary).then(function () {
      btn.textContent = "Copied ✓";
      setTimeout(function () {
        btn.textContent = "Copy summary";
      }, 2000);
    });
  }
});

renderPlansAndEstimator();

// --------------------------------------------------------------------------
// 7. Student Reviews (Display, Average Rating & Submit Form)
// --------------------------------------------------------------------------
let chosenStars = 5;
const starBtns = document.querySelectorAll(".star-btn");

starBtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    chosenStars = Number(btn.dataset.val);
    starBtns.forEach(function (b) {
      b.classList.toggle("lit", Number(b.dataset.val) <= chosenStars);
    });
  });
});

function starsString(rating) {
  return "★".repeat(rating) + "☆".repeat(5 - rating);
}

function renderReviews() {
  const reviews = appData.reviews;
  const total = reviews.length;
  const sum = reviews.reduce(function (acc, r) {
    return acc + Number(r.rating);
  }, 0);
  const avg = total > 0 ? sum / total : 0;

  document.getElementById("avg-rating-num").textContent = avg.toFixed(1);
  document.getElementById("avg-rating-stars").textContent = starsString(Math.round(avg));
  document.getElementById("total-reviews-count").textContent =
    "Based on " + total + " student review" + (total === 1 ? "" : "s");

  const listEl = document.getElementById("reviews-list");
  listEl.innerHTML = reviews
    .slice(0, 6)
    .map(function (r) {
      return `
        <article class="review-card">
          <div class="review-top">
            <div>
              <strong>${escapeHTML(r.student_name)}</strong>
              <div class="review-meta">
                <span class="chip-mini">${escapeHTML(r.hostel_block)}</span>
                <span class="chip-mini">${escapeHTML(r.mess_type)}</span>
              </div>
            </div>
            <span class="rating-stars">${starsString(r.rating)}</span>
          </div>
          <p>${escapeHTML(r.comment)}</p>
        </article>
      `;
    })
    .join("");
}

document.getElementById("review-form").addEventListener("submit", function (e) {
  e.preventDefault();
  const newReview = {
    id: Date.now(),
    student_name: document.getElementById("rev-name").value.trim(),
    hostel_block: document.getElementById("rev-hostel").value,
    mess_type: document.getElementById("rev-plan").value,
    rating: chosenStars,
    comment: document.getElementById("rev-comment").value.trim()
  };

  appData.reviews.unshift(newReview);
  saveAppData(appData);
  renderReviews();

  e.target.reset();
  chosenStars = 5;
  starBtns.forEach(function (b) {
    b.classList.add("lit");
  });

  const msgEl = document.getElementById("rev-msg");
  msgEl.textContent = "Review saved to browser storage ✓";
  setTimeout(function () {
    msgEl.textContent = "";
  }, 3000);
});

renderReviews();

// --------------------------------------------------------------------------
// 8. Fresher Hostel Packing Checklist (localStorage + Share/Copy/Print/Reset)
// --------------------------------------------------------------------------
const CHECKLIST_KEY = "lpu_fresher_checklist_v1";
const checkInputs = Array.from(document.querySelectorAll("[data-check-id]"));

function loadChecklistState() {
  try {
    return JSON.parse(localStorage.getItem(CHECKLIST_KEY) || "{}");
  } catch {
    return {};
  }
}

function saveChecklistState(state) {
  localStorage.setItem(CHECKLIST_KEY, JSON.stringify(state));
}

function syncChecklistUI() {
  const state = loadChecklistState();
  let doneCount = 0;

  checkInputs.forEach(function (inp) {
    const isChecked = Boolean(state[inp.dataset.checkId]);
    inp.checked = isChecked;
    inp.closest(".check-row").classList.toggle("done", isChecked);
    if (isChecked) doneCount += 1;
  });

  const total = checkInputs.length;
  const pct = total > 0 ? Math.round((doneCount / total) * 100) : 0;
  document.getElementById("checklist-count-label").textContent =
    doneCount + " / " + total + " packed (" + pct + "%)";
  document.getElementById("checklist-fill").style.width = pct + "%";
}

checkInputs.forEach(function (inp) {
  inp.addEventListener("change", function () {
    const state = loadChecklistState();
    state[inp.dataset.checkId] = inp.checked;
    saveChecklistState(state);
    syncChecklistUI();
  });
});

function buildChecklistText() {
  const done = [];
  const pending = [];
  checkInputs.forEach(function (inp) {
    const labelText = inp.parentElement.querySelector("span").textContent.trim();
    if (inp.checked) done.push("✅ " + labelText);
    else pending.push("⬜ " + labelText);
  });

  let msg = "🎒 LPU 2026–27 Fresher Packing Checklist (" + done.length + "/" + checkInputs.length + " ready)\n\n";
  if (pending.length) msg += "Remaining:\n" + pending.join("\n") + "\n\n";
  if (done.length) msg += "Packed:\n" + done.join("\n");
  return msg;
}

document.getElementById("checklist-wa-btn").addEventListener("click", function () {
  window.open("https://wa.me/?text=" + encodeURIComponent(buildChecklistText()), "_blank", "noopener,noreferrer");
});

document.getElementById("checklist-copy-btn").addEventListener("click", function (e) {
  const btn = e.currentTarget;
  if (navigator.clipboard) {
    navigator.clipboard.writeText(buildChecklistText()).then(function () {
      btn.textContent = "Copied ✓";
      setTimeout(function () {
        btn.textContent = "Copy list";
      }, 2000);
    });
  }
});

document.getElementById("checklist-print-btn").addEventListener("click", function () {
  window.print();
});

document.getElementById("checklist-reset-btn").addEventListener("click", function () {
  saveChecklistState({});
  syncChecklistUI();
});

syncChecklistUI();

// --------------------------------------------------------------------------
// 9. FAQs (Category Filter + Resolved Community Queries + Question Form)
// --------------------------------------------------------------------------
function renderResolvedQueriesInFAQ() {
  const faqGrid = document.getElementById("faq-grid");
  const resolved = appData.queries.filter(function (q) {
    return q.status === "resolved" && q.admin_reply;
  });

  resolved.forEach(function (q) {
    const det = document.createElement("details");
    det.className = "faq-item";
    det.dataset.cat = "food";
    det.innerHTML = `
      <summary>${escapeHTML(q.question)}</summary>
      <p><strong>Answered for ${escapeHTML(q.name)}:</strong> ${escapeHTML(q.admin_reply)}</p>
    `;
    faqGrid.appendChild(det);
  });
}

document.querySelectorAll("[data-faq-filter]").forEach(function (chip) {
  chip.addEventListener("click", function () {
    const filter = chip.dataset.faqFilter;
    document.querySelectorAll("[data-faq-filter]").forEach(function (c) {
      c.classList.remove("active");
    });
    chip.classList.add("active");

    document.querySelectorAll(".faq-item").forEach(function (item) {
      item.hidden = !(filter === "all" || item.dataset.cat === filter);
    });
  });
});

document.getElementById("query-form").addEventListener("submit", function (e) {
  e.preventDefault();
  const newQuery = {
    id: Date.now(),
    name: document.getElementById("q-name").value.trim(),
    contact: document.getElementById("q-contact").value.trim(),
    topic: document.getElementById("q-topic").value,
    question: document.getElementById("q-text").value.trim(),
    status: "pending",
    admin_reply: ""
  };

  appData.queries.unshift(newQuery);
  saveAppData(appData);
  e.target.reset();

  const msgEl = document.getElementById("q-msg");
  msgEl.textContent = "Question saved! Open Admin Panel to reply ✓";
  setTimeout(function () {
    msgEl.textContent = "";
  }, 4000);
});

renderResolvedQueriesInFAQ();

// --------------------------------------------------------------------------
// 10. Floating "Ask LPU Buddy" Smart Rule-Based Chatbot (Pure JS)
// --------------------------------------------------------------------------
const buddyFab = document.getElementById("buddy-fab");
const buddyPanel = document.getElementById("buddy-panel");
const buddyClose = document.getElementById("buddy-close");
const buddyForm = document.getElementById("buddy-form");
const buddyInput = document.getElementById("buddy-input");
const buddyMessages = document.getElementById("buddy-messages");

function toggleBuddy(forceOpen) {
  const shouldOpen = typeof forceOpen === "boolean" ? forceOpen : !buddyPanel.classList.contains("open");
  buddyPanel.classList.toggle("open", shouldOpen);
  buddyFab.setAttribute("aria-expanded", String(shouldOpen));
  if (shouldOpen) buddyInput.focus();
}

buddyFab.addEventListener("click", function () {
  toggleBuddy();
});
buddyClose.addEventListener("click", function () {
  toggleBuddy(false);
});

function appendBuddyMessage(role, htmlOrText) {
  const div = document.createElement("div");
  div.className = "buddy-msg " + role;
  if (role === "bot") div.innerHTML = htmlOrText;
  else div.textContent = htmlOrText;

  buddyMessages.appendChild(div);
  buddyMessages.scrollTop = buddyMessages.scrollHeight;
}

function getBuddyReply(question) {
  const q = question.toLowerCase();
  const todayDay = getISTTimeParts().day;
  const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  // Rule 1: Banned items or Packing checklist
  if (/kettle|iron|press|heater|induction|rod|banned|allowed|document|pack|checklist/.test(q)) {
    return "⚠️ <strong>Hostel Rules & Checklist:</strong><br>• <strong>Banned:</strong> Electric kettle, clothes iron, immersion rod, induction & heater.<br>• <strong>Available in Hostel:</strong> Hot/cold RO water + laundry/ironing shop.<br>• <strong>Docs (Block 32):</strong> 10th/12th marksheets, allotment letter, Aadhaar + 6 photos.";
  }

  // Rule 2: Campus Block Directions
  const matchedBlock = CAMPUS_BLOCKS.find(function (b) {
    return (
      q.includes(b.code.toLowerCase()) ||
      (b.code === "Block 34" && /\b(34|cse|computer)\b/.test(q)) ||
      (b.code === "Block 32" && /\b(32|ums|admission)\b/.test(q)) ||
      (b.code.includes("Uni Mall") && /mall|atm|food court/.test(q)) ||
      (b.code.includes("Hospital") && /hospital|medical|doctor/.test(q)) ||
      (b.code === "Block 37" && /library/.test(q))
    );
  });

  if (matchedBlock && !/(fee|kitna|price|cost)/.test(q)) {
    return `📍 <strong>${escapeHTML(matchedBlock.code)} — ${escapeHTML(matchedBlock.title)}</strong><br>• <strong>Nearest Gate:</strong> ${escapeHTML(matchedBlock.nearest_gate)} (${escapeHTML(matchedBlock.walk_mins)})<br>• <strong>E-Rickshaw:</strong> ${escapeHTML(matchedBlock.erickshaw_route)}<br>• <strong>Inside:</strong> ${escapeHTML(matchedBlock.highlights)}`;
  }

  // Rule 3: Transit / How to reach LPU
  if (/phagwara|jalandhar|cantt|station|train|airport|route|reach|auto/.test(q)) {
    return "🚆 <strong>How to Reach LPU (NH-44):</strong><br>• <strong>Phagwara Jn:</strong> ~7 km (12–15 min by direct auto/cab)<br>• <strong>Jalandhar Cantt:</strong> ~14 km (20–25 min via NH-44)<br>• <strong>Jalandhar City:</strong> ~20 km (30–35 min).";
  }

  // Rule 4: Fee Estimate
  if (/fee|fees|kitna|price|cost|seater|cooler|mess plan|edb/.test(q)) {
    const room = /3\s*-?\s*seater/.test(q)
      ? appData.rooms.find(function (r) { return r.room_key === "3s_ac"; })
      : appData.rooms.find(function (r) { return r.room_key === "4s_ac"; });

    const plan = /3\s*meal/.test(q)
      ? appData.plans.find(function (p) { return p.plan_key === "std3"; })
      : appData.plans.find(function (p) { return p.plan_key === "std4"; });

    const total = room.fee + plan.fee;
    return `💰 <strong>2026–27 Session Estimate:</strong><br>• <strong>Hostel:</strong> ${escapeHTML(room.name)} (${formatINR(room.fee)})<br>• <strong>Mess:</strong> ${escapeHTML(plan.name)} (${formatINR(plan.fee)})<br>• <strong>Total:</strong> <strong>${formatINR(total)}</strong> (With EDB: <strong>${formatINR(total - 10000)}</strong>)`;
  }

  // Rule 5: Today's Mess Menu
  if (/menu|khana|breakfast|lunch|snack|dinner|aaj/.test(q)) {
    const cuisine = /south|dosa|idli/.test(q) ? "south" : "north";
    const row = appData.menu.find(function (m) {
      return m.cuisine === cuisine && Number(m.day_of_week) === todayDay;
    });
    if (row) {
      const label = cuisine === "south" ? "South" : "North";
      return `🍽️ <strong>Today (${dayNames[todayDay]}) · ${label} Indian:</strong><br>• <strong>Breakfast:</strong> ${escapeHTML(row.breakfast)}<br>• <strong>Lunch:</strong> ${escapeHTML(row.lunch)}<br>• <strong>Snacks:</strong> ${escapeHTML(row.snacks)}<br>• <strong>Dinner:</strong> ${escapeHTML(row.dinner)}`;
    }
  }

  return '👋 <strong>Namaste!</strong> Try asking: <em>"Aaj dinner me kya hai?"</em>, <em>"Block 34 kahan hai?"</em>, <em>"4-seater AC + 3 meal fee?"</em>, or <em>"Banned items?"</em>.';
}

function sendBuddyQuestion(text) {
  const trimmed = text.trim();
  if (!trimmed) return;
  appendBuddyMessage("user", trimmed);
  buddyInput.value = "";
  const replyHTML = getBuddyReply(trimmed);
  appendBuddyMessage("bot", replyHTML);
}

buddyForm.addEventListener("submit", function (e) {
  e.preventDefault();
  sendBuddyQuestion(buddyInput.value);
});

document.querySelectorAll(".buddy-chip").forEach(function (chip) {
  chip.addEventListener("click", function () {
    sendBuddyQuestion(chip.dataset.ask);
  });
});

// --------------------------------------------------------------------------
// 11. Navbar Scroll-Spy Highlighting
// --------------------------------------------------------------------------
const spySections = ["map", "blocks", "mess", "menu", "plans", "reviews", "checklist", "faq"]
  .map(function (id) { return document.getElementById(id); })
  .filter(Boolean);

const navItems = document.querySelectorAll(".navlinks a.nav-item");

const sectionObserver = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        const targetHref = "#" + entry.target.id;
        navItems.forEach(function (link) {
          link.classList.toggle("active", link.getAttribute("href") === targetHref);
        });
      }
    });
  },
  { rootMargin: "-28% 0px -60% 0px" }
);

spySections.forEach(function (sec) {
  sectionObserver.observe(sec);
});

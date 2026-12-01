/* ===================================================
   script.js — Basic JavaScript for LPU Campus Guide
   Simple functions, arrays, objects, loops & if/else
   so any team member can explain it easily in a viva.
   =================================================== */

// ---------------- 1. DARK MODE TOGGLE ----------------
function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");

  var btn = document.getElementById("theme-btn");
  if (document.body.classList.contains("dark-mode")) {
    btn.textContent = "☀️ Light Mode";
  } else {
    btn.textContent = "🌙 Dark Mode";
  }
}

// ---------------- 2. LIVE MESS STATUS ----------------
function updateMessStatus() {
  var now = new Date();
  var hours = now.getHours();
  var mins = now.getMinutes();
  var totalMins = hours * 60 + mins;

  var badge = document.getElementById("mess-status-badge");
  var title = document.getElementById("mess-status-title");
  var sub = document.getElementById("mess-status-sub");

  if (totalMins >= 435 && totalMins < 570) {
    badge.textContent = "Open Now";
    badge.className = "badge";
    title.textContent = "Breakfast is Open";
    sub.textContent = "Timing: 7:15 – 9:30 AM";
  } else if (totalMins >= 675 && totalMins < 900) {
    badge.textContent = "Open Now";
    badge.className = "badge";
    title.textContent = "Lunch is Open";
    sub.textContent = "Timing: 11:15 AM – 3:00 PM";
  } else if (totalMins >= 1020 && totalMins < 1080) {
    badge.textContent = "Open Now";
    badge.className = "badge";
    title.textContent = "Tea & Snacks Open";
    sub.textContent = "Timing: 5:00 – 6:00 PM";
  } else if (totalMins >= 1140 && totalMins < 1260) {
    badge.textContent = "Open Now";
    badge.className = "badge";
    title.textContent = "Dinner is Open";
    sub.textContent = "Timing: 7:00 – 9:00 PM";
  } else {
    badge.textContent = "Closed Right Now";
    badge.className = "badge closed";
    title.textContent = "Mess Currently Closed";
    sub.textContent = "Next slots: 7:15 AM · 11:15 AM · 5:00 PM · 7:00 PM";
  }
}

// ---------------- 3. COPY ADDRESS & HUB DISTANCES ----------------
function copyAddress() {
  var address = "Lovely Professional University, Jalandhar-Delhi G.T. Road, Phagwara, Punjab 144411";
  navigator.clipboard.writeText(address);
  document.getElementById("copy-msg").textContent = "Copied!";
}

var hubs = {
  pgw: { dist: "~7 km · 12–15 min", note: "Direct autos and cabs available outside Phagwara Railway Station to LPU Main Gate." },
  jrc: { dist: "~14 km · 20–25 min", note: "Frequent highway buses and shared autos along NH-44 from Jalandhar Cantt." },
  juc: { dist: "~20 km · 30–35 min", note: "Regular Phagwara/Ludhiana-bound buses and cabs drop directly at LPU." },
  air: { dist: "ATQ ~110 km · IXC ~145 km", note: "Amritsar (ATQ) & Chandigarh (IXC) airports connect via NH-44 highway." }
};

function showHub(key) {
  document.getElementById("hub-dist").textContent = hubs[key].dist;
  document.getElementById("hub-note").textContent = hubs[key].note;
}

// ---------------- 4. CAMPUS BLOCK SEARCH & FILTER ----------------
var blocks = [
  { code: "Block 32", category: "Admin", title: "Admission & UMS Hub", gate: "Main Gate 1A (6 min walk)", details: "Fresher reporting, document check, ID card & fee counter." },
  { code: "Block 34", category: "Academic", title: "Computer Science (CSE)", gate: "Main Gate 1B (11 min walk)", details: "CSE/IT labs, coding studios, placement cells & Nescafe." },
  { code: "Block 33 & 36", category: "Academic", title: "ECE & Mechanical", gate: "Main Gate 1B (12 min walk)", details: "Electronics labs, CAD studios & robotics workshops." },
  { code: "Block 14", category: "Academic", title: "Mittal School of Business", gate: "Main Gate 1A (7 min walk)", details: "MBA, BBA & B.Com lecture halls and auditoriums." },
  { code: "Block 15 · Uni Mall", category: "Food & Retail", title: "Uni Mall & Food Court", gate: "Main Gate 1A (8 min walk)", details: "Food plaza, banks/ATMs, stationery, salon & bowling." },
  { code: "Block 37", category: "Academic", title: "Central Library", gate: "Main Gate 1B (10 min walk)", details: "9-storey central library, silent reading halls & e-journals." },
  { code: "Block 6", category: "Medical", title: "Uni Hospital (24×7)", gate: "Main Gate 1A (4 min walk)", details: "24×7 emergency doctors, chemist shop & ambulance." },
  { code: "BH-1 to BH-8", category: "Hostels", title: "Boys Hostels & Apartments", gate: "Gate 1B / Gate 2 (13 min walk)", details: "AC & cooler rooms, North/South mess, gym & tuck shops." },
  { code: "GH-1 to GH-6", category: "Hostels", title: "Girls Hostels", gate: "Main Gate 1A (8 min walk)", details: "Biometric security near Uni Mall, in-house mess & study room." },
  { code: "Unipolis & Stadium", category: "Landmarks", title: "Auditorium & Sports Complex", gate: "Gate 1A / Gate 2", details: "Freshers induction, YouthVibe fests, pool & indoor courts." }
];

function filterBlocks() {
  var searchText = document.getElementById("block-search").value.toLowerCase();
  var selectedCat = document.getElementById("block-category").value;
  var container = document.getElementById("blocks-container");

  var html = "";
  for (var i = 0; i < blocks.length; i++) {
    var b = blocks[i];
    var matchesCat = (selectedCat === "all" || b.category === selectedCat);
    var fullText = (b.code + " " + b.title + " " + b.details + " " + b.gate).toLowerCase();
    var matchesSearch = fullText.includes(searchText);

    if (matchesCat && matchesSearch) {
      html += '<div class="card">';
      html += '<span class="block-tag">' + b.code + ' · ' + b.category + '</span>';
      html += '<h3>' + b.title + '</h3>';
      html += '<p>' + b.details + '</p>';
      html += '<p class="note">🚪 ' + b.gate + '</p>';
      html += '</div>';
    }
  }

  if (html === "") {
    html = '<p>No matching block found. Try "Block 34", "CSE", or "Hostel".</p>';
  }
  container.innerHTML = html;
}

// ---------------- 5. WEEKLY MENU VIEWER ----------------
var weeklyMenu = {
  north: {
    1: { bf: "Aloo parantha, curd, pickle & masala tea", lu: "Rajmah masala, aloo jeera, raita, rice & chapati", sn: "Samosa with chutney & chai", dn: "Dal makhani, mix veg, jeera rice, chapati & kheer" },
    2: { bf: "Vegetable poha, stuffed toast, milk & tea", lu: "Kadhi pakora, aloo gobhi, rice & chapati", sn: "Bread pakora & hot tea", dn: "Yellow dal, matar paneer, rice, chapati & gulab jamun" },
    3: { bf: "Gobhi parantha, curd, cornflakes & tea", lu: "Amritsari chole, pulao, raita & chapati", sn: "Veg Maggi / pasta & coffee", dn: "Dal fry, bhindi / seasonal veg, rice & chapati" },
    4: { bf: "Puri bhaji, sweet dalia, bread & tea", lu: "Black chana, lauki kofta, rice & chapati", sn: "Khasta kachori & masala chai", dn: "Panchratan dal, kadai paneer, rice, chapati & halwa" },
    5: { bf: "Paneer uttapam / kulcha, milk & tea", lu: "Rajmah, aloo matar, raita, rice & chapati", sn: "Aloo tikki / veg cutlet & tea", dn: "Dal tadka, dum aloo, rice, chapati & custard" },
    6: { bf: "Ajwain parantha, aloo bhaji, curd & tea", lu: "White chana, veg pulao, raita & chapati", sn: "Bhel puri / chana chaat & tea", dn: "Dal makhani, veg manchurian, noodles & rice" },
    0: { bf: "Chole bhature, lassi or curd & tea", lu: "Special veg biryani, raita, papad & salad", sn: "Veg grilled sandwich & coffee", dn: "Arhar dal, shahi paneer, rice, chapati & ice cream" }
  },
  south: {
    1: { bf: "Idli, medu vada, sambar, chutney & coffee", lu: "Sambar, rasam, cabbage poriyal, rice & curd", sn: "Onion bajji & tea/coffee", dn: "Tomato pappu, veg kurma, lemon rice & payasam" },
    2: { bf: "Masala dosa, sambar, chutneys & tea", lu: "Kara kuzhambu, beans poriyal, rasam & rice", sn: "Masala vada & cardamom tea", dn: "Dal fry, paneer chettinad, rice & banana" },
    3: { bf: "Rava upma, kesari bath, chutney & coffee", lu: "Sambar, aloo podimas, rasam, rice & curd", sn: "Sweet corn sundal & tea", dn: "Spinach dal, mix veg curry, tamarind rice & chapati" },
    4: { bf: "Onion uttapam, sambar, sprouts & tea", lu: "Mor kuzhambu, beetroot poriyal, rasam & rice", sn: "Mysore bonda with peanut chutney & tea", dn: "Toor dal, paneer masala, jeera rice & sweet" },
    5: { bf: "Pongal, medu vada, sambar & hot coffee", lu: "Veg sambar, tindora fry, garlic rasam & rice", sn: "Veg puff / samosa & hot tea", dn: "Dal tadka, avial, rice, chapati & payasam" },
    6: { bf: "Set dosa, veg sagu, coconut chutney & coffee", lu: "Vatha kuzhambu, kootu, rasam, rice & curd", sn: "Murukku / peanuts & ginger chai", dn: "Tomato dal, gobi masala, veg fried rice & chapati" },
    0: { bf: "Paper roast dosa / poori masala & coffee", lu: "Hyderabadi veg dum biryani, raita & papad", sn: "Banana bajji / pakora & hot tea", dn: "Sambar, paneer butter masala, puliyodarai & sweet" }
  }
};

function updateMenu() {
  var cuisine = document.getElementById("menu-cuisine").value;
  var day = document.getElementById("menu-day").value;
  var item = weeklyMenu[cuisine][day];

  document.getElementById("menu-bf").textContent = item.bf;
  document.getElementById("menu-lu").textContent = item.lu;
  document.getElementById("menu-sn").textContent = item.sn;
  document.getElementById("menu-dn").textContent = item.dn;
}

// ---------------- 6. 2026-27 FEE CALCULATOR ----------------
function calculateFee() {
  var messFee = Number(document.getElementById("calc-mess").value);
  var roomFee = Number(document.getElementById("calc-room").value);
  var hasEDB = document.getElementById("calc-edb").checked;

  if (hasEDB && roomFee > 0) {
    roomFee = roomFee - 10000;
  }

  var total = messFee + roomFee;
  var monthly = Math.round(total / 10);

  document.getElementById("total-fee").textContent = "₹" + total.toLocaleString("en-IN");
  document.getElementById("monthly-fee").textContent = "Approx. ₹" + monthly.toLocaleString("en-IN") + " / month";
}

// ---------------- 7. PACKING CHECKLIST COUNTER ----------------
function updateChecklist() {
  var boxes = document.getElementsByClassName("pack-box");
  var checkedCount = 0;

  for (var i = 0; i < boxes.length; i++) {
    if (boxes[i].checked) {
      checkedCount++;
    }
  }
  document.getElementById("pack-count").textContent = checkedCount + " / " + boxes.length;
}

// ---------------- 8. STUDENT REVIEWS ----------------
var reviews = [
  { name: "Simran Kaur", hostel: "GH-2", rating: 4, comment: "Clean dining hall and Sunday veg biryani + paneer dinner is great." },
  { name: "Ananya Nair", hostel: "GH-3", rating: 5, comment: "Dedicated South Indian mess option with idli/dosa and filter coffee feels like home." },
  { name: "Rohan Sharma", hostel: "BH-1", rating: 4, comment: "Aloo parantha breakfast and evening samosa + chai slot are really good." }
];

function renderReviews() {
  var list = document.getElementById("reviews-list");
  list.innerHTML = "";

  for (var i = 0; i < reviews.length; i++) {
    var r = reviews[i];
    var card = document.createElement("div");
    card.className = "review-card";

    var stars = "★".repeat(r.rating) + "☆".repeat(5 - r.rating);

    var title = document.createElement("strong");
    title.textContent = r.name + " (" + r.hostel + ") ";

    var starSpan = document.createElement("span");
    starSpan.className = "stars";
    starSpan.textContent = stars;

    var p = document.createElement("p");
    p.textContent = r.comment;

    card.appendChild(title);
    card.appendChild(starSpan);
    card.appendChild(p);
    list.appendChild(card);
  }
}

function addReview(event) {
  event.preventDefault();
  var name = document.getElementById("rev-name").value;
  var hostel = document.getElementById("rev-hostel").value;
  var rating = Number(document.getElementById("rev-rating").value);
  var comment = document.getElementById("rev-comment").value;

  reviews.unshift({ name: name, hostel: hostel, rating: rating, comment: comment });
  renderReviews();
  document.getElementById("review-form").reset();
}

// ---------------- 9. SIMPLE CHATBOT (LPU BUDDY) ----------------
function toggleChat() {
  var box = document.getElementById("chat-box");
  if (box.style.display === "block") {
    box.style.display = "none";
  } else {
    box.style.display = "block";
  }
}

function sendChat(event) {
  event.preventDefault();
  var input = document.getElementById("chat-input");
  var text = input.value.trim();
  if (text === "") return;

  var messages = document.getElementById("chat-messages");

  var userDiv = document.createElement("div");
  userDiv.className = "user-msg";
  userDiv.textContent = text;
  messages.appendChild(userDiv);

  var q = text.toLowerCase();
  var reply = "Try asking about: Block 34, mess menu, hostel fees, or banned items!";

  if (q.includes("menu") || q.includes("dinner") || q.includes("lunch")) {
    reply = "Mess timings: Breakfast 7:15 AM, Lunch 11:15 AM, Snacks 5:00 PM, Dinner 7:00 PM. Check the Weekly Menu section!";
  } else if (q.includes("34") || q.includes("cse")) {
    reply = "Block 34 is the School of CSE (11 min walk from Main Gate 1B, ₹10 by E-rickshaw).";
  } else if (q.includes("fee") || q.includes("cost") || q.includes("price")) {
    reply = "Standard 4-meal mess is ₹45,000/session and 4-Seater AC room is ₹1,03,000 (Total ₹1,48,000).";
  } else if (q.includes("ban") || q.includes("kettle") || q.includes("iron")) {
    reply = "Banned items in hostels: Electric kettle, clothes iron, immersion rod, induction & heater.";
  }

  var botDiv = document.createElement("div");
  botDiv.className = "bot-msg";
  botDiv.textContent = reply;
  messages.appendChild(botDiv);

  input.value = "";
  messages.scrollTop = messages.scrollHeight;
}

// ---------------- RUN ON PAGE LOAD ----------------
updateMessStatus();
filterBlocks();
updateMenu();
calculateFee();
renderReviews();

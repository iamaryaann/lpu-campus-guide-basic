// Basic JavaScript for LPU Campus Guide

// 1. Toggle Dark Mode
function toggleDarkMode() {
  document.body.classList.toggle("dark");
}

// 2. Show Live Mess Status using current time
function checkMessTime() {
  var now = new Date();
  var hour = now.getHours();
  var min = now.getMinutes();
  var total = hour * 60 + min;

  var statusText = document.getElementById("mess-status");

  if (total >= 435 && total < 570) {
    statusText.innerText = "Breakfast is OPEN (7:15 AM - 9:30 AM)";
  } else if (total >= 675 && total < 900) {
    statusText.innerText = "Lunch is OPEN (11:15 AM - 3:00 PM)";
  } else if (total >= 1020 && total < 1080) {
    statusText.innerText = "Tea & Snacks OPEN (5:00 PM - 6:00 PM)";
  } else if (total >= 1140 && total < 1260) {
    statusText.innerText = "Dinner is OPEN (7:00 PM - 9:00 PM)";
  } else {
    statusText.innerText = "Mess is CLOSED right now (Opens at 7:15 AM, 11:15 AM, 5:00 PM, 7:00 PM)";
  }
}

// 3. Campus Block Finder (Array + For Loop + Search)
var blocks = [
  { name: "Block 32 - Admission & UMS Office", zone: "Admin", gate: "Main Gate 1A (6 min)", info: "Fresher reporting, ID card & fee desk." },
  { name: "Block 34 - Computer Science (CSE)", zone: "Academic", gate: "Main Gate 1B (11 min)", info: "CSE labs, placement cell & Nescafe." },
  { name: "Block 33 & 36 - ECE & Mechanical", zone: "Academic", gate: "Main Gate 1B (12 min)", info: "Electronics labs & workshops." },
  { name: "Block 14 - School of Business", zone: "Academic", gate: "Main Gate 1A (7 min)", info: "BBA, MBA & B.Com classrooms." },
  { name: "Block 15 - Uni Mall & Food Court", zone: "Facility", gate: "Main Gate 1A (8 min)", info: "Food stalls, ATMs, stationery & salon." },
  { name: "Block 37 - Central Library", zone: "Academic", gate: "Main Gate 1B (10 min)", info: "9-storey library & silent reading rooms." },
  { name: "Block 6 - Uni Hospital (24x7)", zone: "Facility", gate: "Main Gate 1A (4 min)", info: "Doctors, pharmacy & ambulance." },
  { name: "BH-1 to BH-8 - Boys Hostels", zone: "Hostels", gate: "Gate 1B / Gate 2 (13 min)", info: "AC & cooler rooms, mess & gym." },
  { name: "GH-1 to GH-6 - Girls Hostels", zone: "Hostels", gate: "Main Gate 1A (8 min)", info: "Biometric entry, mess & study room." },
  { name: "Unipolis & Indoor Stadium", zone: "Facility", gate: "Gate 1A / Gate 2", info: "Auditorium, pool & sports courts." }
];

function searchBlocks() {
  var text = document.getElementById("search-input").value.toLowerCase();
  var zone = document.getElementById("zone-select").value;
  var resultDiv = document.getElementById("block-results");

  var output = "";

  for (var i = 0; i < blocks.length; i++) {
    var b = blocks[i];
    var matchZone = (zone === "all" || b.zone === zone);
    var matchText = b.name.toLowerCase().includes(text) || b.info.toLowerCase().includes(text);

    if (matchZone && matchText) {
      output += '<div class="block-item">';
      output += '<h3>' + b.name + '</h3>';
      output += '<p><strong>Zone:</strong> ' + b.zone + '</p>';
      output += '<p><strong>Nearest Gate:</strong> ' + b.gate + '</p>';
      output += '<p>' + b.info + '</p>';
      output += '</div>';
    }
  }

  if (output === "") {
    output = "<p>No block found. Try searching Block 34, CSE, or Hostel.</p>";
  }

  resultDiv.innerHTML = output;
}

// 4. Weekly Menu Viewer
var menuData = {
  north: {
    mon: { bf: "Aloo Parantha, Curd, Tea", lu: "Rajmah, Aloo Jeera, Rice, Chapati", sn: "Samosa & Chai", dn: "Dal Makhani, Mix Veg, Rice, Kheer" },
    tue: { bf: "Veg Poha, Toast, Milk & Tea", lu: "Kadhi Pakora, Aloo Gobhi, Rice", sn: "Bread Pakora & Tea", dn: "Yellow Dal, Matar Paneer, Gulab Jamun" },
    wed: { bf: "Gobhi Parantha, Curd, Tea", lu: "Amritsari Chole, Pulao, Raita", sn: "Veg Maggi & Coffee", dn: "Dal Fry, Bhindi, Rice, Chapati" },
    thu: { bf: "Puri Bhaji, Dalia, Tea", lu: "Black Chana, Lauki Kofta, Rice", sn: "Kachori & Masala Chai", dn: "Dal, Kadai Paneer, Rice, Halwa" },
    fri: { bf: "Stuffed Kulcha, Milk, Tea", lu: "Rajmah, Aloo Matar, Jeera Rice", sn: "Aloo Tikki & Tea", dn: "Dal Tadka, Dum Aloo, Custard" },
    sat: { bf: "Ajwain Parantha, Bhaji, Tea", lu: "White Chana, Veg Pulao, Raita", sn: "Bhel Puri & Tea", dn: "Dal Makhani, Veg Manchurian, Noodles" },
    sun: { bf: "Chole Bhature, Lassi, Tea", lu: "Special Veg Biryani, Raita, Papad", sn: "Grilled Sandwich & Coffee", dn: "Dal Tadka, Shahi Paneer, Ice Cream" }
  },
  south: {
    mon: { bf: "Idli, Medu Vada, Sambar, Coffee", lu: "Sambar, Rasam, Cabbage Poriyal, Rice", sn: "Onion Bajji & Tea", dn: "Tomato Pappu, Veg Kurma, Lemon Rice" },
    tue: { bf: "Masala Dosa, Sambar, Chutney", lu: "Kara Kuzhambu, Beans Poriyal, Rice", sn: "Masala Vada & Tea", dn: "Dal Fry, Paneer Chettinad, Banana" },
    wed: { bf: "Rava Upma, Chutney, Coffee", lu: "Sambar, Aloo Podimas, Rasam, Rice", sn: "Sweet Corn Sundal & Tea", dn: "Spinach Dal, Tamarind Rice, Chapati" },
    thu: { bf: "Onion Uttapam, Sambar, Tea", lu: "Mor Kuzhambu, Beetroot Poriyal, Rice", sn: "Mysore Bonda & Tea", dn: "Toor Dal, Paneer Masala, Jeera Rice" },
    fri: { bf: "Pongal, Vada, Sambar, Coffee", lu: "Veg Sambar, Tindora Fry, Rasam", sn: "Veg Puff & Tea", dn: "Dal Tadka, Avial, Semiya Payasam" },
    sat: { bf: "Set Dosa, Veg Sagu, Coffee", lu: "Vatha Kuzhambu, Rasam, Curd Rice", sn: "Murukku & Ginger Chai", dn: "Tomato Dal, Gobi Masala, Fried Rice" },
    sun: { bf: "Paper Roast Dosa, Sambar, Coffee", lu: "Veg Dum Biryani, Raita, Papad", sn: "Banana Bajji & Tea", dn: "Sambar, Paneer Butter Masala, Sweet" }
  }
};

function showMenu() {
  var cuisine = document.getElementById("cuisine-select").value;
  var day = document.getElementById("day-select").value;
  var todayMenu = menuData[cuisine][day];

  document.getElementById("m-bf").innerText = todayMenu.bf;
  document.getElementById("m-lu").innerText = todayMenu.lu;
  document.getElementById("m-sn").innerText = todayMenu.sn;
  document.getElementById("m-dn").innerText = todayMenu.dn;
}

// 5. Hostel & Mess Fee Calculator
function calculateTotal() {
  var messCost = Number(document.getElementById("mess-plan").value);
  var roomCost = Number(document.getElementById("room-type").value);
  var discount = document.getElementById("early-discount").checked;

  if (discount && roomCost > 0) {
    roomCost = roomCost - 10000;
  }

  var total = messCost + roomCost;
  var perMonth = Math.round(total / 10);

  document.getElementById("fee-result").innerText =
    "Estimated Total: Rs. " + total + " (Approx. Rs. " + perMonth + " / month)";
}

// 6. Packing Checklist Counter
function countItems() {
  var boxes = document.getElementsByClassName("item-check");
  var count = 0;

  for (var i = 0; i < boxes.length; i++) {
    if (boxes[i].checked) {
      count = count + 1;
    }
  }

  document.getElementById("pack-progress").innerText = count + " / " + boxes.length;
}

// 7. Student Reviews
var reviewList = [
  { name: "Simran Kaur", hostel: "GH-2", text: "Clean mess and Sunday veg biryani is very good." },
  { name: "Ananya Nair", hostel: "GH-3", text: "South Indian mess has nice idli, dosa and coffee." },
  { name: "Rohan Sharma", hostel: "BH-1", text: "Aloo parantha breakfast and evening samosa are great." }
];

function displayReviews() {
  var box = document.getElementById("reviews-container");
  box.innerHTML = "";

  for (var i = 0; i < reviewList.length; i++) {
    var r = reviewList[i];
    var div = document.createElement("div");
    div.className = "review-item";

    var heading = document.createElement("strong");
    heading.innerText = r.name + " (" + r.hostel + ")";

    var para = document.createElement("p");
    para.innerText = r.text;

    div.appendChild(heading);
    div.appendChild(para);
    box.appendChild(div);
  }
}

function addReview() {
  var name = document.getElementById("rev-name").value;
  var hostel = document.getElementById("rev-hostel").value;
  var text = document.getElementById("rev-text").value;

  if (name === "" || text === "") {
    alert("Please enter your name and review!");
    return;
  }

  reviewList.unshift({ name: name, hostel: hostel, text: text });
  displayReviews();

  document.getElementById("rev-name").value = "";
  document.getElementById("rev-text").value = "";
}

// Run initial functions when page opens
checkMessTime();
searchBlocks();
showMenu();
calculateTotal();
displayReviews();

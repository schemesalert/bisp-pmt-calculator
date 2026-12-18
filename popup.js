"use strict";

const CUTOFF = 32;

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}
function incomeScore(income) {
  if (income < 15000) return -6;
  if (income <= 30000) return -2;
  if (income <= 65000) return 4;
  return 15;
}
function ownershipScore(ownership) {
  if (ownership === "rent") return -5;
  if (ownership === "government") return -2;
  if (ownership === "own") return 3;
  return 0;
}
function houseTypeScore(type) {
  if (type === "kacha") return -6;
  if (type === "semi") return -1;
  if (type === "pakka") return 4;
  return 0;
}
function employmentScore(status) {
  if (status === "unemployed") return -8;
  if (status === "labor") return -5;
  if (status === "private") return 3;
  if (status === "government") return 12;
  return 0;
}
function familySizeScore(familyMembers) {
  if (familyMembers <= 2) return 3;
  if (familyMembers <= 4) return 0;
  if (familyMembers <= 7) return -4;
  return -7;
}
function builtMarlaScore(builtMarla) {
  if (builtMarla <= 3) return -5;
  if (builtMarla <= 5) return -2;
  if (builtMarla <= 10) return 2;
  return 5;
}
function agriculturalLandScore(agriLand) {
  if (agriLand <= 0) return -4;
  if (agriLand <= 2) return 0;
  if (agriLand <= 5) return 5;
  return 10;
}
function assetsScore() {
  const weights = { motorcycle: 4, car: 12 };
  let total = 0;
  document.querySelectorAll('input[name="assets"]:checked').forEach(function (item) {
    total += weights[item.value] || 0;
  });
  return total;
}
function abroadScore(status) {
  return status === "yes" ? 15 : 0;
}
function getEligibility(minScore, maxScore) {
  if (maxScore < CUTOFF) return { text: "Likely Eligible", cls: "badge good" };
  if (minScore > CUTOFF) return { text: "Less Likely", cls: "badge bad" };
  return { text: "Possible", cls: "badge mid" };
}
function getChance(maxScore) {
  if (maxScore < 25) return { text: "High Probability", cls: "badge good" };
  if (maxScore <= 32) return { text: "Medium Probability", cls: "badge mid" };
  return { text: "Low Probability", cls: "badge bad" };
}
function getTips(maxScore) {
  if (maxScore > 32) return [
    "Update income and asset details if anything is outdated.",
    "Incorrect income or assets can artificially inflate your score.",
    "Confirm your official status through the BISP 8171 service or nearest BISP office."
  ];
  if (maxScore >= 25) return [
    "You may still qualify after formal NSER verification.",
    "Double-check your asset declarations before registering."
  ];
  return [
    "You are likely eligible based on this estimate.",
    "Proceed to the nearest BISP office for final confirmation."
  ];
}

document.getElementById("pmtForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const form = e.target;
  if (!form.checkValidity()) { form.reportValidity(); return; }

  const income = Number(document.getElementById("income").value);
  const familyMembers = Number(document.getElementById("familyMembers").value);
  const ownership = document.getElementById("ownership").value;
  const houseType = document.getElementById("houseType").value;
  const builtMarla = Number(document.getElementById("builtMarla").value);
  const agriLand = Number(document.getElementById("agriLand").value);
  const employment = document.getElementById("employment").value;
  const abroad = document.getElementById("abroad").value;

  let total = 20;
  total += incomeScore(income);
  total += ownershipScore(ownership);
  total += houseTypeScore(houseType);
  total += familySizeScore(familyMembers);
  total += builtMarlaScore(builtMarla);
  total += agriculturalLandScore(agriLand);
  total += employmentScore(employment);
  total += abroadScore(abroad);
  total += assetsScore();

  const pmtValue = clamp(total, 0, 100);
  const minScore = clamp(pmtValue - 3, 0, 100);
  const maxScore = clamp(pmtValue + 3, 0, 100);

  document.getElementById("scoreText").textContent = pmtValue;

  const eligibility = getEligibility(minScore, maxScore);
  const eligibilityEl = document.getElementById("eligibilityStatus");
  eligibilityEl.textContent = eligibility.text;
  eligibilityEl.className = eligibility.cls;

  const chance = getChance(maxScore);
  const chanceEl = document.getElementById("chanceBadge");
  chanceEl.textContent = chance.text;
  chanceEl.className = chance.cls;

  const range = document.getElementById("userRange");
  range.style.width = pmtValue + "%";
  range.className = "range-fill" + (pmtValue > CUTOFF ? " high" : "");

  const tipsList = document.getElementById("tipsList");
  tipsList.innerHTML = "";
  getTips(maxScore).forEach(function (tip) {
    const li = document.createElement("li");
    li.textContent = tip;
    tipsList.appendChild(li);
  });

  document.getElementById("resultPanel").hidden = false;
});

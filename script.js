const DASHBOARD_KEY = "ebikeRepairToolkit.dashboard";

const defaults = {
  dashboard: {
    model: "JIMOVE MC Pro 3.0",
    batterySpec: "48V 19.2Ah",
    controllerSpec: "48V, rated 5A, maximum 13A",
    voltage: "50.0",
    note: ""
  },
  battery: {
    nominal: 48,
    full: 54.6,
    low: 40,
    current: "50.0",
    ah: 19.2,
    charger: 3,
    accessoryLoad: 0,
    usageHours: 1
  }
};

const accessories = [
  ["CarPlay display", 10],
  ["USB-A charger", 18],
  ["USB-C PD charger", 30],
  ["Wireless phone charger", 15],
  ["LED headlight", 20],
  ["Auxiliary spotlight", 20],
  ["Brake light", 5],
  ["Tail light", 5],
  ["Turn signal kit", 10],
  ["Hazard lights", 10],
  ["LED strip", 10],
  ["Underbody light", 15],
  ["Electric horn", 30],
  ["GPS tracker", 3],
  ["Dash camera", 8],
  ["Rear camera", 5],
  ["TPMS display", 3],
  ["Voltmeter", 2],
  ["Cooling fan", 2],
  ["Alarm system", 5]
];

const $ = (id) => document.getElementById(id);

function numberValue(id) {
  const value = Number($(id).value);
  return Number.isFinite(value) ? value : 0;
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function estimatedPercent(voltage, low, full) {
  if (full <= low) return 0;
  return clamp(((voltage - low) / (full - low)) * 100, 0, 100);
}

function formatNumber(value, decimals = 1) {
  if (!Number.isFinite(value)) return "--";
  return value.toFixed(decimals);
}

function saveDashboard() {
  const data = {
    model: $("dashModel").value,
    batterySpec: $("dashBatterySpec").value,
    controllerSpec: $("dashControllerSpec").value,
    voltage: numberValue("dashVoltage"),
    note: $("dashNote").value
  };
  localStorage.setItem(DASHBOARD_KEY, JSON.stringify(data));
  $("storageStatus").textContent = "Saved locally";
}

function loadDashboard() {
  let stored = {};
  try {
    stored = JSON.parse(localStorage.getItem(DASHBOARD_KEY)) || {};
  } catch {
    stored = {};
  }
  const data = { ...defaults.dashboard, ...stored };
  $("dashModel").value = data.model;
  $("dashBatterySpec").value = data.batterySpec;
  $("dashControllerSpec").value = data.controllerSpec;
  $("dashVoltage").value = Number.isFinite(Number(data.voltage)) ? Number(data.voltage).toFixed(1) : defaults.dashboard.voltage;
  $("dashNote").value = data.note;
}

function updateDashboard() {
  const percent = estimatedPercent(numberValue("dashVoltage"), defaults.battery.low, defaults.battery.full);
  const totalWh = defaults.battery.nominal * defaults.battery.ah;
  const remainingWh = totalWh * (percent / 100);

  $("dashPercent").textContent = `${formatNumber(percent, 0)}% estimate`;
  $("dashWh").textContent = `${formatNumber(remainingWh, 0)} Wh`;
  $("dashMeter").style.width = `${percent}%`;
  saveDashboard();
}

function updateBatteryCalculator() {
  const nominal = numberValue("batteryNominal");
  const full = numberValue("batteryFull");
  const low = numberValue("batteryLow");
  const current = numberValue("batteryCurrent");
  const ah = numberValue("batteryAh");
  const charger = numberValue("chargerCurrent");
  const accessoryLoad = numberValue("accessoryLoad");
  const usageHours = numberValue("usageHours");

  const totalWh = nominal * ah;
  const percent = estimatedPercent(current, low, full);
  const remainingWh = totalWh * (percent / 100);
  const accessoryWh = accessoryLoad * usageHours;
  const accessoryPercent = totalWh > 0 ? (accessoryWh / totalWh) * 100 : 0;
  const ampHoursToFull = ah * ((100 - percent) / 100);
  const chargeTime = charger > 0 ? ampHoursToFull / charger : 0;

  $("totalWh").textContent = `${formatNumber(totalWh, 0)} Wh`;
  $("remainingPercent").textContent = `${formatNumber(percent, 0)}% estimate`;
  $("remainingWh").textContent = `${formatNumber(remainingWh, 0)} Wh`;
  $("accessoryWh").textContent = `${formatNumber(accessoryWh, 0)} Wh`;
  $("accessoryPercent").textContent = `${formatNumber(accessoryPercent, 1)}% estimate`;
  $("chargeTime").textContent = charger > 0 ? `${formatNumber(chargeTime, 1)} h estimate` : "No charger current";
}

function renderAccessories() {
  const list = $("accessoryList");
  accessories.forEach(([name, watts], index) => {
    const item = document.createElement("div");
    item.className = "accessory-item";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.id = `accessory-${index}`;
    checkbox.dataset.index = String(index);

    const label = document.createElement("label");
    label.className = "accessory-name";
    label.htmlFor = checkbox.id;
    label.textContent = name;

    const power = document.createElement("input");
    power.className = "power-input";
    power.type = "number";
    power.id = `accessory-power-${index}`;
    power.inputMode = "decimal";
    power.min = "0";
    power.step = "1";
    power.value = watts;
    power.setAttribute("aria-label", `${name} power in watts`);

    checkbox.addEventListener("change", updateUpgradeAdvisor);
    power.addEventListener("input", updateUpgradeAdvisor);

    item.append(checkbox, label, power);
    list.appendChild(item);
  });
}

function roundedFuse(inputCurrent) {
  const margin = inputCurrent * 1.35;
  const commonFuses = [3, 5, 7.5, 10, 15, 20, 25, 30];
  return commonFuses.find((fuse) => fuse >= margin) || Math.ceil(margin);
}

function updateUpgradeAdvisor() {
  const selectedItems = [...document.querySelectorAll(".accessory-item")];
  const totalLoad = selectedItems.reduce((sum, item) => {
    const checked = item.querySelector('input[type="checkbox"]').checked;
    const watts = Number(item.querySelector(".power-input").value);
    return checked && Number.isFinite(watts) ? sum + Math.max(watts, 0) : sum;
  }, 0);

  const outputCurrent = totalLoad / 12;
  const inputCurrent = totalLoad > 0 ? totalLoad / (48 * 0.9) : 0;
  const batteryWh = 48 * 19.2;
  const hourPercent = batteryWh > 0 ? (totalLoad / batteryWh) * 100 : 0;

  $("upgradeLoad").textContent = `${formatNumber(totalLoad, 0)} W`;
  $("outputCurrent").textContent = `${formatNumber(outputCurrent, 1)} A`;
  $("inputCurrent").textContent = `${formatNumber(inputCurrent, 2)} A`;
  $("hourEnergy").textContent = `${formatNumber(totalLoad, 0)} Wh`;
  $("hourPercent").textContent = `${formatNumber(hourPercent, 1)}%`;

  let status = "LOW LOAD";
  let statusClass = "low";
  let converter = "48V to 12V 10A";
  let fuse = "5A";
  let connector = "XT30";
  let wire = "1.0-1.5 mm²";
  let impact = "Low";

  if (totalLoad > 120) {
    status = "HIGH LOAD - REDUCE ACCESSORIES";
    statusClass = "high";
    converter = "Reduce simultaneous accessories before choosing converter";
    fuse = "Recalculate after load reduction";
    connector = "Do not finalize connector until load is reduced";
    wire = "Do not finalize wire size until load is reduced";
    impact = "High";
  } else if (totalLoad > 80) {
    const calculatedFuse = roundedFuse(inputCurrent);
    status = "MODERATE LOAD";
    statusClass = "moderate";
    converter = "48V to 12V 15A";
    fuse = `${calculatedFuse}A calculated with margin`;
    connector = inputCurrent <= 5 ? "XT30" : "XT60";
    wire = "At least 1.5 mm²";
    impact = "Moderate";
  }

  const banner = $("safetyStatus");
  banner.textContent = status;
  banner.className = `status-banner ${statusClass}`;
  $("recConverter").textContent = converter;
  $("recFuse").textContent = fuse;
  $("recConnector").textContent = connector;
  $("recWire").textContent = wire;
  $("impactLevel").textContent = impact;
}

function setupTabs() {
  document.querySelectorAll(".nav-btn").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".nav-btn").forEach((btn) => btn.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach((panel) => panel.classList.remove("active"));
      button.classList.add("active");
      $(button.dataset.tab).classList.add("active");
    });
  });
}

function setupInputs() {
  const dashboardInputs = ["dashModel", "dashBatterySpec", "dashControllerSpec", "dashVoltage", "dashNote"];
  dashboardInputs.forEach((id) => $(id).addEventListener("input", updateDashboard));

  $("batteryNominal").value = defaults.battery.nominal;
  $("batteryFull").value = defaults.battery.full;
  $("batteryLow").value = defaults.battery.low;
  $("batteryCurrent").value = defaults.battery.current;
  $("batteryAh").value = defaults.battery.ah;
  $("chargerCurrent").value = defaults.battery.charger;
  $("accessoryLoad").value = defaults.battery.accessoryLoad;
  $("usageHours").value = defaults.battery.usageHours;

  [
    "batteryNominal",
    "batteryFull",
    "batteryLow",
    "batteryCurrent",
    "batteryAh",
    "chargerCurrent",
    "accessoryLoad",
    "usageHours"
  ].forEach((id) => $(id).addEventListener("input", updateBatteryCalculator));
}

function init() {
  setupTabs();
  loadDashboard();
  setupInputs();
  renderAccessories();
  updateDashboard();
  updateBatteryCalculator();
  updateUpgradeAdvisor();
}

document.addEventListener("DOMContentLoaded", init);

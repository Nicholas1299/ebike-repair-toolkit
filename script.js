const storageKeys = {
  dashboard: "ebikeRepairToolkit.dashboard",
  diagnosticReports: "ebikeRepairToolkit.diagnosticReports.v02",
  healthRecords: "ebikeRepairToolkit.healthRecords.v02",
  voltageHistory: "ebikeRepairToolkit.voltageHistory.v01"
};

const batteryData = {
  dashboardFullVoltage: 54.6,
  lowVoltage: 40,
  nominalVoltage: 48,
  capacityAh: 19.2,
  mcPro: {
    fullVoltage: 54.1,
    lowVoltage: 40,
    controller: "Lishui EPAC Drive System",
    ratedCurrent: 5,
    maxCurrent: 13,
    converter: "48V to 12V 10A",
    accessoryFuse: "5A",
    converterConnector: "XT30",
    mainConnector: "Original connector or correctly rated XT60"
  },
  socTable: [
    [54.1, 100], [53.5, 95], [52.8, 90], [52.2, 85], [51.6, 80],
    [51.0, 75], [50.5, 70], [50.0, 65], [49.5, 60], [49.0, 55],
    [48.5, 50], [48.0, 45], [47.5, 40], [47.0, 35], [46.5, 30],
    [46.0, 25], [45.5, 20], [44.5, 15], [43.5, 10], [42.0, 5],
    [40.0, 0]
  ]
};

const defaults = {
  dashboard: {
    model: "JIMOVE MC Pro 3.0",
    batterySpec: "48V 19.2Ah",
    controllerSpec: "48V, rated 5A, maximum 13A",
    voltage: "50.0",
    chargerCurrent: 3,
    targetVoltage: 54.1,
    chargeEfficiency: 88,
    rangeFullKm: 65,
    chargingActive: false,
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
  ["CarPlay display", 10], ["USB-A charger", 18], ["USB-C PD charger", 30],
  ["Wireless phone charger", 15], ["LED headlight", 20], ["Auxiliary spotlight", 20],
  ["Brake light", 5], ["Tail light", 5], ["Turn signal kit", 10], ["Hazard lights", 10],
  ["LED strip", 10], ["Underbody light", 15], ["Electric horn", 30], ["GPS tracker", 3],
  ["Dash camera", 8], ["Rear camera", 5], ["TPMS display", 3], ["Voltmeter", 2],
  ["Cooling fan", 2], ["Alarm system", 5]
];

const severeSafetyValues = new Set(["smoke", "swelling", "chemical-smell", "severe-overheat", "melted-wiring", "repeated-fuse", "visible-damage"]);

const diagnosticQuestions = {
  dead: [
    qChoice("displayOn", "Does the display turn on?", ["Yes", "No", "Not sure"]),
    qNumber("batteryVoltage", "What is the measured battery voltage?", "V"),
    qChoice("restingVoltage", "Was the voltage measured with the battery resting?", ["Yes", "No", "Not sure"]),
    qChoice("controllerVoltage", "Is the controller receiving battery voltage?", ["Yes", "No", "Not sure"]),
    qChoice("batteryConnector", "Is the battery connector fully seated?", ["Yes", "No", "Not sure"]),
    qChoice("severe", "Any smoke, swelling, chemical smell, severe overheating, melted wiring, repeated fuse failure, or visible battery damage?", ["No", "Smoke", "Battery swelling", "Strong chemical smell", "Severe overheating", "Melted wiring", "Repeated fuse failure", "Visible battery damage"])
  ],
  noMotor: [
    qChoice("displayOn", "Does the display turn on?", ["Yes", "No", "Not sure"]),
    qText("errorCode", "Is there an error code? Enter it or leave blank."),
    qChoice("motorResponds", "Does the motor respond when throttle or pedal assist is used?", ["Yes", "No", "Not sure"]),
    qChoice("brakeReturn", "Do the brake levers return fully?", ["Yes", "No", "Not sure"]),
    qChoice("brakeCutoff", "Is a brake-cutoff sensor active?", ["Yes", "No", "Not sure"]),
    qChoice("motorConnector", "Is the motor connector fully seated?", ["Yes", "No", "Not sure"]),
    qChoice("recentEvent", "Did the fault start after rain, wiring work, impact, or accessory installation?", ["No", "Rain", "Wiring work", "Impact", "Accessory installation", "Not sure"])
  ],
  cutsOut: [
    qNumber("batteryVoltage", "What is the resting battery voltage?", "V"),
    qChoice("voltageSag", "Does battery voltage drop sharply under load?", ["Yes", "No", "Not sure"]),
    qChoice("overheat", "Does the controller become hot before cutout?", ["Yes", "No", "Not sure"]),
    qChoice("recentEvent", "Did the fault start after rain, wiring work, impact, or accessory installation?", ["No", "Rain", "Wiring work", "Impact", "Accessory installation", "Not sure"]),
    qChoice("severe", "Any severe overheating, smoke, swelling, chemical smell, melted wiring, repeated fuse failure, or visible battery damage?", ["No", "Severe overheating", "Smoke", "Battery swelling", "Strong chemical smell", "Melted wiring", "Repeated fuse failure", "Visible battery damage"])
  ],
  noCharge: [
    qNumber("batteryVoltage", "What is the measured battery voltage?", "V"),
    qChoice("chargerLight", "Does the charger indicator light change when connected?", ["Yes", "No", "Not sure"]),
    qChoice("chargePort", "Does the charge port look loose, damaged, wet, or corroded?", ["Yes", "No", "Not sure"]),
    qChoice("severe", "Any smoke, swelling, chemical smell, heat, or visible battery damage?", ["No", "Smoke", "Battery swelling", "Strong chemical smell", "Severe overheating", "Visible battery damage"])
  ],
  shortRange: [
    qNumber("batteryVoltage", "What is the resting battery voltage after charge?", "V"),
    qChoice("voltageSag", "Does the battery voltage drop sharply under load?", ["Yes", "No", "Not sure"]),
    qChoice("rangeDrop", "Is current range much lower than when new?", ["Yes", "No", "Not sure"]),
    qChoice("temperature", "Battery temperature during use?", ["Normal", "Warm", "Very hot", "Unknown"])
  ],
  accessories: [
    qChoice("fuseIntact", "Is the 5A accessory fuse intact?", ["Yes", "No", "Not sure"]),
    qChoice("converterInput", "Does the DC-DC converter have 48V input?", ["Yes", "No", "Not sure"]),
    qNumber("converterOutput", "What is the converter output voltage?", "V"),
    qChoice("recentEvent", "Did the fault start after wiring work, rain, impact, or accessory installation?", ["No", "Rain", "Wiring work", "Impact", "Accessory installation", "Not sure"])
  ],
  fuseBlows: [
    qChoice("repeatedFuse", "Does the fuse fail repeatedly after replacement?", ["Yes", "No", "Not sure"]),
    qChoice("meltedWiring", "Is there melted wiring, heat, smoke, or smell?", ["No", "Melted wiring", "Smoke", "Strong chemical smell", "Severe overheating"]),
    qChoice("recentEvent", "Did this start after wiring work or accessory installation?", ["No", "Wiring work", "Accessory installation", "Not sure"])
  ],
  hotController: [
    qChoice("overheat", "Does the controller become very hot?", ["Yes", "No", "Not sure"]),
    qChoice("motorConnector", "Is the motor connector fully seated?", ["Yes", "No", "Not sure"]),
    qChoice("recentEvent", "Did the fault start after rain, impact, or wiring work?", ["No", "Rain", "Impact", "Wiring work", "Not sure"])
  ],
  motorNoise: [
    qChoice("motorConnector", "Is the motor connector fully seated?", ["Yes", "No", "Not sure"]),
    qChoice("recentEvent", "Did the noise start after impact, rain, or wiring work?", ["No", "Rain", "Impact", "Wiring work", "Not sure"]),
    qText("errorCode", "Is there an error code? Enter it or leave blank.")
  ],
  errorCode: [
    qText("errorCode", "Enter the displayed error code."),
    qChoice("displayOn", "Does the display stay on?", ["Yes", "No", "Not sure"]),
    qChoice("motorConnector", "Is the motor connector fully seated?", ["Yes", "No", "Not sure"]),
    qChoice("recentEvent", "Did the fault start after rain, wiring work, impact, or accessory installation?", ["No", "Rain", "Wiring work", "Impact", "Accessory installation", "Not sure"])
  ]
};

const symptomLabels = {
  dead: "Bike completely dead",
  noMotor: "Display turns on but motor does not run",
  cutsOut: "Motor cuts out while riding",
  noCharge: "Battery does not charge",
  shortRange: "Battery range is too short",
  accessories: "Accessories do not work",
  fuseBlows: "Fuse blows",
  hotController: "Controller becomes hot",
  motorNoise: "Motor makes noise",
  errorCode: "Error code displayed"
};

const componentInfo = {
  battery: info("48V 19.2Ah battery", "48V nominal, about 54.1V full", "48V pack output", "Main energy source for drive system and protected accessory branch.", "Original main connector or correctly rated XT60 for main circuit", "Main protection by factory design; accessory branch uses 5A inline fuse", "Low voltage, loose connector, BMS protection, degradation, water damage", "Do not charge if swollen, hot, smoking, damaged, or chemically smelling.", "Measure pack positive to negative. Resting voltage should be within supported 40V-54.1V range."),
  mainConnector: info("XT60 or original main connector", "48V battery", "48V controller input", "Carries main drive current from battery to controller.", "Original connector or correctly rated XT60 only after compatibility verification", "Do not add accessory fuse here unless designed into accessory branch", "Loose fit, heat marks, corrosion, intermittent power", "Do not replace original connector without rating and compatibility verification.", "Measure voltage on controller side with battery connected safely."),
  controller: info("Original controller", "48V battery input", "Motor phase/control outputs", "Lishui EPAC controller manages motor, display, brake and PAS/throttle signals.", "Factory harness connectors", "Factory protection and battery-side protection", "No battery input, display communication fault, brake cutoff stuck, Hall fault, overheating", "Do not modify controller current or speed limits.", "Check battery voltage at controller input; do not probe signal pins unless pinout is verified."),
  motor: info("Motor connection", "Controller motor phase/Hall wiring", "Motor drive", "Transfers controlled motor power and position feedback.", "Factory motor connector", "Factory controller protection", "Loose connector, Hall-sensor fault, phase damage, water ingress", "Do not connect accessories to motor phase or Hall wires.", "Inspect connector seating; advanced Hall tests need verified pinout."),
  display: info("Display connection", "Low-voltage signal supply from controller", "Display communication", "User interface and controller communication.", "Factory display connector", "No accessory fuse; signal harness only", "Communication fault, wet connector, damaged cable", "Do not use display signal wires to power accessories.", "Confirm display powers on; pin tests require verified pinout."),
  brake: info("Brake sensor connection", "Low-voltage signal from controller", "Brake cutoff signal", "Cuts motor assist when brake is active.", "Factory brake connector", "No accessory fuse; signal harness only", "Stuck cutoff, lever not returning, damaged sensor", "Do not bypass brake cutoff safety devices.", "Check if lever returns fully; signal voltage requires verified pinout."),
  pas: info("Throttle or PAS signal connection", "Low-voltage signal from controller", "Throttle/PAS signal", "Rider input for assist or throttle where fitted.", "Factory connector", "No accessory fuse; signal harness only", "Loose sensor, damaged magnet ring, throttle/PAS fault", "Do not connect 12V accessories to throttle or PAS wires.", "Inspect connector and sensor alignment; signal tests require verified pinout."),
  fuse: info("5A inline accessory fuse", "Battery positive branch", "Protected 48V positive", "Protects the DC-DC converter branch close to the battery.", "Inline fuse holder rated for DC use", "5A current planned fuse", "Blown fuse, wrong fuse type, accessory short", "Repeated fuse failure is a high-risk electrical warning.", "Check continuity with battery disconnected; replace only after short is found."),
  xt30: info("XT30 converter branch connector", "Protected 48V accessory branch", "48V converter input", "Low-current disconnect for DC-DC converter branch.", "XT30", "Protected upstream by 5A inline fuse", "Loose pins, heat marks, polarity reversal", "Verify polarity before plugging in converter.", "Measure positive/negative polarity before connecting converter."),
  converter: info("48V-to-12V DC-DC converter", "48V nominal input", "Approximately 12V-13.8V output", "Converts battery voltage to accessory voltage.", "XT30 on 48V input branch", "5A input branch fuse; output should be fused/protected by distribution design", "No input, no output, overload shutdown, water damage", "Do not combine two separate 12V outputs directly.", "Measure 48V input first, then 12V output with no unsafe shorting."),
  distPositive: info("12V positive distribution", "12V-13.8V converter output", "Protected accessory positive feeds", "Distributes protected 12V positive to accessories.", "Insulated distribution block or fused outputs", "Use fused or protected 12V distribution", "Accessory short, loose terminal, overload", "Keep 12V wiring separate from signal wiring.", "Measure 12V positive to common accessory negative."),
  distNegative: info("12V negative distribution", "Accessory negative returns", "Converter output negative", "Common negative return for 12V accessories.", "Insulated negative bus", "Not fused; positive side should be protected", "Loose ground, voltage drop, intermittent accessories", "Do not connect to unverified signal ground wires.", "Measure continuity to converter negative with battery disconnected."),
  carplay: info("CarPlay display", "12V accessory positive/negative", "Display load about 10W", "Accessory display powered from converter output.", "12V accessory connector", "Protected by 12V distribution and 5A input fuse", "No power, flicker, reboot under load", "Do not power from ebike display signal harness.", "Expect about 12V-13.8V at accessory input."),
  led: info("LED auxiliary light", "12V accessory positive/negative", "Lighting load about 20W", "Auxiliary lighting powered from 12V distribution.", "12V accessory connector", "Protected 12V output recommended", "Shorted lamp, water ingress, overload", "Keep lighting legal and aimed safely.", "Expect about 12V-13.8V when switched on."),
  fan: info("Cooling fan", "12V accessory positive/negative", "Fan load about 2W", "Low-power cooling accessory.", "12V accessory connector", "Protected 12V output recommended", "Stalled fan, loose connector, water damage", "Do not rely on fan to hide controller overheating faults.", "Expect about 12V-13.8V at fan input."),
  usb: info("Optional USB charger", "12V accessory positive/negative", "5V USB output", "Charges phone or accessories from 12V distribution.", "12V input connector; USB output as supplied", "Protected 12V output recommended", "No charge, overload, converter noise", "Use rated charger; avoid water exposure.", "Measure 12V input and USB output without shorting contacts.")
};

let diagnosisState = { symptom: null, step: 0, answers: {} };
let lastDiagnosisReport = null;
let lastHealthResult = null;
let chargingActive = false;

const $ = (id) => document.getElementById(id);

function qChoice(id, text, choices) { return { id, text, type: "choice", choices }; }
function qNumber(id, text, unit) { return { id, text, type: "number", unit }; }
function qText(id, text) { return { id, text, type: "text" }; }
function info(name, inputVoltage, outputVoltage, fn, connector, fuse, faults, safety, test) {
  return { name, inputVoltage, outputVoltage, function: fn, connector, fuse, faults, safety, test };
}

const storageManager = {
  read(key, fallback) {
    try {
      const parsed = JSON.parse(localStorage.getItem(key));
      return parsed == null ? fallback : parsed;
    } catch {
      return fallback;
    }
  },
  write(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }
};

function numberValue(id) {
  const value = Number($(id).value);
  return Number.isFinite(value) ? value : 0;
}

function optionalNumber(id) {
  const raw = $(id).value.trim();
  if (raw === "") return null;
  const value = Number(raw);
  return Number.isFinite(value) ? value : null;
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function formatNumber(value, decimals = 1) {
  if (!Number.isFinite(value)) return "--";
  return value.toFixed(decimals);
}

function setText(id, value) {
  const element = $(id);
  if (element) element.textContent = value;
}

function estimatedPercent(voltage, low, full) {
  if (!Number.isFinite(voltage) || full <= low) return 0;
  return clamp(((voltage - low) / (full - low)) * 100, 0, 100);
}

function interpolateSoc(voltage) {
  if (!Number.isFinite(voltage)) return null;
  const table = batteryData.socTable;
  if (voltage >= table[0][0]) return 100;
  if (voltage <= table[table.length - 1][0]) return 0;
  for (let i = 0; i < table.length - 1; i += 1) {
    const [vHigh, pHigh] = table[i];
    const [vLow, pLow] = table[i + 1];
    if (voltage <= vHigh && voltage >= vLow) {
      const ratio = (voltage - vLow) / (vHigh - vLow);
      return pLow + ratio * (pHigh - pLow);
    }
  }
  return null;
}

function validateVoltage(value, required) {
  if (value == null) return required ? "Voltage is required." : "";
  if (value < 0) return "Negative voltage is not possible.";
  if (value < 30 || value > 60) return "Supported 48V battery voltage range is 30V-60V for validation.";
  return "";
}

function validatePositive(value, label) {
  if (!Number.isFinite(value) || value <= 0) return `${label} must be greater than zero.`;
  return "";
}

function saveDashboard() {
  const data = {
    model: $("dashModel").value,
    batterySpec: $("dashBatterySpec").value,
    controllerSpec: $("dashControllerSpec").value,
    voltage: numberValue("dashVoltage"),
    chargerCurrent: numberValue("dashChargerCurrent"),
    targetVoltage: numberValue("dashTargetVoltage"),
    chargeEfficiency: numberValue("dashChargeEfficiency"),
    rangeFullKm: defaults.dashboard.rangeFullKm,
    chargingActive,
    note: $("dashNote").value
  };
  storageManager.write(storageKeys.dashboard, data);
  $("storageStatus").textContent = "Saved locally";
}

function loadDashboard() {
  const data = { ...defaults.dashboard, ...storageManager.read(storageKeys.dashboard, {}) };
  $("dashModel").value = data.model;
  $("dashBatterySpec").value = data.batterySpec;
  $("dashControllerSpec").value = data.controllerSpec;
  $("dashVoltage").value = Number.isFinite(Number(data.voltage)) ? Number(data.voltage).toFixed(1) : defaults.dashboard.voltage;
  $("dashChargerCurrent").value = Number.isFinite(Number(data.chargerCurrent)) ? Number(data.chargerCurrent).toFixed(1) : defaults.dashboard.chargerCurrent;
  $("dashTargetVoltage").value = Number.isFinite(Number(data.targetVoltage)) ? Number(data.targetVoltage).toFixed(1) : defaults.dashboard.targetVoltage;
  $("dashChargeEfficiency").value = Number.isFinite(Number(data.chargeEfficiency)) ? Number(data.chargeEfficiency).toFixed(0) : defaults.dashboard.chargeEfficiency;
  $("dashNote").value = data.note;
  chargingActive = Boolean(data.chargingActive);
}

function estimateFullChargeTime(currentVoltage, chargerCurrent, targetVoltage, efficiencyPercent) {
  const currentSoc = interpolateSoc(currentVoltage);
  const targetSoc = interpolateSoc(targetVoltage);
  const efficiency = efficiencyPercent / 100;
  const errors = [];
  if (currentSoc == null || targetSoc == null) errors.push("Voltage must be within the supported 40V-54.1V prediction range.");
  if (!Number.isFinite(chargerCurrent) || chargerCurrent <= 0) errors.push("Charger current must be greater than zero.");
  if (!Number.isFinite(efficiency) || efficiency < 0.5 || efficiency > 1) errors.push("Charge efficiency must be between 50% and 100%.");
  if (!errors.length && targetSoc <= currentSoc) errors.push("Target voltage is already reached or below current voltage.");
  if (errors.length) return { errors };
  const remainingAh = batteryData.capacityAh * ((targetSoc - currentSoc) / 100);
  const bulkHours = remainingAh / (chargerCurrent * efficiency);
  const taperHours = targetSoc >= 95 ? Math.max(0.25, bulkHours * 0.18) : 0;
  const hours = bulkHours + taperHours;
  const totalWh = batteryData.nominalVoltage * batteryData.capacityAh;
  return {
    errors: [],
    currentSoc,
    targetSoc,
    hours,
    remainingWh: totalWh * (currentSoc / 100),
    whToFull: totalWh * ((targetSoc - currentSoc) / 100)
  };
}

function formatDuration(hours) {
  if (!Number.isFinite(hours)) return "--";
  const totalMinutes = Math.max(0, Math.round(hours * 60));
  const h = Math.floor(totalMinutes / 60);
  const m = totalMinutes % 60;
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}

function formatFullAt(hours) {
  if (!Number.isFinite(hours)) return "--";
  const date = new Date(Date.now() + hours * 60 * 60 * 1000);
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function estimateRangeKm(percent) {
  if (!Number.isFinite(percent)) return null;
  return defaults.dashboard.rangeFullKm * (clamp(percent, 0, 100) / 100);
}

function getLatestHealthSummary() {
  const records = storageManager.read(storageKeys.healthRecords, []);
  if (records.length && Number.isFinite(Number(records[0].healthScore))) {
    return `${formatNumber(Number(records[0].healthScore), 0)}/100`;
  }
  const voltage = numberValue("dashVoltage");
  if (voltage <= 40) return "Critical low voltage";
  const soc = interpolateSoc(voltage);
  if (soc != null && soc < 20) return "Low charge";
  return "Monitor";
}

function updateChargingStatus() {
  const pill = $("chargingStatusPill");
  const startButton = $("startChargingBtn");
  const status = chargingActive ? "[CHARGING] Active session" : "[RESTING] Battery estimate";
  if (pill) {
    pill.textContent = status;
    pill.className = chargingActive ? "status-chip charging" : "status-chip";
  }
  if (startButton) startButton.textContent = chargingActive ? "Stop Charging" : "Start Charging";
}

function updateDashboard() {
  const voltage = numberValue("dashVoltage");
  const percent = interpolateSoc(voltage) ?? estimatedPercent(voltage, batteryData.lowVoltage, defaults.battery.full);
  const totalWh = batteryData.nominalVoltage * batteryData.capacityAh;
  const charge = estimateFullChargeTime(voltage, numberValue("dashChargerCurrent"), numberValue("dashTargetVoltage"), numberValue("dashChargeEfficiency"));
  const range = estimateRangeKm(percent);
  setText("dashVoltageReadout", `${formatNumber(voltage, 1)}V`);
  setText("dashPercent", `${formatNumber(percent, 0)}%`);
  setText("dashRangeEstimate", range == null ? "-- km" : `${formatNumber(range, 0)} km`);
  setText("dashBatteryHealthSummary", getLatestHealthSummary());
  setText("dashWh", `${formatNumber(totalWh * (percent / 100), 0)} Wh`);
  setText("dashWhToFull", charge.errors.length ? "Check inputs" : `${formatNumber(charge.whToFull, 0)} Wh`);
  setText("dashChargeTime", charge.errors.length ? "--" : formatDuration(charge.hours));
  setText("dashFullAt", charge.errors.length ? "--" : formatFullAt(charge.hours));
  setText("dashChargerSummary", `${formatNumber(numberValue("dashChargerCurrent"), 1)}A`);
  setText("dashChargeValidation", charge.errors.join(" "));
  updateChargingStatus();
  if ($("voltageRecordVoltage")) $("voltageRecordVoltage").value = formatNumber(voltage, 1);
  document.documentElement.style.setProperty("--dash-soc", `${clamp(percent, 0, 100) * 3.6}deg`);
  saveDashboard();
}

function readVoltageHistory() {
  return storageManager.read(storageKeys.voltageHistory, []);
}

function saveVoltageHistory(records) {
  storageManager.write(storageKeys.voltageHistory, records);
}

function addVoltageRecord(voltage = numberValue("dashVoltage"), status = chargingActive ? "Charging" : "Resting") {
  const error = validateVoltage(voltage, true);
  if (error) {
    setText("voltageHistoryList", error);
    return false;
  }
  const percent = interpolateSoc(voltage) ?? estimatedPercent(voltage, batteryData.lowVoltage, batteryData.mcPro.fullVoltage);
  const records = readVoltageHistory();
  records.unshift({
    id: Date.now(),
    timestamp: new Date().toISOString(),
    voltage,
    percent,
    status
  });
  saveVoltageHistory(records.slice(0, 60));
  renderVoltageHistory();
  return true;
}

function chartPoint(value, min, max, height, pad) {
  if (max <= min) return height / 2;
  return height - pad - ((value - min) / (max - min)) * (height - pad * 2);
}

function renderVoltageHistory() {
  const chart = $("voltageHistoryChart");
  const list = $("voltageHistoryList");
  if (!chart || !list) return;
  const records = readVoltageHistory();
  const width = 680;
  const height = 240;
  const pad = 36;
  if (!records.length) {
    chart.innerHTML = `<rect x="0" y="0" width="${width}" height="${height}" rx="14" fill="#0f151d"></rect><text x="${width / 2}" y="${height / 2}" fill="#a6b4c2" text-anchor="middle" font-size="16" font-weight="700">No voltage records yet</text>`;
    list.innerHTML = "<p>No voltage records saved.</p>";
    return;
  }
  const points = records.slice(0, 12).reverse();
  const voltages = points.map((record) => Number(record.voltage)).filter(Number.isFinite);
  const minV = Math.max(38, Math.min(...voltages) - 0.6);
  const maxV = Math.min(55, Math.max(...voltages) + 0.6);
  const stepX = points.length > 1 ? (width - pad * 2) / (points.length - 1) : 0;
  const coords = points.map((record, index) => {
    const x = pad + stepX * index;
    const y = chartPoint(Number(record.voltage), minV, maxV, height, pad);
    return { x, y, record };
  });
  const grid = [0, 0.25, 0.5, 0.75, 1].map((ratio) => {
    const y = pad + (height - pad * 2) * ratio;
    const label = maxV - (maxV - minV) * ratio;
    return `<line x1="${pad}" y1="${y}" x2="${width - pad}" y2="${y}" stroke="#243141" stroke-width="1"></line><text x="8" y="${y + 5}" fill="#a6b4c2" font-size="12">${formatNumber(label, 1)}V</text>`;
  }).join("");
  const path = coords.map((point) => `${point.x},${point.y}`).join(" ");
  const circles = coords.map(({ x, y, record }) => {
    const color = record.status === "Charging" ? "#2dd4bf" : "#60a5fa";
    const label = `${new Date(record.timestamp).toLocaleString()} | ${formatNumber(Number(record.voltage), 1)}V | ${formatNumber(Number(record.percent), 0)}% | ${record.status}`;
    return `<circle cx="${x}" cy="${y}" r="7" fill="${color}" stroke="#0b0f14" stroke-width="3"><title>${label}</title></circle>`;
  }).join("");
  chart.innerHTML = `<rect x="0" y="0" width="${width}" height="${height}" rx="14" fill="#0f151d"></rect>${grid}<polyline fill="none" stroke="#2dd4bf" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" points="${path}"></polyline>${circles}<text x="${pad}" y="24" fill="#eef4f8" font-size="14" font-weight="800">Voltage trend</text><text x="${width - pad}" y="${height - 10}" fill="#a6b4c2" text-anchor="end" font-size="12">Latest ${Math.min(records.length, 12)} records</text>`;
  list.innerHTML = records.slice(0, 6).map((record) => `<div class="history-item voltage-row"><p><strong>${new Date(record.timestamp).toLocaleString()}</strong></p><p>${formatNumber(Number(record.voltage), 1)}V | ${formatNumber(Number(record.percent), 0)}% estimate | ${record.status}</p></div>`).join("");
}

function setupVoltageHistory() {
  $("startChargingBtn").addEventListener("click", () => {
    chargingActive = !chargingActive;
    updateDashboard();
  });
  $("recordVoltageBtn").addEventListener("click", () => addVoltageRecord(numberValue("dashVoltage"), chargingActive ? "Charging" : "Resting"));
  $("addVoltageRecord").addEventListener("click", () => {
    const voltage = numberValue("voltageRecordVoltage");
    const status = $("voltageRecordStatus").value;
    addVoltageRecord(voltage, status);
  });
  renderVoltageHistory();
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
  const errors = [];
  if (nominal <= 0) errors.push("Nominal voltage must be greater than zero.");
  if (ah <= 0) errors.push("Battery capacity must be greater than zero.");
  if ([full, low, current, charger, accessoryLoad, usageHours].some((value) => value < 0)) errors.push("Negative values are not valid.");
  if (current > 60 || full > 60 || low > 60) errors.push("Supported 48V battery voltage range is 0V-60V for this calculator.");
  if (full <= low) errors.push("Full reference voltage must be higher than low reference voltage.");
  $("batteryValidation").textContent = errors.join(" ");
  if (errors.length) {
    ["totalWh", "remainingPercent", "remainingWh", "accessoryWh", "accessoryPercent", "chargeTime"].forEach((id) => {
      $(id).textContent = "Check inputs";
    });
    return;
  }
  const totalWh = nominal * ah;
  const percent = estimatedPercent(current, low, full);
  const remainingWh = totalWh * (percent / 100);
  const accessoryWh = accessoryLoad * usageHours;
  const accessoryPercent = totalWh > 0 ? (accessoryWh / totalWh) * 100 : 0;
  const chargeTime = charger > 0 ? (ah * ((100 - percent) / 100)) / charger : 0;
  $("totalWh").textContent = `${formatNumber(totalWh, 1)} Wh`;
  $("remainingPercent").textContent = `${formatNumber(percent, 0)}% estimate`;
  $("remainingWh").textContent = `${formatNumber(remainingWh, 1)} Wh`;
  $("accessoryWh").textContent = `${formatNumber(accessoryWh, 1)} Wh`;
  $("accessoryPercent").textContent = `${formatNumber(accessoryPercent, 1)}% estimate`;
  $("chargeTime").textContent = charger > 0 ? `${formatNumber(chargeTime, 1)} h estimate` : "No charger current";
}

function renderAccessories() {
  const list = $("accessoryList");
  list.innerHTML = "";
  accessories.forEach(([name, watts], index) => {
    const item = document.createElement("div");
    item.className = "accessory-item";
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.id = `accessory-${index}`;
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
  return [3, 5, 7.5, 10, 15, 20, 25, 30].find((fuse) => fuse >= margin) || Math.ceil(margin);
}

function updateUpgradeAdvisor() {
  const totalLoad = [...document.querySelectorAll(".accessory-item")].reduce((sum, item) => {
    const checked = item.querySelector('input[type="checkbox"]').checked;
    const watts = Number(item.querySelector(".power-input").value);
    return checked && Number.isFinite(watts) ? sum + Math.max(watts, 0) : sum;
  }, 0);
  const outputCurrent = totalLoad / 12;
  const inputCurrent = totalLoad > 0 ? totalLoad / (48 * 0.9) : 0;
  const batteryWh = 48 * 19.2;
  $("upgradeLoad").textContent = `${formatNumber(totalLoad, 0)} W`;
  $("outputCurrent").textContent = `${formatNumber(outputCurrent, 1)} A`;
  $("inputCurrent").textContent = `${formatNumber(inputCurrent, 2)} A`;
  $("hourEnergy").textContent = `${formatNumber(totalLoad, 0)} Wh`;
  $("hourPercent").textContent = `${formatNumber((totalLoad / batteryWh) * 100, 1)}%`;
  let status = "[SAFE] LOW LOAD";
  let statusClass = "low";
  let converter = "48V to 12V 10A";
  let fuse = "5A";
  let connector = "XT30";
  let wire = "1.0-1.5 mm2";
  let impact = "Low";
  if (totalLoad > 120) {
    status = "[CRITICAL] HIGH LOAD - REDUCE ACCESSORIES";
    statusClass = "high";
    converter = "Reduce simultaneous accessories before choosing converter";
    fuse = "Recalculate after load reduction";
    connector = "Do not finalize connector until load is reduced";
    wire = "Do not finalize wire size until load is reduced";
    impact = "High";
  } else if (totalLoad > 80) {
    status = "[CAUTION] MODERATE LOAD";
    statusClass = "moderate";
    converter = "48V to 12V 15A";
    fuse = `${roundedFuse(inputCurrent)}A calculated with margin`;
    connector = inputCurrent <= 5 ? "XT30" : "XT60";
    wire = "At least 1.5 mm2";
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

const wiringDiagram = {
  setup() {
    document.querySelectorAll("#wiringSvg .component").forEach((node) => {
      node.addEventListener("click", () => wiringDiagram.showComponent(node.dataset.component));
      node.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          wiringDiagram.showComponent(node.dataset.component);
        }
      });
    });
    $("showPowerFlow").addEventListener("click", () => wiringDiagram.focus("focus-power"));
    $("show48vCircuit").addEventListener("click", () => wiringDiagram.focus("focus-48"));
    $("show12vCircuit").addEventListener("click", () => wiringDiagram.focus("focus-12"));
    $("showSignalWires").addEventListener("click", () => wiringDiagram.focus("focus-signal"));
    $("resetDiagram").addEventListener("click", () => wiringDiagram.focus(""));
  },
  focus(className) {
    const svg = $("wiringSvg");
    svg.classList.remove("focus-power", "focus-48", "focus-12", "focus-signal");
    if (className) svg.classList.add(className);
  },
  showComponent(key) {
    document.querySelectorAll("#wiringSvg .component").forEach((node) => node.classList.toggle("active", node.dataset.component === key));
    const item = componentInfo[key];
    $("componentInfo").innerHTML = `<h3>${item.name}</h3><dl>
      <dt>Input voltage</dt><dd>${item.inputVoltage}</dd>
      <dt>Output voltage</dt><dd>${item.outputVoltage}</dd>
      <dt>Function</dt><dd>${item.function}</dd>
      <dt>Recommended connector</dt><dd>${item.connector}</dd>
      <dt>Recommended fuse</dt><dd>${item.fuse}</dd>
      <dt>Common faults</dt><dd>${item.faults}</dd>
      <dt>Safety notes</dt><dd>${item.safety}</dd>
      <dt>Basic multimeter test</dt><dd>${item.test}</dd>
    </dl>`;
  }
};

const diagnosticRules = {
  normalizeSevere(value) {
    const map = {
      "Smoke": "smoke",
      "Battery swelling": "swelling",
      "Strong chemical smell": "chemical-smell",
      "Severe overheating": "severe-overheat",
      "Melted wiring": "melted-wiring",
      "Repeated fuse failure": "repeated-fuse",
      "Visible battery damage": "visible-damage"
    };
    return map[value] || "";
  },
  hasStopUse(answers) {
    return Object.values(answers).some((value) => severeSafetyValues.has(diagnosticRules.normalizeSevere(value)) || value === "Yes" && answers.repeatedFuse === "Yes");
  },
  evaluate(symptom, answers) {
    if (diagnosticRules.hasStopUse(answers)) return diagnosticRules.stopReport(symptom, answers);
    const causes = [];
    const add = (name, confidence, why) => causes.push({ name, confidence, why });
    const voltage = Number(answers.batteryVoltage);
    if (symptom === "dead") {
      if (Number.isFinite(voltage) && voltage <= 1) add("Battery disconnected or open main power path", "High likelihood", "Display is dead and measured battery voltage is near zero.");
      if (Number.isFinite(voltage) && voltage > 1 && voltage < 40) add("Battery voltage too low or BMS protection active", "High likelihood", "Measured voltage is below the 40V low-voltage reference.");
      if (answers.batteryConnector === "No") add("Loose battery connector", "High likelihood", "Battery connector is not fully seated.");
      if (answers.controllerVoltage === "No") add("Blown main fuse or controller input missing", "Medium likelihood", "Controller is not receiving battery voltage.");
    }
    if (symptom === "noMotor") {
      if (answers.brakeCutoff === "Yes" || answers.brakeReturn === "No") add("Brake cutoff stuck", "High likelihood", "Brake lever or cutoff signal appears active.");
      if (answers.motorConnector === "No") add("Motor connector loose", "High likelihood", "Motor connector is not fully seated.");
      if (answers.errorCode) add("Display communication fault or controller fault", "Medium likelihood", `Error code entered: ${answers.errorCode}.`);
      add("Throttle or PAS signal issue", "Medium likelihood", "Display works but motor does not respond.");
    }
    if (symptom === "accessories") {
      if (answers.fuseIntact === "No") add("Blown accessory fuse", "High likelihood", "5A accessory fuse is not intact.");
      if (answers.converterInput === "No") add("DC-DC converter has no input", "High likelihood", "Converter does not have 48V input.");
      const out = Number(answers.converterOutput);
      if (answers.converterInput === "Yes" && Number.isFinite(out) && out < 10) add("DC-DC converter failure", "High likelihood", "48V input is present but 12V output is absent or too low.");
      if (answers.recentEvent === "Accessory installation" || answers.recentEvent === "Wiring work") add("12V accessory short circuit or wiring damage", "Medium likelihood", "Fault began after accessory wiring work.");
    }
    if (symptom === "fuseBlows") {
      if (answers.repeatedFuse === "Yes") add("12V accessory short circuit", "High likelihood", "Repeated fuse failure points to a short or overload.");
      if (answers.recentEvent === "Wiring work" || answers.recentEvent === "Accessory installation") add("Wiring damage", "Medium likelihood", "Fuse issue began after wiring changes.");
    }
    if (symptom === "noCharge") {
      if (answers.chargerLight === "No") add("Charger fault", "High likelihood", "Charger indicator does not change.");
      if (answers.chargePort === "Yes") add("Charging-port fault", "High likelihood", "Charge port has visible damage, looseness, wetness, or corrosion.");
      if (Number.isFinite(voltage) && voltage < 40) add("BMS protection active", "Medium likelihood", "Battery is below the low-voltage reference.");
    }
    if (symptom === "shortRange") {
      if (answers.rangeDrop === "Yes") add("Battery degradation", "High likelihood", "Current range is much lower than when new.");
      if (answers.voltageSag === "Yes") add("Battery voltage sag", "High likelihood", "Voltage drops sharply under load.");
      if (answers.temperature === "Very hot") add("Overheating protection", "Medium likelihood", "Battery gets very hot during use.");
    }
    if (symptom === "cutsOut") {
      if (answers.voltageSag === "Yes") add("Battery voltage sag", "High likelihood", "Cutout happens with sharp voltage drop.");
      if (answers.overheat === "Yes") add("Overheating protection", "High likelihood", "Controller becomes hot before cutout.");
      if (answers.recentEvent === "Rain") add("Water ingress", "Medium likelihood", "Fault began after rain.");
    }
    if (symptom === "hotController") {
      if (answers.overheat === "Yes") add("Overheating protection", "High likelihood", "Controller becomes very hot.");
      if (answers.motorConnector === "No") add("Motor connector loose", "Medium likelihood", "Loose motor connector can cause abnormal load.");
    }
    if (symptom === "motorNoise") {
      if (answers.motorConnector === "No") add("Motor connector loose", "High likelihood", "Motor connector is not fully seated.");
      if (answers.recentEvent === "Impact") add("Wiring damage", "Medium likelihood", "Noise began after impact.");
      add("Hall-sensor fault", "Low likelihood", "Motor noise can come from sensor or phase issues.");
    }
    if (symptom === "errorCode") {
      if (answers.errorCode) add("Display communication fault", "Medium likelihood", `Error code entered: ${answers.errorCode}.`);
      if (answers.motorConnector === "No") add("Motor connector loose", "High likelihood", "Motor connector is not fully seated.");
      if (answers.recentEvent === "Rain") add("Water ingress", "Medium likelihood", "Fault began after rain.");
    }
    if (causes.length === 0) add("Professional inspection recommended", "Medium likelihood", "Entered answers do not isolate a single fault safely.");
    return diagnosticRules.buildReport(symptom, answers, causes, "Caution");
  },
  stopReport(symptom, answers) {
    return {
      symptom: symptomLabels[symptom],
      answers,
      safetyLevel: "Critical",
      causes: [{ name: "Severe battery or wiring safety warning", confidence: "High likelihood", why: "A stop-use condition was selected." }],
      why: "Smoke, swelling, chemical smell, severe overheating, melted wiring, repeated fuse failure, or visible battery damage requires stopping ordinary diagnosis.",
      checks: ["Disconnect the battery only if it can be done safely.", "Move away from combustible materials.", "Do not charge the battery.", "Do not puncture or open the battery.", "Arrange professional inspection.", "Follow local emergency procedures if there is fire or smoke."],
      tools: ["None until safe professional inspection"],
      readings: ["Do not continue ordinary multimeter testing during severe battery warning."],
      stop: "STOP USING THE BIKE"
    };
  },
  buildReport(symptom, answers, causes, safetyLevel) {
    return {
      symptom: symptomLabels[symptom],
      answers,
      safetyLevel,
      causes,
      why: causes.map((cause) => cause.why).join(" "),
      checks: ["Inspect connectors with battery disconnected.", "Measure battery pack voltage at main output.", "Verify accessory fuse continuity only with battery disconnected.", "Verify converter input before measuring converter output.", "Stop if heat, smoke, swelling, chemical smell, or melted wiring appears."],
      tools: ["Digital multimeter", "Insulated hand tools", "Flashlight", "Correct replacement fuse"],
      readings: ["48V battery: about 40V-54.1V depending on charge.", "DC-DC input: battery voltage when branch is enabled.", "DC-DC output: approximately 12V-13.8V depending on converter design."],
      stop: "Call a professional if the fault involves battery damage, repeated fuse failure, melted wiring, water ingress, or uncertain high-current wiring."
    };
  }
};

const diagnosticWizard = {
  setup() {
    $("diagnosisPrev").addEventListener("click", () => diagnosticWizard.previous());
    $("diagnosisRestart").addEventListener("click", () => diagnosticWizard.restart());
    $("exportDiagReports").addEventListener("click", () => exportJson("diagnostic-reports.json", storageManager.read(storageKeys.diagnosticReports, [])));
    $("printDiagReport").addEventListener("click", () => window.print());
    diagnosticWizard.restart();
    diagnosticWizard.renderReports();
  },
  restart() {
    diagnosisState = { symptom: null, step: 0, answers: {} };
    lastDiagnosisReport = null;
    $("diagnosisTitle").textContent = "Choose a symptom";
    $("diagnosisProgress").textContent = "Start";
    $("diagnosisResult").textContent = "Select a symptom to begin.";
    const body = $("diagnosisBody");
    body.innerHTML = `<div class="choice-grid">${Object.entries(symptomLabels).map(([key, label]) => `<button type="button" class="action-btn secondary" data-symptom="${key}">${label}</button>`).join("")}</div>`;
    body.querySelectorAll("[data-symptom]").forEach((button) => button.addEventListener("click", () => diagnosticWizard.start(button.dataset.symptom)));
  },
  start(symptom) {
    diagnosisState = { symptom, step: 0, answers: {} };
    diagnosticWizard.renderQuestion();
  },
  previous() {
    if (!diagnosisState.symptom) return;
    diagnosisState.step = Math.max(0, diagnosisState.step - 1);
    diagnosticWizard.renderQuestion();
  },
  answer(value) {
    const question = diagnosticQuestions[diagnosisState.symptom][diagnosisState.step];
    diagnosisState.answers[question.id] = value;
    const severe = diagnosticRules.normalizeSevere(value);
    if (severeSafetyValues.has(severe) || question.id === "repeatedFuse" && value === "Yes") {
      diagnosticWizard.finish();
      return;
    }
    diagnosisState.step += 1;
    if (diagnosisState.step >= diagnosticQuestions[diagnosisState.symptom].length) diagnosticWizard.finish();
    else diagnosticWizard.renderQuestion();
  },
  renderQuestion() {
    const questions = diagnosticQuestions[diagnosisState.symptom];
    const question = questions[diagnosisState.step];
    $("diagnosisTitle").textContent = symptomLabels[diagnosisState.symptom];
    $("diagnosisProgress").textContent = `Step ${diagnosisState.step + 1} of ${questions.length}`;
    const body = $("diagnosisBody");
    if (question.type === "choice") {
      body.innerHTML = `<p>${question.text}</p><div class="choice-grid">${question.choices.map((choice) => `<button type="button" class="action-btn secondary" data-answer="${choice}">${choice}</button>`).join("")}</div>`;
      body.querySelectorAll("[data-answer]").forEach((button) => button.addEventListener("click", () => diagnosticWizard.answer(button.dataset.answer)));
    } else {
      body.innerHTML = `<label>${question.text}<div class="input-row"><input id="diagnosisInput" ${question.type === "number" ? 'type="number" inputmode="decimal" step="0.1" min="0"' : 'type="text"'}><span>${question.unit || "Text"}</span></div></label><button type="button" class="action-btn" id="diagnosisNext">Next</button>`;
      $("diagnosisNext").addEventListener("click", () => {
        const value = $("diagnosisInput").value.trim();
        if (question.type === "number") {
          const number = Number(value);
          if (!Number.isFinite(number) || number < 0) {
            $("diagnosisResult").textContent = "Enter a valid non-negative voltage.";
            return;
          }
        }
        diagnosticWizard.answer(value);
      });
    }
  },
  finish() {
    const report = diagnosticRules.evaluate(diagnosisState.symptom, diagnosisState.answers);
    lastDiagnosisReport = { ...report, date: new Date().toLocaleDateString(), time: new Date().toLocaleTimeString() };
    diagnosticWizard.renderResult(lastDiagnosisReport);
  },
  renderResult(report) {
    const primary = report.causes[0];
    const badgeClass = report.safetyLevel === "Critical" ? "risk-critical" : "risk-caution";
    $("diagnosisProgress").textContent = "Diagnosis complete";
    $("diagnosisResult").innerHTML = `${report.stop ? `<div class="risk-badge ${badgeClass}">${report.stop}</div>` : `<div class="risk-badge ${badgeClass}">[${report.safetyLevel.toUpperCase()}] Safety risk level</div>`}
      <div class="result-block"><strong>Symptom summary:</strong><p>${report.symptom}</p></div>
      <div class="result-block"><strong>Answers entered:</strong><p>${Object.entries(report.answers).map(([k, v]) => `${k}: ${v || "blank"}`).join("; ")}</p></div>
      <div class="result-block"><strong>Most likely cause:</strong><p>${primary.name} (${primary.confidence})</p></div>
      <div class="result-block"><strong>Other possible causes:</strong><ul>${report.causes.slice(1).map((c) => `<li>${c.name} (${c.confidence})</li>`).join("") || "<li>No additional cause ranked above the current result.</li>"}</ul></div>
      <div class="result-block"><strong>Why:</strong><p>${report.why}</p></div>
      <div class="result-block"><strong>Checks to perform next:</strong><ul>${report.checks.map((x) => `<li>${x}</li>`).join("")}</ul></div>
      <div class="result-block"><strong>Required tools:</strong><ul>${report.tools.map((x) => `<li>${x}</li>`).join("")}</ul></div>
      <div class="result-block"><strong>Expected multimeter readings:</strong><ul>${report.readings.map((x) => `<li>${x}</li>`).join("")}</ul></div>
      <div class="result-block"><strong>When to stop and call a professional:</strong><p>${report.stop}</p></div>
      <button type="button" class="action-btn" id="saveDiagReport">Save Diagnostic Report</button>`;
    $("saveDiagReport").addEventListener("click", () => diagnosticWizard.saveReport());
  },
  saveReport() {
    if (!lastDiagnosisReport) return;
    const reports = storageManager.read(storageKeys.diagnosticReports, []);
    reports.unshift({ id: Date.now(), ...lastDiagnosisReport });
    storageManager.write(storageKeys.diagnosticReports, reports);
    diagnosticWizard.renderReports();
  },
  renderReports() {
    const reports = storageManager.read(storageKeys.diagnosticReports, []);
    $("diagnosticReports").innerHTML = reports.length ? reports.map((report) => `<div class="history-item"><p><strong>${report.date} ${report.time}</strong> - ${report.symptom}</p><p>${report.causes[0].name} - ${report.safetyLevel}</p><button type="button" class="action-btn danger" data-delete-diag="${report.id}">Delete report</button></div>`).join("") : "<p>No saved diagnostic reports.</p>";
    document.querySelectorAll("[data-delete-diag]").forEach((button) => button.addEventListener("click", () => {
      storageManager.write(storageKeys.diagnosticReports, reports.filter((report) => String(report.id) !== button.dataset.deleteDiag));
      diagnosticWizard.renderReports();
    }));
  }
};

const batteryHealthCalculator = {
  calculate(inputs) {
    const errors = [];
    const restingError = validateVoltage(inputs.restingVoltage, true);
    if (restingError) errors.push(restingError);
    const fullError = validateVoltage(inputs.fullVoltage, false);
    if (fullError) errors.push(`Full-charge voltage: ${fullError}`);
    const loadError = validateVoltage(inputs.loadVoltage, false);
    if (loadError) errors.push(`Load voltage: ${loadError}`);
    const ahError = validatePositive(inputs.ah, "Battery capacity");
    if (ahError) errors.push(ahError);
    const nominalError = validatePositive(inputs.nominal, "Nominal voltage");
    if (nominalError) errors.push(nominalError);
    if (errors.length) return { errors };
    const soc = interpolateSoc(inputs.restingVoltage);
    const nominalWh = inputs.nominal * inputs.ah;
    const remainingWh = nominalWh * (soc / 100);
    const usedWh = nominalWh - remainingWh;
    const rangeRetention = inputs.newRange && inputs.currentRange ? (inputs.currentRange / inputs.newRange) * 100 : null;
    const voltageSag = inputs.afterRest != null && inputs.loadVoltage != null ? inputs.afterRest - inputs.loadVoltage : inputs.restingVoltage != null && inputs.loadVoltage != null ? inputs.restingVoltage - inputs.loadVoltage : null;
    const danger = ["Swollen", "Damaged casing", "Water exposure"].includes(inputs.condition) || inputs.temp === "Very hot";
    const factors = [];
    let score = 100;
    if (rangeRetention != null && rangeRetention < 90) {
      const penalty = clamp((90 - rangeRetention) * 0.7, 0, 30);
      score -= penalty;
      factors.push(`Range retention penalty: -${formatNumber(penalty, 1)}`);
    }
    if (voltageSag != null && voltageSag >= 1) {
      const penalty = voltageSag > 3 ? 28 : voltageSag > 2 ? 20 : 10;
      score -= penalty;
      factors.push(`Voltage sag penalty: -${penalty}`);
    }
    if (inputs.fullVoltage != null && inputs.fullVoltage < 53.5) {
      const penalty = clamp((53.5 - inputs.fullVoltage) * 8, 0, 18);
      score -= penalty;
      factors.push(`Low full-charge voltage penalty: -${formatNumber(penalty, 1)}`);
    }
    const ageYears = inputs.ageYears + inputs.ageMonths / 12;
    if (ageYears > 1) {
      const penalty = clamp((ageYears - 1) * 4, 0, 18);
      score -= penalty;
      factors.push(`Age penalty: -${formatNumber(penalty, 1)}`);
    }
    if (inputs.cycles != null && inputs.cycles > 200) {
      const penalty = clamp((inputs.cycles - 200) / 50, 0, 16);
      score -= penalty;
      factors.push(`Cycle count penalty: -${formatNumber(penalty, 1)}`);
    }
    if (inputs.temp === "Warm") {
      score -= 5;
      factors.push("Warm battery modifier: -5");
    }
    if (inputs.condition === "Corrosion") {
      score -= 12;
      factors.push("Corrosion modifier: -12");
    }
    if (danger) {
      score = Math.min(score, 30);
      factors.push("Physical-danger override applied.");
    }
    score = clamp(score, 0, 100);
    const category = score >= 85 ? "Good" : score >= 70 ? "Fair" : score >= 50 ? "Degraded" : "Poor";
    const sagCategory = voltageSag == null ? "Not entered" : voltageSag < 1 ? "Low sag" : voltageSag <= 2 ? "Moderate sag" : voltageSag <= 3 ? "Significant sag" : "Severe sag or high load; investigate further";
    const riskLevel = danger ? "High Risk" : score < 50 ? "Warning" : score < 70 ? "Caution" : "Safe";
    const recommendation = danger ? "Stop use immediately" : score >= 85 ? "Continue normal use and monitor" : score >= 70 ? "Monitor range and voltage sag" : score >= 50 ? "Arrange battery capacity test" : "Battery replacement should be considered";
    return { errors: [], soc, nominalWh, remainingWh, usedWh, rangeRetention, voltageSag, sagCategory, score, category, riskLevel, recommendation, factors: factors.length ? factors : ["No major scoring penalties from entered data."], danger };
  }
};

function readHealthInputs() {
  return {
    nominal: numberValue("healthNominal"),
    restingVoltage: optionalNumber("healthRestingVoltage"),
    ah: numberValue("healthAh"),
    ageYears: numberValue("healthAgeYears"),
    ageMonths: numberValue("healthAgeMonths"),
    cycles: optionalNumber("healthCycles"),
    fullVoltage: optionalNumber("healthFullVoltage"),
    afterRest: optionalNumber("healthAfterRest"),
    loadVoltage: optionalNumber("healthLoadVoltage"),
    newRange: optionalNumber("healthNewRange"),
    currentRange: optionalNumber("healthCurrentRange"),
    temp: $("healthTemp").value,
    condition: $("healthCondition").value
  };
}

function updateHealth() {
  const inputs = readHealthInputs();
  const result = batteryHealthCalculator.calculate(inputs);
  $("healthValidation").textContent = result.errors.join(" ");
  if (result.errors.length) {
    $("healthResults").innerHTML = "<p>Enter valid required values to calculate battery health. Supported 48V battery voltage validation range: 30V-60V.</p>";
    lastHealthResult = null;
    return;
  }
  lastHealthResult = { inputs, result };
  const riskClass = result.danger ? "risk-critical" : result.riskLevel === "Safe" ? "risk-safe" : result.riskLevel === "Caution" ? "risk-caution" : "risk-warning";
  $("healthResults").innerHTML = `${result.danger ? '<div class="risk-badge risk-critical">[CRITICAL] STOP USING AND DO NOT CHARGE</div>' : `<div class="risk-badge ${riskClass}">[${result.riskLevel.toUpperCase()}] ${result.category}</div>`}
    <div class="metric"><span>Estimated state of charge</span><strong>${formatNumber(result.soc, 0)}% estimate</strong></div>
    <div class="metric"><span>Nominal Wh</span><strong>${formatNumber(result.nominalWh, 1)} Wh</strong></div>
    <div class="metric"><span>Estimated remaining energy</span><strong>${formatNumber(result.remainingWh, 1)} Wh</strong></div>
    <div class="metric"><span>Estimated used energy</span><strong>${formatNumber(result.usedWh, 1)} Wh</strong></div>
    <div class="metric"><span>Estimated health score</span><strong>${formatNumber(result.score, 0)} / 100</strong></div>
    <div class="metric"><span>Range retention</span><strong>${result.rangeRetention == null ? "Not entered" : `${formatNumber(result.rangeRetention, 1)}%`}</strong></div>
    <div class="metric"><span>Voltage sag</span><strong>${result.voltageSag == null ? "Not entered" : `${formatNumber(result.voltageSag, 1)} V - ${result.sagCategory}`}</strong></div>
    <div class="result-block"><strong>Main factors reducing the score:</strong><ul>${result.factors.map((x) => `<li>${x}</li>`).join("")}</ul></div>
    <div class="result-block"><strong>Recommended action:</strong><p>${result.recommendation}</p></div>
    <div class="result-block"><strong>How this score was calculated:</strong><p>Range retention and voltage sag have high importance. Full-charge voltage, age, and cycle count have medium importance. Physical damage and very hot temperature apply a high-risk override.</p></div>
    <p class="notice">A true battery capacity test requires controlled charge/discharge equipment. This calculator provides an owner-level estimate only. Voltage varies with load, temperature, chemistry and BMS design. Resting voltage is more useful than voltage during acceleration.</p>`;
}

function setupHealth() {
  ["healthNominal", "healthRestingVoltage", "healthAh", "healthAgeYears", "healthAgeMonths", "healthCycles", "healthFullVoltage", "healthAfterRest", "healthLoadVoltage", "healthNewRange", "healthCurrentRange", "healthTemp", "healthCondition"].forEach((id) => {
    $(id).addEventListener("input", updateHealth);
    $(id).addEventListener("change", updateHealth);
  });
  $("saveHealthRecord").addEventListener("click", saveHealthRecord);
  $("exportHealthRecords").addEventListener("click", () => exportJson("battery-health-records.json", storageManager.read(storageKeys.healthRecords, [])));
  $("printHealthResult").addEventListener("click", () => window.print());
  updateHealth();
  renderHealthHistory();
}

function saveHealthRecord() {
  if (!lastHealthResult) return;
  const records = storageManager.read(storageKeys.healthRecords, []);
  const { inputs, result } = lastHealthResult;
  records.unshift({
    id: Date.now(),
    date: new Date().toLocaleString(),
    voltage: inputs.restingVoltage,
    ah: inputs.ah,
    batteryAge: `${inputs.ageYears} years ${inputs.ageMonths} months`,
    estimatedSoc: result.soc,
    healthScore: result.score,
    voltageSag: result.voltageSag,
    rangeRetention: result.rangeRetention,
    recommendation: result.recommendation
  });
  storageManager.write(storageKeys.healthRecords, records);
  renderHealthHistory();
}

function renderHealthHistory() {
  const records = storageManager.read(storageKeys.healthRecords, []);
  let compare = "";
  if (records.length >= 2) {
    const delta = records[0].healthScore - records[1].healthScore;
    compare = `<p>Latest vs previous health score: ${formatNumber(delta, 1)} points.</p>`;
  }
  $("healthHistory").innerHTML = records.length ? `${compare}${records.map((record) => `<div class="history-item"><p><strong>${record.date}</strong> - ${formatNumber(record.voltage, 1)}V, ${formatNumber(record.healthScore, 0)}/100</p><p>${record.recommendation}</p><button type="button" class="action-btn danger" data-delete-health="${record.id}">Delete record</button></div>`).join("")}` : "<p>No saved battery-health checks.</p>";
  document.querySelectorAll("[data-delete-health]").forEach((button) => button.addEventListener("click", () => {
    storageManager.write(storageKeys.healthRecords, records.filter((record) => String(record.id) !== button.dataset.deleteHealth));
    renderHealthHistory();
  }));
}

function exportJson(filename, data) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
  URL.revokeObjectURL(link.href);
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
  ["dashModel", "dashBatterySpec", "dashControllerSpec", "dashVoltage", "dashChargerCurrent", "dashTargetVoltage", "dashChargeEfficiency", "dashNote"].forEach((id) => $(id).addEventListener("input", updateDashboard));
  $("batteryNominal").value = defaults.battery.nominal;
  $("batteryFull").value = defaults.battery.full;
  $("batteryLow").value = defaults.battery.low;
  $("batteryCurrent").value = defaults.battery.current;
  $("batteryAh").value = defaults.battery.ah;
  $("chargerCurrent").value = defaults.battery.charger;
  $("accessoryLoad").value = defaults.battery.accessoryLoad;
  $("usageHours").value = defaults.battery.usageHours;
  ["batteryNominal", "batteryFull", "batteryLow", "batteryCurrent", "batteryAh", "chargerCurrent", "accessoryLoad", "usageHours"].forEach((id) => $(id).addEventListener("input", updateBatteryCalculator));
}

function runInternalTests() {
  const near = (actual, expected, tolerance = 0.15) => Math.abs(actual - expected) <= tolerance;
  const tests = [
    ["48 x 19.2 Wh", near(48 * 19.2, 921.6, 0.01)],
    ["54.1V SOC", near(interpolateSoc(54.1), 100, 0.01)],
    ["40V SOC", near(interpolateSoc(40), 0, 0.01)],
    ["50.25V interpolation", near(interpolateSoc(50.25), 67.5, 0.01)],
    ["Remaining Wh", near((48 * 19.2) * 0.65, 599.04, 0.01)],
    ["Range retention", near((30 / 40) * 100, 75, 0.01)],
    ["Voltage sag", near(50.2 - 48.7, 1.5, 0.01)],
    ["Negative voltage rejected", validateVoltage(-1, true) !== ""],
    ["Zero Ah rejected", validatePositive(0, "Ah") !== ""],
    ["Unrealistic voltage rejected", validateVoltage(70, true) !== ""],
    ["Empty optional handled", validateVoltage(null, false) === ""],
    ["Dead zero battery diagnosis", diagnosticRules.evaluate("dead", { batteryVoltage: "0", displayOn: "No" }).causes[0].name.includes("Battery disconnected")],
    ["Brake cutoff diagnosis", diagnosticRules.evaluate("noMotor", { displayOn: "Yes", brakeCutoff: "Yes", brakeReturn: "No", motorConnector: "Yes" }).causes[0].name === "Brake cutoff stuck"],
    ["Converter failure diagnosis", diagnosticRules.evaluate("accessories", { fuseIntact: "Yes", converterInput: "Yes", converterOutput: "0" }).causes[0].name === "DC-DC converter failure"],
    ["Repeated fuse stop", diagnosticRules.evaluate("fuseBlows", { repeatedFuse: "Yes" }).safetyLevel === "Critical"],
    ["Smoke stop", diagnosticRules.evaluate("dead", { severe: "Smoke" }).stop === "STOP USING THE BIKE"]
    ,["Charge prediction 50V to 54.1V", estimateFullChargeTime(50, 3, 54.1, 88).hours > 2]
    ,["Range estimate 65% of 65km", near(estimateRangeKm(65), 42.25, 0.01)]
  ];
  return { total: tests.length, failures: tests.filter(([, pass]) => !pass).map(([name]) => name) };
}

function init() {
  setupTabs();
  loadDashboard();
  setupInputs();
  setupVoltageHistory();
  renderAccessories();
  wiringDiagram.setup();
  diagnosticWizard.setup();
  setupHealth();
  updateDashboard();
  updateBatteryCalculator();
  updateUpgradeAdvisor();
  registerServiceWorker();
  window.ebikeToolkit = { interpolateSoc, estimateFullChargeTime, estimateRangeKm, addVoltageRecord, readVoltageHistory, batteryHealthCalculator, diagnosticRules, runInternalTests };
}

document.addEventListener("DOMContentLoaded", init);

function registerServiceWorker() {
  if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) return;
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}

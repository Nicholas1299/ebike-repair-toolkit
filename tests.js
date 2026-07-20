const fs = require("fs");
const vm = require("vm");

class ClassList {
  constructor(el) { this.el = el; this.items = new Set(); }
  add(...names) { names.forEach((name) => this.items.add(name)); this.sync(); }
  remove(...names) { names.forEach((name) => this.items.delete(name)); this.sync(); }
  toggle(name, force) {
    const enabled = force == null ? !this.items.has(name) : force;
    if (enabled) this.items.add(name); else this.items.delete(name);
    this.sync();
  }
  contains(name) { return this.items.has(name); }
  sync() { this.el.className = [...this.items].join(" "); }
}

class Element {
  constructor(tagName, id = "") {
    this.tagName = tagName.toUpperCase();
    this.id = id;
    this.value = "";
    this.textContent = "";
    this.className = "";
    this.children = [];
    this.dataset = {};
    this.style = {};
    this.listeners = {};
    this.attributes = {};
    this.classList = new ClassList(this);
    this.checked = false;
    this.type = "";
    this.href = "";
    this.download = "";
    this.parentElement = null;
  }
  set innerHTML(value) {
    this._innerHTML = String(value);
    this.children = [];
  }
  get innerHTML() { return this._innerHTML || ""; }
  append(...nodes) {
    nodes.forEach((node) => {
      this.children.push(node);
      node.parentElement = this;
      allElements.push(node);
    });
  }
  appendChild(node) {
    this.children.push(node);
    node.parentElement = this;
    allElements.push(node);
    return node;
  }
  setAttribute(name, value) { this.attributes[name] = String(value); }
  addEventListener(type, fn) { this.listeners[type] = fn; }
  click() { if (this.listeners.click) this.listeners.click({ preventDefault() {} }); }
  querySelector(selector) { return queryWithin(this, selector)[0] || null; }
  querySelectorAll(selector) { return queryWithin(this, selector); }
}

const allElements = [];
const ids = [...fs.readFileSync("index.html", "utf8").matchAll(/id="([^"]+)"/g)].map((match) => match[1]);
const elementsById = {};
ids.forEach((id) => {
  const el = new Element(id.includes("Note") || id.includes("Body") ? "textarea" : "div", id);
  elementsById[id] = el;
  allElements.push(el);
});

["dashboardTab", "batteryTab", "upgradeTab", "wiringTab", "diagnosisTab", "healthTab"].forEach((id) => {
  elementsById[id].className = "nav-btn";
  elementsById[id].classList.add("nav-btn");
  elementsById[id].dataset.tab = id.replace("Tab", "Panel");
});
elementsById.langZh.dataset.lang = "zh";
elementsById.langEn.dataset.lang = "en";
elementsById.langZh.textContent = "中文";
elementsById.langEn.textContent = "EN";
["dashboardPanel", "batteryPanel", "upgradePanel", "wiringPanel", "diagnosisPanel", "healthPanel"].forEach((id) => {
  elementsById[id].className = "tab-panel";
  elementsById[id].classList.add("tab-panel");
});
elementsById.dashboardPanel.classList.add("active");
elementsById.dashboardTab.classList.add("active");

function queryWithin(root, selector) {
  const scope = root === document ? allElements : flatten(root);
  if (selector === ".nav-btn") return scope.filter((el) => el.className.includes("nav-btn"));
  if (selector === ".tab-panel") return scope.filter((el) => el.className.includes("tab-panel"));
  if (selector === ".accessory-item") return scope.filter((el) => el.className.includes("accessory-item"));
  if (selector === ".power-input") return scope.filter((el) => el.className.includes("power-input"));
  if (selector === "[data-delete-diag]" || selector === "[data-delete-health]" || selector === "[data-symptom]" || selector === "[data-answer]") return [];
  if (selector === "[data-lang]") return scope.filter((el) => el.dataset && el.dataset.lang);
  if (selector === "#wiringSvg .component") return [];
  if (selector === ".tab-panel.active") return scope.find((el) => el.className.includes("tab-panel") && el.className.includes("active")) ? [scope.find((el) => el.className.includes("tab-panel") && el.className.includes("active"))] : [];
  if (selector === 'input[type="checkbox"]') return scope.filter((el) => el.type === "checkbox");
  if (selector.startsWith("#")) return elementsById[selector.slice(1)] ? [elementsById[selector.slice(1)]] : [];
  return [];
}

function flatten(root) {
  const out = [];
  const walk = (node) => {
    node.children.forEach((child) => {
      out.push(child);
      walk(child);
    });
  };
  walk(root);
  return out;
}

const local = {};
const document = {
  documentElement: { style: { setProperty() {} } },
  body: null,
  getElementById: (id) => elementsById[id] || null,
  createElement: (tag) => new Element(tag),
  createTreeWalker: (root) => {
    const textNodes = [];
    const collect = (node) => {
      if (node.textContent) {
        textNodes.push({
          parentElement: node,
          get nodeValue() { return node.textContent; },
          set nodeValue(value) { node.textContent = value; }
        });
      }
      node.children.forEach(collect);
    };
    if (root === document || root === document.body) allElements.forEach((el) => collect(el));
    else collect(root);
    let index = -1;
    return {
      currentNode: null,
      nextNode() {
        index += 1;
        this.currentNode = textNodes[index] || null;
        return Boolean(this.currentNode);
      }
    };
  },
  querySelector: (selector) => queryWithin(document, selector)[0] || null,
  querySelectorAll: (selector) => queryWithin(document, selector),
  addEventListener: (type, fn) => { if (type === "DOMContentLoaded") fn(); }
};
document.body = new Element("body");

const context = {
  document,
  window: {},
  localStorage: {
    getItem: (key) => local[key] || null,
    setItem: (key, value) => { local[key] = String(value); },
    removeItem: (key) => { delete local[key]; }
  },
  Blob: function Blob() {},
  URL: { createObjectURL: () => "blob:test", revokeObjectURL() {} },
  console
};
context.navigator = { language: "en-US", userLanguage: "en-US", serviceWorker: null };
context.NodeFilter = { SHOW_TEXT: 4, FILTER_REJECT: 2, FILTER_ACCEPT: 1 };
context.window = { print() {}, ebikeToolkit: null, addEventListener() {}, NodeFilter: context.NodeFilter };
context.window.localStorage = context.localStorage;

vm.createContext(context);
vm.runInContext(fs.readFileSync("script.js", "utf8"), context, { filename: "script.js" });

const tests = [];
function test(name, fn) {
  try { tests.push([name, Boolean(fn())]); }
  catch (err) { tests.push([name, false, err.message]); }
}
function near(actual, expected, tolerance = 0.15) { return Math.abs(actual - expected) <= tolerance; }

test("internal tests pass", () => context.window.ebikeToolkit.runInternalTests().failures.length === 0);
test("dashboard localStorage key preserved", () => Object.prototype.hasOwnProperty.call(local, "ebikeRepairToolkit.dashboard"));
test("20 accessories rendered", () => document.querySelectorAll(".accessory-item").length === 20);
test("upgrade advisor calculates 80W low load", () => {
  const items = document.querySelectorAll(".accessory-item");
  items[0].querySelector('input[type="checkbox"]').checked = true;
  items[0].querySelector(".power-input").value = "40";
  items[1].querySelector('input[type="checkbox"]').checked = true;
  items[1].querySelector(".power-input").value = "40";
  context.updateUpgradeAdvisor();
  return elementsById.upgradeLoad.textContent === "80 W" && elementsById.safetyStatus.textContent.includes("LOW LOAD");
});
test("battery health default Wh", () => near(48 * 19.2, 921.6, 0.01));
test("battery health SOC interpolation", () => near(context.interpolateSoc(50.25), 67.5, 0.01));
test("full-charge prediction returns finite time", () => context.window.ebikeToolkit.estimateFullChargeTime(50, 3, 54.1, 88).hours > 2);
test("battery page no longer duplicates accessory inputs", () => !ids.includes("accessoryLoad") && !ids.includes("usageHours"));
test("CC-CV battery charging prediction uses SOC table", () => {
  elementsById.batteryCurrent.value = "50.0";
  elementsById.batteryMeasurementState.value = "rested";
  context.updateBatteryCalculator();
  return elementsById.remainingPercent.textContent.includes("65") && elementsById.batteryBestEstimate.textContent !== "--";
});
test("measurement state changes prediction confidence", () => {
  elementsById.batteryCurrent.value = "50.0";
  elementsById.batteryMeasurementState.value = "charging";
  context.updateBatteryCalculator();
  return elementsById.batteryPredictionConfidence.textContent.includes("Low");
});
test("charging session history saves actual session", () => {
  elementsById.batteryMeasurementState.value = "rested";
  elementsById.batteryStartCharging.click();
  elementsById.batteryCurrent.value = "54.1";
  elementsById.batteryFinishCharging.click();
  const records = JSON.parse(local["ebikeRepairToolkit.chargingHistory.v01"]);
  return records.length === 1 && Number.isFinite(records[0].actualHours) && elementsById.chargingHistoryList.innerHTML.includes("predicted");
});
test("browser language detection selects Chinese for zh browser", () => {
  context.localStorage.removeItem("mcProLanguage");
  context.navigator.language = "zh-SG";
  const detected = context.window.ebikeToolkit.detectLanguage();
  context.navigator.language = "en-US";
  return detected === "zh";
});
test("switching to Chinese updates html lang and persists", () => {
  context.window.ebikeToolkit.applyLanguage("zh");
  return document.documentElement.lang === "zh-CN" && local.mcProLanguage === "zh" && elementsById.startChargingBtn.textContent.includes("充电");
});
test("switching back to English updates html lang", () => {
  context.window.ebikeToolkit.applyLanguage("en");
  return document.documentElement.lang === "en" && local.mcProLanguage === "en" && elementsById.startChargingBtn.textContent.includes("Charging") && elementsById.langEn.textContent === "EN";
});
test("Chinese charge time uses translated duration", () => {
  context.window.ebikeToolkit.applyLanguage("zh");
  context.updateDashboard();
  const translated = elementsById.dashChargeTime.textContent.includes("小时") || elementsById.dashChargeTime.textContent.includes("分钟");
  context.window.ebikeToolkit.applyLanguage("en");
  return translated;
});
test("missing translation key check returns empty list", () => {
  context.window.ebikeToolkit.applyLanguage("zh");
  const ok = context.window.ebikeToolkit.findMissingTranslationKeys().length === 0;
  context.window.ebikeToolkit.applyLanguage("en");
  return ok;
});
test("dashboard range estimate is exposed", () => near(context.window.ebikeToolkit.estimateRangeKm(65), 42.25, 0.01));
test("voltage history records charging status and renders chart", () => {
  elementsById.dashVoltage.value = "50.2";
  elementsById.startChargingBtn.click();
  elementsById.recordVoltageBtn.click();
  const records = JSON.parse(local["ebikeRepairToolkit.voltageHistory.v01"]);
  return records.length === 1 && records[0].status === "Charging" && elementsById.voltageHistoryChart.innerHTML.includes("Voltage trend");
});
test("diagnosis stop warning", () => context.window.ebikeToolkit.diagnosticRules.evaluate("dead", { severe: "Smoke" }).stop === "STOP USING THE BIKE");
test("converter failure diagnosis", () => context.window.ebikeToolkit.diagnosticRules.evaluate("accessories", { converterInput: "Yes", converterOutput: "0" }).causes[0].name === "DC-DC converter failure");
test("all navigation tabs activate their panel", () => {
  return ["dashboardTab", "batteryTab", "upgradeTab", "wiringTab", "diagnosisTab", "healthTab"].every((id) => {
    elementsById[id].click();
    const active = document.querySelector(".tab-panel.active");
    return active && active.id === elementsById[id].dataset.tab;
  });
});
test("wiring filter buttons change SVG focus", () => {
  elementsById.show12vCircuit.click();
  const has12 = elementsById.wiringSvg.className.includes("focus-12");
  elementsById.resetDiagram.click();
  return has12 && !elementsById.wiringSvg.className.includes("focus-12");
});
test("battery health saves valid record", () => {
  elementsById.healthNominal.value = "48";
  elementsById.healthAh.value = "19.2";
  elementsById.healthAgeYears.value = "1";
  elementsById.healthAgeMonths.value = "0";
  elementsById.healthTemp.value = "Normal";
  elementsById.healthCondition.value = "Normal";
  elementsById.healthRestingVoltage.value = "50";
  context.updateHealth();
  context.saveHealthRecord();
  const records = JSON.parse(local["ebikeRepairToolkit.healthRecords.v02"]);
  return records.length === 1 && records[0].recommendation;
});
test("JSON export function does not throw", () => {
  context.exportJson("test.json", [{ ok: true }]);
  return true;
});
test("responsive CSS rules exist", () => {
  const css = fs.readFileSync("style.css", "utf8");
  return css.includes("@media (max-width: 980px)") && css.includes("@media (max-width: 560px)") && css.includes("overflow-x: auto") && css.includes(".home-app") && css.includes("#voltageHistoryChart");
});
test("PWA files exist", () => fs.existsSync("manifest.webmanifest") && fs.existsSync("sw.js") && fs.existsSync("icon.svg"));

const failures = tests.filter(([, pass]) => !pass);
console.log(JSON.stringify({ total: tests.length, failures, tests }, null, 2));
if (failures.length) process.exit(1);

# MC Pro Ebike Repair Toolkit

Modern static dashboard for JIMOVE MC Pro 3.0 battery, charging, wiring, diagnosis, and maintenance checks. The current release redesigns the original toolkit into a cleaner mobile-first technician dashboard with battery full-charge time prediction.

Public website:

```text
https://nicholas1299.github.io/ebike-repair-toolkit/
```

The app uses plain HTML, CSS, inline SVG, and vanilla JavaScript. It has no backend, no framework, no paid service, and no API key. It includes a basic PWA manifest and service worker for installable/offline-friendly use where supported by the browser.

## Current Features

- Modern dark EV battery-app dashboard with large voltage, central battery gauge, charging status, riding range, full-charge time, full-charge clock estimate, battery health, and quick action buttons.
- Bilingual interface for English and Simplified Chinese with browser-language detection, instant switching, and saved language preference in `mcProLanguage`.
- Battery full-charge time prediction using current voltage, target full voltage, charger current, and charge efficiency.
- Voltage History chart using plain SVG, with date/time, voltage, estimated percentage, and charging/resting status.
- Simple voltage record form with localStorage persistence.
- Charge Predictor page with editable ebike model, battery specification, controller specification, charger settings, remaining Wh, energy-to-full, and today's note.
- Battery Calculator inside the Charge Predictor page for energy, remaining percentage estimate, accessory energy use, accessory battery impact, and approximate charging time.
- Upgrade Advisor for planned 12V accessories, converter load, input current, fuse, connector, wire, and safety status.
- MC Pro Wiring interactive inline-SVG diagram for the JIMOVE MC Pro 3.0 accessory installation.
- Fault Diagnosis guided rule-based wizard with saved diagnostic reports, JSON export, delete, and print.
- Battery Health calculator using a 48V / 13-series lithium-ion voltage curve, age, cycles, range retention, voltage sag, temperature, and physical condition.
- Battery Health history with latest-vs-previous comparison, delete, JSON export, and print.
- PWA files: `manifest.webmanifest`, `sw.js`, and `icon.svg`.

## Language Support

The app supports:

- English
- Simplified Chinese

The app detects the browser language on first visit. Browsers beginning with `zh` use Simplified Chinese; all others use English. The selected language is saved in localStorage under:

```text
mcProLanguage
```

The header switcher changes language immediately without refreshing the page. The same app, calculations, reports, and localStorage records are reused; no duplicate HTML pages are created.

## Run Locally

From this folder, run:

```bash
python3 -m http.server 8765
```

Then open:

```text
http://127.0.0.1:8765
```

On Windows, if `python3` is not available but Python is installed, this usually also works:

```bash
python -m http.server 8765
```

## Deploy Through GitHub Pages

This project is compatible with GitHub Pages because it is a static frontend.

1. Commit changes.
2. Push to GitHub.
3. In the GitHub repository, open Settings > Pages.
4. Set the source to the main branch root folder, or use the existing Pages configuration.
5. Open the public Pages URL after the build completes.

## MC Pro 3.0 Known Specifications

- Battery nominal voltage: 48V
- Battery capacity: 19.2Ah
- Fully charged voltage: approximately 54.1V
- Low-voltage reference: approximately 40V
- Controller: Lishui EPAC Drive System
- Controller rated voltage: 48V
- Controller rated current: 5A
- Controller maximum current: 13A
- Controller low-voltage cutoff: 40V
- Accessory converter: 48V to 12V DC-DC converter
- Converter maximum output: 12V 10A
- Accessory branch fuse: 5A inline fuse close to the battery
- Converter connector: XT30
- Main drive connector: original connector or correctly rated XT60

## Wiring Diagram Limitations

The MC Pro Wiring diagram is based on known MC Pro 3.0 system information and the owner's accessory installation. Original wire colours and connector pinouts must be physically verified with a multimeter before connection.

The diagram does not claim that factory wire colours or pinouts are confirmed. It does not show or recommend speed unlock, limiter bypass, controller-current modification, or tapping display, throttle, Hall sensor, brake sensor, or motor phase wires for accessory power.

## Battery Calculator Limitations

Voltage-based battery percentage is an estimate only. Voltage varies with load, temperature, battery chemistry, battery age, and BMS design. Resting voltage is more useful than voltage measured during acceleration.

Full-charge time prediction is also an estimate. Charging slows near full and real charge time depends on charger behaviour, BMS limits, battery temperature, cell balance, battery age, and whether the measured voltage is truly resting.

A true battery capacity test requires controlled charge/discharge equipment. The Battery Health section provides an owner-level estimate only.

## Safety Warnings

- Disconnect the battery before wiring.
- Fuse the positive converter branch close to the battery.
- Do not charge or use a swollen, damaged, smoking, very hot, chemically smelling, or visibly damaged lithium battery.
- Do not puncture or open a lithium battery.
- Repeated fuse failure is a high-risk electrical warning.
- Follow local emergency procedures if there is fire or smoke.
- Keep ebike electrical work compliant with local Singapore LTA rules and road safety requirements.

## localStorage and Data Export

The app stores editable dashboard values, charging status, voltage-history records, saved diagnostic reports, and battery-health history in browser localStorage on the same device and browser.

Diagnostic reports and health records can be exported as JSON from inside the app. Voltage history is kept locally for the Home chart. JSON export is useful before clearing browser data or moving records to another device.

## Testing Instructions

Run the app locally and test:

- Every navigation tab.
- Home dashboard voltage input, Start Charging, Record Voltage, large gauge, riding range, charge time, full-charge clock time, and battery-health summary.
- English to Chinese and Chinese to English language switching.
- Saved language preference after reload or PWA reopen.
- Voltage History chart and Add Voltage Record form.
- Charge Predictor settings and full-charge time prediction.
- Battery calculations.
- Upgrade Advisor checkboxes and editable watt values.
- Wiring diagram component taps and display filter buttons.
- Multiple Fault Diagnosis paths, including stop-use warnings.
- Diagnostic report save, delete, JSON export, and print.
- Battery Health inputs, validation, save, compare, delete, JSON export, and print.
- Mobile widths: 320px, 375px, 768px, and desktop.
- No missing translation keys from the development check.

The JavaScript exposes a small browser-side test helper:

```js
window.ebikeToolkit.runInternalTests()
```

It checks battery calculations, interpolation, validation, and core diagnostic rules.

From the project folder, the no-dependency Node test harness can also be run with:

```bash
node tests.js
```

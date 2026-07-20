# MC Pro Ebike Repair Toolkit

Modern static dashboard for JIMOVE MC Pro 3.0 battery, charging, wiring, diagnosis, and maintenance checks. The current release redesigns the original toolkit into a cleaner mobile-first technician dashboard with battery full-charge time prediction.

简体中文：这是一个用于 JIMOVE MC Pro 3.0 的静态维护仪表板，涵盖电池、充电、接线、故障诊断和保养检查。当前版本加入中英文界面、充满时间预测和移动端优先的维修仪表板设计。

Public website:

公开网站：

```text
https://nicholas1299.github.io/ebike-repair-toolkit/
```

The app uses plain HTML, CSS, inline SVG, and vanilla JavaScript. It has no backend, no framework, no paid service, and no API key. It includes a basic PWA manifest and service worker for installable/offline-friendly use where supported by the browser.

## Current Features

## 当前功能

- Modern dark EV battery-app dashboard with large voltage, central battery gauge, charging status, riding range, full-charge time, full-charge clock estimate, battery health, and quick action buttons.
- Bilingual interface for English and Simplified Chinese with browser-language detection, instant switching, and saved language preference in `mcProLanguage`.
- Battery full-charge time prediction using current voltage, target full voltage, charger current, and charge efficiency.
- Voltage History chart using plain SVG, with date/time, voltage, estimated percentage, and charging/resting status.
- Simple voltage record form with localStorage persistence.
- Battery & Charging module with rested-voltage SOC lookup, measurement-state selection, battery-health adjustment, CC-CV time prediction, confidence level, expected range, completion time, charging session buttons, charging history, and battery trend.
- Bike specifications on the Charge Predictor page show editable ebike model, battery specification, controller specification, charger settings, remaining Wh, energy-to-full, total battery energy, and today's note.
- Accessory energy and load calculations are kept only in Upgrade Advisor to avoid duplicate estimates.
- Upgrade Advisor for planned 12V accessories, converter load, input current, fuse, connector, wire, and safety status.
- MC Pro Wiring interactive inline-SVG diagram for the JIMOVE MC Pro 3.0 accessory installation.
- Fault Diagnosis guided rule-based wizard with saved diagnostic reports, JSON export, delete, and print.
- Battery Health calculator using a 48V / 13-series lithium-ion voltage curve, age, cycles, range retention, voltage sag, temperature, and physical condition.
- Battery Health history with latest-vs-previous comparison, delete, JSON export, and print.
- PWA files: `manifest.webmanifest`, `sw.js`, and `icon.svg`.

简体中文功能摘要：

- 深色 EV 电池应用风格仪表板，显示大号电压、电池圆形仪表、充电状态、预计里程、预计充满时间、预计完成时间、电池健康和快捷按钮。
- 英文和简体中文双语界面，支持浏览器语言检测、即时切换，并使用 `mcProLanguage` 保存选择。
- 根据当前电压、目标满电电压、充电器电流和充电效率预测充满时间。
- 使用原生 SVG 显示电压历史图表，包含日期时间、电压、预计百分比和充电/静置状态。
- 充满时间预测、升级建议、MC Pro 接线图、故障诊断、电池健康和历史记录均保留原有功能。
- 无后端、无框架、无 API key，兼容 GitHub Pages。

## Language Support

## 语言支持

The app supports:

- English
- Simplified Chinese

The app detects the browser language on first visit. Browsers beginning with `zh` use Simplified Chinese; all others use English. The selected language is saved in localStorage under:

```text
mcProLanguage
```

The header switcher changes language immediately without refreshing the page. The same app, calculations, reports, and localStorage records are reused; no duplicate HTML pages are created.

首次打开时，浏览器语言以 `zh` 开头会默认使用简体中文，否则使用英文。用户选择会保存到 localStorage 的 `mcProLanguage`。页眉的 `中文 | EN` 按钮可立即切换语言，无需刷新页面。应用不会复制 HTML 页面，所有计算、报告和本地记录共用同一套数据。

## Run Locally

## 本地运行

From this folder, run:

```bash
python3 -m http.server 8765
```

Then open:

然后打开：

```text
http://127.0.0.1:8765
```

On Windows, if `python3` is not available but Python is installed, this usually also works:

在 Windows 上，如果没有 `python3` 但已安装 Python，通常也可以使用：

```bash
python -m http.server 8765
```

## Deploy Through GitHub Pages

## 通过 GitHub Pages 部署

This project is compatible with GitHub Pages because it is a static frontend.

本项目是纯静态前端，兼容 GitHub Pages。

1. Commit changes.
2. Push to GitHub.
3. In the GitHub repository, open Settings > Pages.
4. Set the source to the main branch root folder, or use the existing Pages configuration.
5. Open the public Pages URL after the build completes.

中文步骤：提交更改，推送到 GitHub，在仓库 Settings > Pages 中使用 `master` 分支根目录作为来源，等待构建完成后打开公开网址。

## MC Pro 3.0 Known Specifications

## MC Pro 3.0 已知规格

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

## 接线图限制

The MC Pro Wiring diagram is based on known MC Pro 3.0 system information and the owner's accessory installation. Original wire colours and connector pinouts must be physically verified with a multimeter before connection.

The diagram does not claim that factory wire colours or pinouts are confirmed. It does not show or recommend speed unlock, limiter bypass, controller-current modification, or tapping display, throttle, Hall sensor, brake sensor, or motor phase wires for accessory power.

接线图基于已知 MC Pro 3.0 系统资料和车主配件安装方案。原厂线色和接头针脚必须用万用表实物确认。接线图不声称原厂线色或针脚已经确认，也不显示或建议解速、旁路限速、修改控制器电流，或从仪表、油门、Hall 传感器、刹车传感器、电机相线为配件取电。

## Battery & Charging Limitations

## 电池计算限制

Voltage-based battery percentage is an estimate only. Voltage varies with load, temperature, battery chemistry, battery age, and BMS design. Resting voltage is more useful than voltage measured during acceleration.

Full-charge time prediction is also an estimate. The Battery & Charging module uses a CC-CV style estimate, a realistic expected range, and a confidence level instead of claiming minute-level certainty. Real charge time depends on charger behaviour, BMS limits, battery temperature, cell balance, battery age, measurement state, and whether the measured voltage is truly resting.

Charging history is stored locally and used to personalize future predictions by comparing previous predicted and actual charge sessions. Accessory load, accessory Wh use, and converter sizing are intentionally handled only in Upgrade Advisor.

A true battery capacity test requires controlled charge/discharge equipment. The Battery Health section provides an owner-level estimate only.

基于电压的电量百分比只是估算。电压会受负载、温度、电池化学体系、老化和 BMS 设计影响。静置电压比加速时电压更有参考价值。真实容量测试需要受控充放电设备；电池健康页面只提供车主级估算。

## Safety Warnings

## 安全警告

- Disconnect the battery before wiring.
- Fuse the positive converter branch close to the battery.
- Do not charge or use a swollen, damaged, smoking, very hot, chemically smelling, or visibly damaged lithium battery.
- Do not puncture or open a lithium battery.
- Repeated fuse failure is a high-risk electrical warning.
- Follow local emergency procedures if there is fire or smoke.
- Keep ebike electrical work compliant with local Singapore LTA rules and road safety requirements.

中文安全警告：

- 接线前请断开电池。
- 在靠近电池的位置为转换器正极分路加保险丝。
- 不要给膨胀、损坏、冒烟、非常热、有化学气味或明显损坏的锂电池充电或继续使用。
- 不要刺穿或打开锂电池。
- 反复烧保险属于高风险电气警告。
- 如有火灾或冒烟，请遵循本地紧急程序。
- 电动车电气工作应符合新加坡 LTA 规则和道路安全要求。

## localStorage and Data Export

## localStorage 与数据导出

The app stores editable dashboard values, charging status, voltage-history records, Battery & Charging session history, saved diagnostic reports, and battery-health history in browser localStorage on the same device and browser.

Diagnostic reports and health records can be exported as JSON from inside the app. Voltage history is kept locally for the Home chart. JSON export is useful before clearing browser data or moving records to another device.

应用会把仪表板值、充电状态、电压历史、诊断报告和电池健康历史保存在同一浏览器的 localStorage 中。诊断报告和健康记录可在应用内导出为 JSON。清除浏览器数据或换设备前，建议先导出。

## Testing Instructions

## 测试说明

Run the app locally and test:

- Every navigation tab.
- Home dashboard voltage input, Start Charging, Record Voltage, large gauge, riding range, charge time, full-charge clock time, and battery-health summary.
- English to Chinese and Chinese to English language switching.
- Saved language preference after reload or PWA reopen.
- Voltage History chart and Add Voltage Record form.
- Battery & Charging measurement state, health adjustment, best estimate, expected range, confidence, Start Charging, Finish Charging, local charging history, and battery trend.
- Upgrade Advisor accessory energy and load calculations.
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

也可以在项目文件夹中运行无依赖 Node 测试：

```bash
node tests.js
```

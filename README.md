# Ebike Repair Toolkit

Version 0.1 of a single-page technician dashboard for ebike owners and technicians using iPad, iPhone, and Windows.

The app is built with plain HTML, CSS, and vanilla JavaScript. It has no backend, no framework, and no API key. Dashboard values are saved in the browser using localStorage.

## Sections

- Dashboard: ebike model, battery specification, controller specification, current voltage, estimated battery percentage, estimated remaining Wh, and today's note.
- Battery Calculator: battery energy, voltage-based remaining estimate, accessory energy use, accessory battery impact, and approximate charge time.
- Upgrade Advisor: selectable electrical accessories with editable watt values, 12V and 48V current estimates, converter/fuse/connector/wire guidance, impact level, and safety warnings.

Voltage-based battery percentage is shown as an estimate only. It is not an exact battery state of charge.

## Run locally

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
`
~

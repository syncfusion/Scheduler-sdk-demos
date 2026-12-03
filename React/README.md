# Syncfusion Scheduler SDK – React Demos

Ready-to-run React demos for the Syncfusion Scheduler SDK. This folder is a **pre-built (production) sample browser**, so there is nothing to install or compile – serve the folder and open it in a browser.

## Components included

| Component | Folder | Samples | npm package |
| --- | --- | --- | --- |
| Scheduler | [`schedule/`](schedule/) | 81 | `@syncfusion/ej2-react-schedule` |
| Calendar | [`calendar/`](calendar/) | 7 | `@syncfusion/ej2-react-calendars` |
| DatePicker | [`datepicker/`](datepicker/) | 7 | `@syncfusion/ej2-react-calendars` |
| DateRangePicker | [`daterangepicker/`](daterangepicker/) | 6 | `@syncfusion/ej2-react-calendars` |
| DateTimePicker | [`datetimepicker/`](datetimepicker/) | 6 | `@syncfusion/ej2-react-calendars` |
| TimePicker | [`timepicker/`](timepicker/) | 5 | `@syncfusion/ej2-react-calendars` |

Every React sample ships in two flavours: a **class component** version (`<sample>/`) and a **functional component** version using hooks (`<sample>-functional/`). The counts above are unique samples.

## Prerequisites

- [Node.js](https://nodejs.org/) 18 or later (provides `npx`)
- A modern browser (Chrome, Edge, Firefox or Safari)
- An internet connection – some scripts and styles load from CDNs, and samples such as *Remote Data* and *Sync Google Calendar* fetch live data

## Run the demos

1. Open a terminal in this folder:

   ```bash
   cd React
   ```

2. Start a static web server:

   ```bash
   npx serve
   ```

   The first run asks to download the [`serve`](https://www.npmjs.com/package/serve) package – answer `y` (or use `npx -y serve` to skip the prompt).

3. Open **http://localhost:3000** in your browser and pick a component from the left navigation pane.

To use a different port:

```bash
npx serve -l 5000
```

> **Note:** Opening `index.html` directly from the file system (`file://`) will not work – the demos must be served over HTTP.

## Troubleshooting

- **Port 3000 is already in use** – `serve` picks another port automatically and prints it in the terminal, or choose one with `npx serve -l <port>`.
- **Blank page or missing styles** – make sure you ran `npx serve` from inside this folder (not the repository root) and are not opening files via `file://`.
- **A sample shows no data** – samples that use remote services need an internet connection.

## Resources

- Online demos: https://ej2.syncfusion.com/react/demos/
- Scheduler documentation: https://ej2.syncfusion.com/react/documentation/schedule/getting-started
- Sample source code: https://github.com/syncfusion/ej2-react-samples

## License

Syncfusion components are commercial products. Using them requires a valid [Syncfusion license](https://www.syncfusion.com/sales/products) or the free [Community License](https://www.syncfusion.com/products/communitylicense). See the `license` file and `Syncfusion_License.js` in this folder for details.

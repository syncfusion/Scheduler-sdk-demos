# Syncfusion Scheduler SDK – Vue Demos

Ready-to-run Vue demos for the Syncfusion Scheduler SDK. This folder is a **pre-built sample browser**, so there is nothing to install or compile – serve the folder and open it in a browser.

## Components included

| Component | Folder | Samples | npm package |
| --- | --- | --- | --- |
| Scheduler | [`schedule/`](schedule/) | 75 | `@syncfusion/ej2-vue-schedule` |
| Calendar | [`calendar/`](calendar/) | 8 | `@syncfusion/ej2-vue-calendars` |
| DatePicker | [`datepicker/`](datepicker/) | 9 | `@syncfusion/ej2-vue-calendars` |
| DateRangePicker | [`daterangepicker/`](daterangepicker/) | 8 | `@syncfusion/ej2-vue-calendars` |
| DateTimePicker | [`datetimepicker/`](datetimepicker/) | 8 | `@syncfusion/ej2-vue-calendars` |
| TimePicker | [`timepicker/`](timepicker/) | 7 | `@syncfusion/ej2-vue-calendars` |

## Prerequisites

- [Node.js](https://nodejs.org/) 18 or later (provides `npx`)
- A modern browser (Chrome, Edge, Firefox or Safari)

## Run the demos

1. Open a terminal in this folder:

   ```bash
   cd Vue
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

- [Online demos](https://ej2.syncfusion.com/vue/demos/)
- [Scheduler documentation](https://help.syncfusion.com/scheduler-sdk/vue/schedule/getting-started-vue-3)

## License

Syncfusion components are commercial products. Using them requires a valid [Syncfusion license](https://www.syncfusion.com/sales/products) or the free [Community License](https://www.syncfusion.com/products/communitylicense). The license key used by these demos is registered in `Syncfusion_License.js`.

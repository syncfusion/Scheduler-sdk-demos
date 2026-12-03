# Syncfusion .NET MAUI Scheduler SDK demos

This folder contains .NET MAUI demos for the Syncfusion Scheduler SDK. It covers the Scheduler, Calendar, picker and Smart Scheduler controls. Each control has its own folder and solution. Open the solution for the control you want to explore.

This section guides you to run the demos and find the samples for each control.

* [Requirements to run the demos](#requirements-to-run-the-demos)
* [How to run the demos](#how-to-run-the-demos)
* [Controls catalog](#controls-catalog)
* [Documentation](#documentation)
* [License](#license)
* [Support and feedback](#support-and-feedback)

## <a name="requirements-to-run-the-demos"></a>Requirements to run the demos

* The projects target .NET 11 (`net11.0-android`, `net11.0-ios`, `net11.0-maccatalyst`, and `net11.0-windows10.0.19041.0` on Windows).
* Install the .NET 11 SDK and the .NET MAUI workload. Visual Studio with the .NET MAUI workload also works.
* Check the [system requirements for .NET MAUI](https://help.syncfusion.com/maui/system-requirements) for each target platform.

## <a name="how-to-run-the-demos"></a>How to run the demos

1. Clone or download this repository.
2. Open the solution for the control. For example, to run the Scheduler demos, open `Maui/scheduler/SampleBrowser.Maui.Scheduler.sln`.
3. Restore the NuGet packages. The `Syncfusion.Maui.*` packages download on restore.
4. Set the sample browser project as the startup project and select a target platform.
5. Build and run.

**Notes:**

* Each sample project has a `SyncfusionLicense.txt` file. Add your Syncfusion license key to that file before you build for a release.

## <a name="controls-catalog"></a>Controls catalog

| Category | Control | Solution | Sample folder |
|---|---|---|---|
| Scheduler | SfScheduler | `scheduler/SampleBrowser.Maui.Scheduler.sln` | `scheduler/SampleBrowser.Maui.Scheduler/Samples/Scheduler` |
| Calendar | SfCalendar | `calendar/SampleBrowser.Maui.Calendar.sln` | `calendar/SampleBrowser.Maui.Calendar/Samples/Calendar` |
| Picker | SfDatePicker, SfDateTimePicker, SfTimePicker, SfPicker | `picker/SampleBrowser.Maui.Picker.sln` | `picker/SampleBrowser.Maui.Picker/Samples` |
| Smart Components | SfSmartScheduler | `smartscheduler/SampleBrowser.Maui.SmartScheduler.sln` | `smartscheduler/SampleBrowser.Maui.SmartScheduler/Samples/SmartScheduler` |

### Scheduler samples

The Scheduler samples show views, appointments, resources and data handling:

* **Views:** Getting Started, Timeline Views, Agenda View, Month Agenda View, Month Inline View, Calendar Type.
* **Appointments:** Recursive Appointments, Appointment Editor, Appointment Tooltip, Appointment Actions, Drag and Drop, Resize, Allow Overlap, Limit Concurrent Event, Context Menu, Clipboard.
* **Resources:** Horizontal Grouping, Date-wise Grouping, Timeline Grouping, Month Grouping, Hierarchical Resources.
* **Customization:** Appearance Customization, Heat Map, Special Time Region, Major and Minor Tick.
* **Data and import:** Load on Demand, Data Binding, Export and Import ICS, Holiday Calendar.

### Calendar samples

The Calendar samples show date selection and calendar customization.

### Picker samples

The picker samples cover the Date Picker, Date Time Picker, Time Picker and the general Picker control.

### Smart Scheduler samples

The Smart Scheduler sample uses AI features to book appointments, detect conflicts and summarize events. Its AI service setup is in the sample code under `Samples/SmartScheduler`. Check that code before you run the sample.

## <a name="documentation"></a>Documentation

* [Scheduler SDK overview](https://help.syncfusion.com/scheduler-sdk/overview)
* [Syncfusion .NET MAUI system requirements](https://help.syncfusion.com/maui/system-requirements)

### User guides for .NET MAUI

| Control | User guide |
|---|---|
| Scheduler | [Getting started](https://help.syncfusion.com/scheduler-sdk/maui/schedule/getting-started) |
| Calendar | [Getting started](https://help.syncfusion.com/scheduler-sdk/maui/calendar/getting-started) |
| Smart Scheduler | [Getting started](https://help.syncfusion.com/scheduler-sdk/maui/smart-scheduler/getting-started) |
| Date Picker | [Getting started](https://help.syncfusion.com/scheduler-sdk/maui/date-picker/getting-started) |
| Time Picker | [Getting started](https://help.syncfusion.com/scheduler-sdk/maui/time-picker/getting-started) |
| DateTime Picker | [Getting started](https://help.syncfusion.com/scheduler-sdk/maui/datetime-picker/getting-started) |

## <a name="license"></a>License

Syncfusion has no liability for any damage or consequence that may arise by the use or viewing of the samples. The samples are for demonstrative purposes. If you choose to use or access the samples, you agree not to hold Syncfusion liable for any damage related to their use or viewing. You also agree that you will not seek injunctive relief for any claim related to the samples. If you do not agree, do not use the samples.

## <a name="support-and-feedback"></a>Support and feedback

* For other questions, contact the [Syncfusion support team](https://www.syncfusion.com/support/directtrac/incidents/newincident) or post in the [community forums](https://www.syncfusion.com/forums).
* To renew a subscription, visit the [Syncfusion sales page](https://www.syncfusion.com/sales/products) or contact <salessupport@syncfusion.com>.

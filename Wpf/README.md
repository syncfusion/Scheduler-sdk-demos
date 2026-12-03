# Syncfusion WPF Scheduler SDK demos

This folder contains WPF demos for the Syncfusion Scheduler SDK. It covers the Scheduler control and the date and time controls. The `samplebrowser` folder holds the solutions that open all the demos in one app. Each control folder also has its own solutions.

This section guides you to run the demos and find the samples for each control.

* [Requirements to run the demos](#requirements-to-run-the-demos)
* [How to run the demos](#how-to-run-the-demos)
* [Controls catalog](#controls-catalog)
* [Documentation](#documentation)
* [License](#license)
* [Support and feedback](#support-and-feedback)

## <a name="requirements-to-run-the-demos"></a>Requirements to run the demos

The demos target .NET Framework 4.6.2, .NET 8, .NET 9, .NET 10 and .NET 11.

* .NET Framework projects need Visual Studio 2022 or later.
* For .NET (Core) projects, install the matching [.NET SDK](https://dotnet.microsoft.com/download/dotnet).

## <a name="how-to-run-the-demos"></a>How to run the demos

### Run the sample browser

1. Clone or download this repository.
2. Open the `syncfusion.samplebrowser.wpf_Net462.sln` file in the `samplebrowser` folder. Use the solution that matches your framework. The `_Net80`, `_Net90`, `_Net10` and `_Net11` files work for .NET.
3. Restore the NuGet packages for all the demo projects.
4. Set `syncfusion.samplebrowser.wpf` as the startup project and run.

### Run one control demo

1. Open the solution for the control. For example, to run the Scheduler demos, open `scheduler/syncfusion.schedulerdemos.wpf_Net80.sln`.
2. Build the project to restore the NuGet packages.
3. Set `syncfusion.schedulerdemos.wpf` as the startup project and run.

The Scheduler demos use the `Syncfusion.SfScheduler.WPF` package. The license file is `SyncfusionLicense.txt` in the `Wpf` folder. Add your Syncfusion license key to it before you build for a release.


## <a name="controls-catalog"></a>Controls catalog

### Scheduler

Folder: `scheduler`. Solutions: `syncfusion.schedulerdemos.wpf_<framework>.sln`.

| Group | Samples |
|---|---|
| Getting started | GettingStarted, DataBinding |
| Views | TimelineViews, CalendarIdentifier, ContextMenu |
| Appointments | RecurringAppointments, RecurrencewithException, DragandDrop, AppointmentCustomization, ReminderDemo |
| Resources | HorizontalResourceGrouping, DateWiseResourceGrouping, TimelineResourceGrouping |
| Customization | MonthCellCustomization, TimeSlotCustomization, SpecialTimeRegionCustomization |
| Data and import | LoadOnDemand, ICSExportImport |

### Date and time controls

Folder: `datetime`. Solutions: `syncfusion.datetimedemos.wpf_<framework>.sln`.

| Control | Sample folder |
|---|---|
| Date Picker | `DatePicker` (includes Date Selector, Date Time Picker and Date Time Edit demos) |
| Time Picker | `TimePicker` (includes Time Picker and Time Selector demos) |
| TimeSpan Edit | `TimeSpanEdit` |
| Calendar Edit | `CalenderEdit` (includes Calendar Edit and Custom Calendar demos) |

Use the `<framework>` part of the file name to pick a target. For example, `Net462` targets .NET Framework 4.6.2 and `Net11` targets .NET 11.

## <a name="documentation"></a>Documentation

* [Scheduler SDK overview](https://help.syncfusion.com/scheduler-sdk/overview)
* [Syncfusion User Guide](https://help.syncfusion.com/wpf/welcome-to-syncfusion-essential-wpf)
* [API Reference](https://help.syncfusion.com/cr/wpf)

### User guides for WPF

| Control | User guide |
|---|---|
| Scheduler | [Getting started](https://help.syncfusion.com/scheduler-sdk/wpf/schedule/getting-started) |
| Calendar | [Getting started](https://help.syncfusion.com/scheduler-sdk/wpf/calendar/getting-started) |
| Date Picker | [Getting started](https://help.syncfusion.com/scheduler-sdk/wpf/date-picker/getting-started) |
| Time Picker | [Getting started](https://help.syncfusion.com/scheduler-sdk/wpf/time-picker/getting-started) |
| DateTime Picker | [Getting started](https://help.syncfusion.com/scheduler-sdk/wpf/datetime-picker/getting-started) |

## <a name="license"></a>License

Syncfusion has no liability for any damage or consequence that may arise by the use or viewing of the samples. The samples are for demonstrative purposes. If you choose to use or access the samples, you agree not to hold Syncfusion liable for any damage related to their use or viewing. You also agree that you will not seek injunctive relief for any claim related to the samples. If you do not agree, do not use the samples.

## <a name="support-and-feedback"></a>Support and feedback

* For other questions, contact the [Syncfusion support team](https://www.syncfusion.com/support/directtrac/incidents/newincident) or post in the [community forums](https://www.syncfusion.com/forums).
* To renew a subscription, visit the [Syncfusion sales page](https://www.syncfusion.com/sales/products) or contact <salessupport@syncfusion.com>.

if (!window) {

        var window = exports.window = {};
    }
    window.samplesList =[
{
    "name": "Scheduler",
    "directory": "Schedule",
    "category": "Calendars",
    "ftName": "scheduler",
    "type": "update",
    "Sdk": [ "Scheduler SDK" ],
    "samples": [
      {
        "url": "Overview",
        "name": "Overview",
        "category": "Scheduler",
        "uid": "0035350",
        "order": 0,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035"
      },
      {
        "url": "Default",
        "name": "Default Functionalities",
        "category": "Scheduler",
        "uid": "0035351",
        "order": 0,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035",
        "sourceFiles": [ { "displayName": "Default.cshtml", "path": "../Pages/Schedule/Default.cshtml" } ]
      },
      
      {
        "url": "HolidayCalendar",
        "name": "Holiday Calendar",
        "category": "Product Use Case",
        "uid": "0035353",
        "order": 1,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035",
        "sourceFiles": [
          {
            "displayName": "HolidayCalendar.cshtml",
            "path": "../Pages/Schedule/HolidayCalendar.cshtml"
          }
        ]
      },
      {
        "url": "EmployeeShiftManagement",
        "name": "Shift Management",
        "category": "Product Use Case",
        "uid": "0035354",
        "order": 1,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035"
      },
      {
        "url": "EventManagement",
        "name": "Tech Event Organizer",
        "category": "Product Use Case",
        "uid": "0035355",
        "order": 1,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035"
      },
      

        

      

      

      
      {
        "url": "LocalData",
        "name": "Local Data",
        "category": "Data Binding",
        "uid": "00353511",
        "order": 2,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035",
        "sourceFiles": [ { "displayName": "LocalData.cshtml", "path": "../Pages/Schedule/LocalData.cshtml" } ]
      },
      {
        "url": "RemoteData",
        "name": "Remote Data",
        "category": "Data Binding",
        "uid": "00353512",
        "order": 2,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035",
        "sourceFiles": [ { "displayName": "RemoteData.cshtml", "path": "../Pages/Schedule/RemoteData.cshtml" } ]
      },
      {
        "url": "CalendarIntegration",
        "name": "Sync Google Calendar",
        "category": "Data Binding",
        "uid": "00353513",
        "order": 2,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035",
        "sourceFiles": [
          {
            "displayName": "CalendarIntegration.cshtml",
            "path": "../Pages/Schedule/CalendarIntegration.cshtml"
          }
        ]
      },
      {
        "url": "RealTimeBinding",
        "name": "Real-Time Binding",
        "category": "Data Binding",
        "uid": "00353514",
        "order": 2,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035",
        "sourceFiles": [
          {
            "displayName": "realtimebinding.cshtml",
            "path": "../Pages/Schedule/RealTimeBinding.cshtml"
          },
          { "displayName": "schedulehub.cs", "path": "../Pages/ScheduleHub.cs" }
        ]
      },
      {
        "url": "RecurrenceEvents",
        "name": "Recurring Events",
        "category": "Appointments",
        "uid": "00353515",
        "order": 3,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035",
        "sourceFiles": [
          {
            "displayName": "RecurrenceEvents.cshtml",
            "path": "../Pages/Schedule/RecurrenceEvents.cshtml"
          }
        ]
      },
      {
        "url": "BlockEvents",
        "name": "Blocking Dates and Time",
        "category": "Appointments",
        "uid": "00353516",
        "order": 3,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035"
      },
      {
        "url": "EventBuffer",
        "name": "Event buffer",
        "type": "new",
        "category": "Appointments",
        "uid": "0035360",
        "order": 3,
        "notificationDescription": "The Event Buffer sample demonstrates how to reserve additional time before and after appointments using configurable buffer periods. The EnableBuffer feature allows events to include preparation and recovery time through BufferBefore and BufferAfter field mappings. Buffer-aware conflict detection helps prevent scheduling overlaps by considering the entire reserved duration, while visual buffer indicators clearly display occupied time ranges. This feature is supported in Day, Week, WorkWeek, Timeline Day, Timeline Week, and Timeline WorkWeek views, ensuring efficient resource planning and appointment management.",
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "031"
      },
       
      {
        "url": "Timezone",
        "name": "Timezone",
        "category": "Appointments",
        "uid": "00353518",
        "order": 3,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035"
      },
      {
        "url": "InlineEditing",
        "name": "Inline Editing",
        "category": "Appointments",
        "uid": "00353519",
        "order": 3,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035"
      },
      {
        "url": "OverlapEvents",
        "name": "Conflict Free Event",
        "category": "Appointments",
        "uid": "00353520",
        "order": 3,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035",
        "sourceFiles": [
          {
            "displayName": "OverlapEvents.cshtml",
            "path": "../Pages/Schedule/OverlapEvents.cshtml"
          }
        ]
      },
      {
        "url": "ExternalDragDrop",
        "name": "External Drag and Drop",
        "category": "Drag and Drop",
        "uid": "00353521",
        "order": 4,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035"
      },
      {
        "url": "MultipleDrag",
        "name": "Multiple Events Drag",
        "category": "Drag and Drop",
        "uid": "00353522",
        "order": 4,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035"
      },
      {
        "url": "DragScheduleToSchedule",
        "name": "Multiple Scheduler",
        "category": "Drag and Drop",
        "uid": "00353523",
        "order": 4,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035"
      },
      
      {
        "url": "VirtualScrolling",
        "name": "Virtual Scrolling",
        "category": "Scrolling",
        "uid": "00353525",
        "order": 5,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035"
      },
      {
        "url": "DataVirtualization",
        "name": "Data Virtualization",
        "category": "Scrolling",
        "uid": "00353526",
        "order": 5,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035"
      },
      {
        "url": "Views",
        "name": "Basic Views",
        "category": "Views",
        "uid": "00353527",
        "order": 6,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035"
      },
      {
        "url": "Timeline",
        "name": "Timeline Views",
        "category": "Views",
        "uid": "00353528",
        "order": 6,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035",
        "sourceFiles": [ { "displayName": "Timeline.cshtml", "path": "../Pages/Schedule/Timeline.cshtml" } ]
      },
      {
        "url": "Agenda",
        "name": "Agenda View",
        "category": "Views",
        "uid": "00353529",
        "order": 6,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035"
      },
      {
        "url": "MonthAgenda",
        "name": "Month Agenda View",
        "category": "Views",
        "uid": "00353530",
        "order": 6,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035",
        "sourceFiles": [
          { "displayName": "MonthAgenda.cshtml", "path": "../Pages/Schedule/MonthAgenda.cshtml" }
        ]
      },
      {
        "url": "Year",
        "name": "Year View",
        "category": "Views",
        "uid": "00353531",
        "order": 6,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035"
      },
      {
        "url": "CustomMonthView",
        "name": "Custom Month View",
        "category": "Views",
        "uid": "00353532",
        "order": 6,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035"
      },
      {
        "url": "ViewBasedSettings",
        "name": "Individual View Settings",
        "category": "Views",
        "uid": "00353533",
        "order": 6,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035"
      },
      {
        "url": "ExtendedViews",
        "name": "View Intervals",
        "category": "Views",
        "uid": "00353534",
        "order": 6,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035",
        "sourceFiles": [
          {
            "displayName": "ExtendedViews.cshtml",
            "path": "../Pages/Schedule/ExtendedViews.cshtml"
          }
        ]
      },
      
      {
        "url": "TimelineResources",
        "name": "Room Scheduler",
        "category": "Multiple Resources",
        "uid": "00353536",
        "order": 7,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035"
      },
      {
        "url": "FareCalendar",
        "name": "Fare Calendar",
        "category": "Multiple Resources",
        "uid": "00353537",
        "order": 7,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035"
      },
      {
        "url": "Resource",
        "name": "Resources",
        "category": "Multiple Resources",
        "uid": "00353538",
        "order": 7,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035"
      },
      {
        "url": "GroupEditing",
        "name": "Shared Events",
        "category": "Multiple Resources",
        "uid": "00353539",
        "order": 7,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035"
      },
      {
        "url": "GroupCustomWorkdays",
        "name": "Different Work Days",
        "category": "Multiple Resources",
        "uid": "00353540",
        "order": 7,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035"
      },
      {
        "url": "AddRemoveResources",
        "name": "Show/Hide Resources",
        "category": "Multiple Resources",
        "uid": "00353541",
        "order": 7,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035"
      },
      {
        "url": "AdaptiveRows",
        "name": "Row Auto Height",
        "category": "Multiple Resources",
        "uid": "00353542",
        "order": 7,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035"
      },
      {
        "url": "Group",
        "name": "Horizontal Grouping",
        "category": "Resource Grouping",
        "uid": "00353543",
        "order": 8,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035"
      },
      {
        "url": "TimelineResourceGroup",
        "name": "Timeline Grouping",
        "category": "Resource Grouping",
        "uid": "00353544",
        "order": 8,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035"
      },
      {
        "url": "GroupByDate",
        "name": "Date-wise Grouping",
        "category": "Resource Grouping",
        "uid": "00353545",
        "order": 8,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035"
      },
      {
        "url": "GroupByChild",
        "name": "Hierarchical Grouping",
        "category": "Resource Grouping",
        "uid": "00353546",
        "order": 8,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035"
      },
      {
        "url": "AdaptiveGrouping",
        "name": "Adaptive Grouping",
        "category": "Resource Grouping",
        "uid": "00353547",
        "order": 8,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035"
      },
      {
        "url": "CellTemplate",
        "name": "Cell",
        "category": "Template",
        "uid": "00353548",
        "order": 9,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035",
        "sourceFiles": [
          {
            "displayName": "CellTemplate.cshtml",
            "path": "../Pages/Schedule/CellTemplate.cshtml"
          }
        ]
      },
      {
        "url": "DateHeader",
        "name": "Date Header",
        "category": "Template",
        "uid": "00353549",
        "order": 9,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035",
        "sourceFiles": [ { "displayName": "DateHeader.cshtml", "path": "../Pages/Schedule/DateHeader.cshtml" } ]
      },
      {
        "url": "EventTemplate",
        "name": "Events",
        "category": "Template",
        "uid": "00353550",
        "order": 9,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035",
        "sourceFiles": [
          {
            "displayName": "EventTemplate.cshtml",
            "path": "../Pages/Schedule/EventTemplate.cshtml"
          }
        ]
      },
      {
        "url": "Tooltip",
        "name": "Tooltip",
        "category": "Template",
        "uid": "00353551",
        "order": 9,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035",
        "sourceFiles": [ { "displayName": "Tooltip.cshtml", "path": "../Pages/Schedule/Tooltip.cshtml" } ]
      },
      {
        "url": "QuickInfoTemplate",
        "name": "Quick Info Template",
        "category": "Template",
        "uid": "00353552",
        "order": 9,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035"
      },
      {
        "url": "EditorValidation",
        "name": "Field Validation",
        "category": "Editor Window",
        "uid": "00353553",
        "order": 10,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035",
        "sourceFiles": [
          {
            "displayName": "EditorValidation.cshtml",
            "path": "../Pages/Schedule/EditorValidation.cshtml"
          }
        ]
      },
      {
        "url": "EditorCustomField",
        "name": "Additional Fields",
        "category": "Editor Window",
        "uid": "00353554",
        "order": 10,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035",
        "sourceFiles": [
          {
            "displayName": "EditorCustomField.cshtml",
            "path": "../Pages/Schedule/EditorCustomField.cshtml"
          }
        ]
      },
      {
        "url": "EditorTemplate",
        "name": "Editor Template",
        "category": "Editor Window",
        "uid": "00353555",
        "order": 10,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035",
        "sourceFiles": [
          {
            "displayName": "EditorTemplate.cshtml",
            "path": "../Pages/Schedule/EditorTemplate.cshtml"
          }
        ]
      },
      {
        "url": "HeaderRows",
        "name": "Header Rows",
        "category": "Customization",
        "uid": "00353556",
        "order": 11,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035",
        "sourceFiles": [ { "displayName": "HeaderRows.cshtml", "path": "../Pages/Schedule/HeaderRows.cshtml" } ]
      },
      {
        "url": "TimeScale",
        "name": "Timescale",
        "category": "Customization",
        "uid": "00353557",
        "order": 11,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035"
      },
      {
        "url": "ContextMenu",
        "name": "Context Menu",
        "category": "Customization",
        "uid": "00353558",
        "order": 11,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035"
      },
      {
        "url": "HeaderBar",
        "name": "Header Bar",
        "category": "Customization",
        "uid": "00353559",
        "order": 11,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035",
        "sourceFiles": [ { "displayName": "HeaderBar.cshtml", "path": "../Pages/Schedule/HeaderBar.cshtml" } ]
      },
      {
        "url": "ScrollTime",
        "name": "Scroll Time",
        "category": "Customization",
        "uid": "00353560",
        "order": 11,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035",
        "sourceFiles": [ { "displayName": "ScrollTime.cshtml", "path": "../Pages/Schedule/ScrollTime.cshtml" } ]
      },
      {
        "url": "WorkDays",
        "name": "Work Days",
        "category": "Customization",
        "uid": "00353561",
        "order": 11,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035"
      },
      {
        "url": "HideWeekend",
        "name": "Hide Non-Working Days",
        "category": "Customization",
        "uid": "00353562",
        "order": 11,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035"
      },
      {
        "url": "WorkHours",
        "name": "Work Hours",
        "category": "Customization",
        "uid": "00353563",
        "order": 11,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035",
        "sourceFiles": [ { "displayName": "WorkHours.cshtml", "path": "../Pages/Schedule/WorkHours.cshtml" } ]
      },
      {
        "url": "DayHourLimit",
        "name": "Day Hour Limit",
        "category": "Customization",
        "uid": "00353564",
        "order": 11,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035",
        "sourceFiles": [
          {
            "displayName": "DayHourLimit.cshtml",
            "path": "../Pages/Schedule/DayHourLimit.cshtml"
          }
        ]
      },
      {
        "url": "CellDimension",
        "name": "Cell Dimension",
        "category": "Customization",
        "uid": "00353565",
        "order": 11,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035",
        "sourceFiles": [
          {
            "displayName": "CellDimension.cshtml",
            "path": "../Pages/Schedule/CellDimension.cshtml"
          }
        ]
      },
      {
        "url": "ReadonlyEvents",
        "name": "Read-only Events",
        "category": "Customization",
        "uid": "00353566",
        "order": 11,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035",
        "sourceFiles": [
          {
            "displayName": "ReadonlyEvents.cshtml",
            "path": "../Pages/Schedule/ReadonlyEvents.cshtml"
          }
        ]
      },
      {
        "url": "Reminder",
        "name": "Reminder",
        "category": "Customization",
        "uid": "00353567",
        "order": 11,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035",
        "sourceFiles": [ { "displayName": "Reminder.cshtml", "path": "../Pages/Schedule/Reminder.cshtml" } ]
      },
      {
        "url": "ExcelExport",
        "name": "Excel Exporting",
        "category": "Exporting",
        "uid": "00353568",
        "order": 12,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035",
        "sourceFiles": [
          { "displayName": "ExcelExport.cshtml", "path": "../Pages/Schedule/ExcelExport.cshtml" }
        ]
      },
      {
        "url": "CalendarExportImport",
        "name": "Export and Import ICS",
        "category": "Exporting",
        "uid": "00353569",
        "order": 12,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035",
        "sourceFiles": [
          {
            "displayName": "CalendarExportImport.cshtml",
            "path": "../Pages/Schedule/CalendarExportImport.cshtml"
          }
        ]
      },
      {
        "url": "Print",
        "name": "Print",
        "category": "Exporting",
        "uid": "00353570",
        "order": 12,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035",
        "sourceFiles": [ { "displayName": "Print.cshtml", "path": "../Pages/Schedule/Print.cshtml" } ]
      },
      {
        "url": "RecurrenceRuleGenerator",
        "name": "Rule Generator",
        "category": "Recurrence Editor",
        "uid": "00353571",
        "order": 13,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035",
        "sourceFiles": [
          {
            "displayName": "RecurrenceRuleGenerator.cshtml",
            "path": "../Pages/Schedule/RecurrenceRuleGenerator.cshtml"
          }
        ]
      },
      {
        "url": "RecurrencePopulateRule",
        "name": "Populate Rule",
        "category": "Recurrence Editor",
        "uid": "00353572",
        "order": 13,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035"
      },
      {
        "url": "Clipboard",
        "name": "Clipboard",
        "category": "Miscellaneous",
        "uid": "00353573",
        "order": 14,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035",
        "sourceFiles": [ { "displayName": "Clipboard.cshtml", "path": "../Pages/Schedule/Clipboard.cshtml" } ]
      },
      {
        "url": "KeyboardInteraction",
        "name": "Keyboard Interaction",
        "category": "Miscellaneous",
        "uid": "00353574",
        "order": 14,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035",
        "sourceFiles": [
          {
            "displayName": "KeyboardInteraction.cshtml",
            "path": "../Pages/Schedule/KeyboardInteraction.cshtml"
          }
        ]
      },
      {
        "url": "Events",
        "name": "Events",
        "category": "Miscellaneous",
        "uid": "00353575",
        "order": 14,
        "component": "Scheduler",
        "dir": "Schedule",
        "parentId": "035",
        "sourceFiles": [ { "displayName": "Events.cshtml", "path": "../Pages/Schedule/Events.cshtml" } ]
      }
    ],
    "order": 5,
    "uid": "035"
  },
{
    "name": "Calendar",
    "directory": "Calendar",
    "category": "Calendars",
    "Sdk": [ "Scheduler SDK" ],
    "samples": [
      {
        "url": "DefaultFunctionalities",
        "name": "Default Functionalities",
        "category": "Calendar",
        "uid": "0037370",
        "order": 0,
        "component": "Calendar",
        "dir": "Calendar",
        "parentId": "037",
        "sourceFiles": [
          {
            "displayName": "DefaultFunctionalities.cshtml",
            "path": "../Pages/Calendar/DefaultFunctionalities.cshtml"
          }
        ]
      },
      {
        "url": "DisabledDates",
        "name": "Disabled Dates",
        "category": "Calendar",
        "uid": "0037371",
        "order": 0,
        "component": "Calendar",
        "dir": "Calendar",
        "parentId": "037",
        "sourceFiles": [
          {
            "displayName": "DisabledDates.cshtml",
            "path": "../Pages/Calendar/DisabledDates.cshtml"
          }
        ]
      },
      {
        "url": "DateRange",
        "name": "Date Range",
        "category": "Calendar",
        "uid": "0037372",
        "order": 0,
        "component": "Calendar",
        "dir": "Calendar",
        "parentId": "037",
        "sourceFiles": [ { "displayName": "DateRange.cshtml", "path": "../Pages/Calendar/DateRange.cshtml" } ]
      },
      {
        "url": "SpecialDates",
        "name": "Special Dates",
        "category": "Calendar",
        "uid": "0037373",
        "order": 0,
        "component": "Calendar",
        "dir": "Calendar",
        "parentId": "037",
        "sourceFiles": [
          {
            "displayName": "SpecialDates.cshtml",
            "path": "../Pages/Calendar/SpecialDates.cshtml"
          }
        ]
      },
      {
        "url": "MultiSelection",
        "name": "Multiple Selection",
        "category": "Calendar",
        "uid": "0037374",
        "order": 0,
        "component": "Calendar",
        "dir": "Calendar",
        "parentId": "037",
        "sourceFiles": [
          {
            "displayName": "MultiSelection.cshtml",
            "path": "../Pages/Calendar/MultiSelection.cshtml"
          }
        ]
      },
      {
        "url": "MonthPicker",
        "name": "Month Picker",
        "category": "Calendar",
        "uid": "0037375",
        "order": 0,
        "component": "Calendar",
        "dir": "Calendar",
        "parentId": "037",
        "sourceFiles": [
          { "displayName": "MonthPicker.cshtml", "path": "../Pages/Calendar/MonthPicker.cshtml" }
        ]
      },
      {
        "url": "IslamicCalendar",
        "name": "Islamic Calendar",
        "category": "Calendar",
        "uid": "0037376",
        "order": 0,
        "component": "Calendar",
        "dir": "Calendar",
        "parentId": "037",
        "sourceFiles": [
          {
            "displayName": "IslamicCalendar.cshtml",
            "path": "../Pages/Calendar/IslamicCalendar.cshtml"
          }
        ]
      }
    ],
    "order": 5,
    "uid": "037"
  },
{
    "name": "DatePicker",
    "directory": "DatePicker",
    "category": "Calendars",
    "Sdk": [ "Scheduler SDK" ],
    "samples": [
      {
        "url": "DefaultFunctionalities",
        "name": "Default Functionalities",
        "category": "DatePicker",
        "uid": "0038380",
        "order": 0,
        "component": "DatePicker",
        "dir": "DatePicker",
        "parentId": "038",
        "sourceFiles": [
          {
            "displayName": "DefaultFunctionalities.cshtml",
            "path": "../Pages/DatePicker/DefaultFunctionalities.cshtml"
          }
        ]
      },
      {
        "url": "DisabledDates",
        "name": "Disabled Dates",
        "category": "DatePicker",
        "uid": "0038381",
        "order": 0,
        "component": "DatePicker",
        "dir": "DatePicker",
        "parentId": "038",
        "sourceFiles": [
          {
            "displayName": "DisabledDates.cshtml",
            "path": "../Pages/DatePicker/DisabledDates.cshtml"
          }
        ]
      },
      {
        "url": "DateRange",
        "name": "Date Range",
        "category": "DatePicker",
        "uid": "0038382",
        "order": 0,
        "component": "DatePicker",
        "dir": "DatePicker",
        "parentId": "038",
        "sourceFiles": [ { "displayName": "DateRange.cshtml", "path": "../Pages/DatePicker/DateRange.cshtml" } ]
      },
      {
        "url": "Format",
        "name": "Format",
        "category": "DatePicker",
        "uid": "0038383",
        "order": 0,
        "component": "DatePicker",
        "dir": "DatePicker",
        "parentId": "038",
        "sourceFiles": [ { "displayName": "Format.cshtml", "path": "../Pages/DatePicker/Format.cshtml" } ]
      },
      {
        "url": "SpecialDates",
        "name": "Special Dates",
        "category": "DatePicker",
        "uid": "0038384",
        "order": 0,
        "component": "DatePicker",
        "dir": "DatePicker",
        "parentId": "038",
        "sourceFiles": [
          {
            "displayName": "SpecialDates.cshtml",
            "path": "../Pages/DatePicker/SpecialDates.cshtml"
          }
        ]
      },
      {
        "url": "DatePickerFor",
        "name": "DatepickerFor",
        "category": "DatePicker",
        "uid": "0038385",
        "order": 0,
        "component": "DatePicker",
        "dir": "DatePicker",
        "parentId": "038"
      },
      {
        "url": "MonthPicker",
        "name": "Month Picker",
        "category": "DatePicker",
        "uid": "0038386",
        "order": 0,
        "component": "DatePicker",
        "dir": "DatePicker",
        "parentId": "038",
        "sourceFiles": [
          {
            "displayName": "MonthPicker.cshtml",
            "path": "../Pages/DatePicker/MonthPicker.cshtml"
          }
        ]
      },
      {
        "url": "InputMask",
        "name": "Mask Support",
        "category": "DatePicker",
        "uid": "0038387",
        "order": 0,
        "component": "DatePicker",
        "dir": "DatePicker",
        "parentId": "038",
        "sourceFiles": [ { "displayName": "InputMask.cshtml", "path": "../Pages/DatePicker/InputMask.cshtml" } ]
      }
    ],
    "order": 5,
    "uid": "038"
  },
{
    "name": "DateRangePicker",
    "directory": "DateRangePicker",
    "category": "Calendars",
    "Sdk": [ "Scheduler SDK" ],
    "samples": [
      {
        "url": "DefaultFunctionalities",
        "name": "Default Functionalities",
        "category": "DateRangePicker",
        "uid": "0039390",
        "order": 0,
        "component": "DateRangePicker",
        "dir": "DateRangePicker",
        "parentId": "039",
        "sourceFiles": [
          {
            "displayName": "DefaultFunctionalities.cshtml",
            "path": "../Pages/DateRangePicker/DefaultFunctionalities.cshtml"
          }
        ]
      },
      {
        "url": "DateRange",
        "name": "Date Range",
        "category": "DateRangePicker",
        "uid": "0039391",
        "order": 0,
        "component": "DateRangePicker",
        "dir": "DateRangePicker",
        "parentId": "039",
        "sourceFiles": [
          {
            "displayName": "DateRange.cshtml",
            "path": "../Pages/DateRangePicker/DateRange.cshtml"
          }
        ]
      },
      {
        "url": "DaySpan",
        "name": "Day Span",
        "category": "DateRangePicker",
        "uid": "0039392",
        "order": 0,
        "component": "DateRangePicker",
        "dir": "DateRangePicker",
        "parentId": "039",
        "sourceFiles": [ { "displayName": "DaySpan.cshtml", "path": "../Pages/DateRangePicker/DaySpan.cshtml" } ]
      },
      {
        "url": "Format",
        "name": "Format",
        "category": "DateRangePicker",
        "uid": "0039393",
        "order": 0,
        "component": "DateRangePicker",
        "dir": "DateRangePicker",
        "parentId": "039",
        "sourceFiles": [ { "displayName": "Format.cshtml", "path": "../Pages/DateRangePicker/Format.cshtml" } ]
      },
      {
        "url": "Presets",
        "name": "Preset Ranges",
        "category": "DateRangePicker",
        "uid": "0039394",
        "order": 0,
        "component": "DateRangePicker",
        "dir": "DateRangePicker",
        "parentId": "039",
        "sourceFiles": [ { "displayName": "Presets.cshtml", "path": "../Pages/DateRangePicker/Presets.cshtml" } ]
      },
      {
        "url": "DateRangePickerFor",
        "name": "DateRangePickerFor",
        "category": "DateRangePicker",
        "uid": "0039395",
        "order": 0,
        "component": "DateRangePicker",
        "dir": "DateRangePicker",
        "parentId": "039"
      },
      {
        "url": "MonthRangePicker",
        "name": "Month Range Picker",
        "category": "DateRangePicker",
        "uid": "0039396",
        "order": 0,
        "component": "DateRangePicker",
        "dir": "DateRangePicker",
        "parentId": "039",
        "sourceFiles": [
          {
            "displayName": "MonthRangePicker.cshtml",
            "path": "../Pages/DateRangePicker/MonthRangePicker.cshtml"
          }
        ]
      }
    ],
    "order": 5,
    "uid": "039"
  },
{
    "name": "DateTimePicker",
    "directory": "DateTimePicker",
    "category": "Calendars",
    "samples": [
      {
        "url": "DefaultFunctionalities",
        "name": "Default Functionalities",
        "category": "DateTimePicker",
        "uid": "0040400",
        "order": 0,
        "component": "DateTimePicker",
        "dir": "DateTimePicker",
        "parentId": "040",
        "sourceFiles": [
          {
            "displayName": "DefaultFunctionalities.cshtml",
            "path": "../Pages/DateTimePicker/DefaultFunctionalities.cshtml"
          }
        ]
      },
      {
        "url": "DisabledDates",
        "name": "Disabled Dates",
        "category": "DateTimePicker",
        "uid": "0040401",
        "order": 0,
        "component": "DateTimePicker",
        "dir": "DateTimePicker",
        "parentId": "040",
        "sourceFiles": [
          {
            "displayName": "DisabledDates.cshtml",
            "path": "../Pages/DateTimePicker/DisabledDates.cshtml"
          }
        ]
      },
      {
        "url": "DateTimeRange",
        "name": "DateTime Range",
        "category": "DateTimePicker",
        "uid": "0040402",
        "order": 0,
        "component": "DateTimePicker",
        "dir": "DateTimePicker",
        "parentId": "040",
        "sourceFiles": [
          {
            "displayName": "DateTimeRange.cshtml",
            "path": "../Pages/DateTimePicker/DateTimeRange.cshtml"
          }
        ]
      },
      {
        "url": "Format",
        "name": "Format",
        "category": "DateTimePicker",
        "uid": "0040403",
        "order": 0,
        "component": "DateTimePicker",
        "dir": "DateTimePicker",
        "parentId": "040",
        "sourceFiles": [ { "displayName": "Format.cshtml", "path": "../Pages/DateTimePicker/Format.cshtml" } ]
      },
      {
        "url": "SpecialDates",
        "name": "Special Dates",
        "category": "DateTimePicker",
        "uid": "0040404",
        "order": 0,
        "component": "DateTimePicker",
        "dir": "DateTimePicker",
        "parentId": "040",
        "sourceFiles": [
          {
            "displayName": "SpecialDates.cshtml",
            "path": "../Pages/DateTimePicker/SpecialDates.cshtml"
          }
        ]
      },
      {
        "url": "DateTimePickerFor",
        "name": "DateTimePickerFor",
        "category": "DateTimePicker",
        "uid": "0040405",
        "order": 0,
        "component": "DateTimePicker",
        "dir": "DateTimePicker",
        "parentId": "040"
      },
      {
        "url": "InputMask",
        "name": "Mask Support",
        "category": "DateTimePicker",
        "uid": "0040406",
        "order": 0,
        "component": "DateTimePicker",
        "dir": "DateTimePicker",
        "parentId": "040",
        "sourceFiles": [
          {
            "displayName": "InputMask.cshtml",
            "path": "../Pages/DateTimePicker/InputMask.cshtml"
          }
        ]
      }
    ],
    "order": 5,
    "uid": "040"
  },
{
    "name": "TimePicker",
    "directory": "TimePicker",
    "category": "Calendars",
    "Sdk": [ "Scheduler SDK" ],
    "samples": [
      {
        "url": "DefaultFunctionalities",
        "name": "Default Functionalities",
        "category": "TimePicker",
        "uid": "0041410",
        "order": 0,
        "component": "TimePicker",
        "dir": "TimePicker",
        "parentId": "041",
        "sourceFiles": [
          {
            "displayName": "DefaultFunctionalities.cshtml",
            "path": "../Pages/TimePicker/DefaultFunctionalities.cshtml"
          }
        ]
      },
      {
        "url": "Format",
        "name": "Format",
        "category": "TimePicker",
        "uid": "0041411",
        "order": 0,
        "component": "TimePicker",
        "dir": "TimePicker",
        "parentId": "041",
        "sourceFiles": [ { "displayName": "Format.cshtml", "path": "../Pages/TimePicker/Format.cshtml" } ]
      },
      {
        "url": "TimeRange",
        "name": "Time Range",
        "category": "TimePicker",
        "uid": "0041412",
        "order": 0,
        "component": "TimePicker",
        "dir": "TimePicker",
        "parentId": "041",
        "sourceFiles": [ { "displayName": "TimeRange.cshtml", "path": "../Pages/TimePicker/TimeRange.cshtml" } ]
      },
      {
        "url": "TimeDuration",
        "name": "Time Duration",
        "category": "TimePicker",
        "uid": "0041413",
        "order": 0,
        "component": "TimePicker",
        "dir": "TimePicker",
        "parentId": "041",
        "sourceFiles": [
          {
            "displayName": "TimeDuration.cshtml",
            "path": "../Pages/TimePicker/TimeDuration.cshtml"
          }
        ]
      },
      {
        "url": "TimePickerFor",
        "name": "TimePickerFor",
        "category": "TimePicker",
        "uid": "0041414",
        "order": 0,
        "component": "TimePicker",
        "dir": "TimePicker",
        "parentId": "041"
      },
      {
        "url": "InputMask",
        "name": "Mask Support",
        "category": "TimePicker",
        "uid": "0041415",
        "order": 0,
        "component": "TimePicker",
        "dir": "TimePicker",
        "parentId": "041",
        "sourceFiles": [ { "displayName": "InputMask.cshtml", "path": "../Pages/TimePicker/InputMask.cshtml" } ]
      }
    ],
    "order": 5,
    "uid": "041"
  }
]
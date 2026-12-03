if (!window) {

        var window = exports.window = {};
    }
    window.samplesList =[
{
    "name": "Scheduler",
    "directory": "Schedule",
    "category": "Calendars",
    "type": "update",
    "Sdk": [ "Scheduler SDK" ],
    "ftName": "scheduler",
    "samples": [
      {
        "url": "Overview",
        "name": "Overview",
        "category": "Scheduler",
        "uid": "0031310",
        "order": 0,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "Default",
        "name": "Default Functionalities",
        "category": "Scheduler",
        "uid": "0031311",
        "order": 0,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      
      {
        "url": "HolidayCalendar",
        "name": "Holiday Calendar",
        "category": "Product Use Case",
        "uid": "0031313",
        "order": 1,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "EmployeeShiftManagement",
        "name": "Shift Management",
        "category": "Product Use Case",
        "uid": "0031314",
        "order": 1,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "EventManagement",
        "name": "Tech Event Organizer",
        "category": "Product Use Case",
        "uid": "0031315",
        "order": 1,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },

      

      
      
      

      
      
      {
        "url": "LocalData",
        "name": "Local Data",
        "category": "Data Binding",
        "uid": "0031316",
        "order": 2,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "RemoteData",
        "name": "Remote Data",
        "category": "Data Binding",
        "uid": "0031317",
        "order": 2,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "CalendarIntegration",
        "name": "Sync Google Calendar",
        "category": "Data Binding",
        "uid": "0031318",
        "order": 2,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "RealTimeBinding",
        "name": "Real-Time Binding",
        "category": "Data Binding",
        "uid": "0031319",
        "order": 2,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031",
        "sourceFiles": [
          {
            "displayName": "realtimebinding.cshtml",
            "path": "../Home/GetHtml?path=Views/Schedule/RealTimeBinding.cshtml"
          },
          {
            "displayName": "realtimebindingcontroller.cs",
            "path": "../Controllers/Schedule/RealTimeBindingController.cs"
          },
          { "displayName": "schedulehub.cs", "path": "../Controllers/ScheduleHub.cs" }
        ]
      },
      {
        "url": "RecurrenceEvents",
        "name": "Recurring Events",
        "category": "Appointments",
        "uid": "00313110",
        "order": 3,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "BlockEvents",
        "name": "Blocking Dates and Time",
        "category": "Appointments",
        "uid": "00313111",
        "order": 3,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "EventBuffer",
        "name": "Event buffer",
        "type": "new",
        "category": "Appointments",
        "uid": "0031325",
        "order": 3,
        "component": "Scheduler",
        "notificationDescription": "The Event Buffer sample demonstrates how to reserve additional time before and after appointments using configurable buffer periods. The EnableBuffer feature allows events to include preparation and recovery time through BufferBefore and BufferAfter field mappings. Buffer-aware conflict detection helps prevent scheduling overlaps by considering the entire reserved duration, while visual buffer indicators clearly display occupied time ranges. This feature is supported in Day, Week, WorkWeek, Timeline Day, Timeline Week, and Timeline WorkWeek views, ensuring efficient resource planning and appointment management.",
        "dir": "Schedule",
        "parentId": "031"
      },
      
      {
        "url": "Timezone",
        "name": "Timezone",
        "category": "Appointments",
        "uid": "00313113",
        "order": 3,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "InlineEditing",
        "name": "Inline Editing",
        "category": "Appointments",
        "uid": "00313114",
        "order": 3,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "OverlapEvents",
        "name": "Conflict Free Event",
        "category": "Appointments",
        "uid": "00313115",
        "order": 3,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "ExternalDragDrop",
        "name": "External Drag and Drop",
        "category": "Drag and Drop",
        "uid": "00313116",
        "order": 4,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "MultipleDrag",
        "name": "Multiple Events Drag",
        "category": "Drag and Drop",
        "uid": "00313117",
        "order": 4,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "DragScheduleToSchedule",
        "name": "Multiple scheduler",
        "category": "Drag and Drop",
        "uid": "00313118",
        "order": 4,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      
      {
        "url": "VirtualScrolling",
        "name": "Virtual Scrolling",
        "category": "Scrolling",
        "uid": "00313120",
        "order": 5,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "DataVirtualization",
        "name": "Data Virtualization",
        "category": "Scrolling",
        "uid": "00313121",
        "order": 5,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "Views",
        "name": "Basic Views",
        "category": "Views",
        "uid": "00313122",
        "order": 6,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "Timeline",
        "name": "Timeline Views",
        "category": "Views",
        "uid": "00313123",
        "order": 6,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "Agenda",
        "name": "Agenda View",
        "category": "Views",
        "uid": "00313124",
        "order": 6,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "MonthAgenda",
        "name": "Month Agenda View",
        "category": "Views",
        "uid": "00313125",
        "order": 6,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "Year",
        "name": "Year View",
        "category": "Views",
        "uid": "00313126",
        "order": 6,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "CustomMonthView",
        "name": "Custom Month View",
        "category": "Views",
        "uid": "00313127",
        "order": 6,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "ViewBasedSettings",
        "name": "Individual View Settings",
        "category": "Views",
        "uid": "00313128",
        "order": 6,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "ExtendedViews",
        "name": "View Intervals",
        "category": "Views",
        "uid": "00313129",
        "order": 6,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      
      {
        "url": "TimelineResources",
        "name": "Room Scheduler",
        "category": "Multiple Resources",
        "uid": "00313130",
        "order": 7,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "FareCalendar",
        "name": "Fare Calendar",
        "category": "Multiple Resources",
        "uid": "00313131",
        "order": 7,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "Resource",
        "name": "Resources",
        "category": "Multiple Resources",
        "uid": "00313132",
        "order": 7,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "GroupEditing",
        "name": "Shared Events",
        "category": "Multiple Resources",
        "uid": "00313133",
        "order": 7,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "GroupCustomWorkdays",
        "name": "Different Work Days",
        "category": "Multiple Resources",
        "uid": "00313134",
        "order": 7,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "AddRemoveResources",
        "name": "Show/Hide Resources",
        "category": "Multiple Resources",
        "uid": "00313135",
        "order": 7,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "AdaptiveRows",
        "name": "Row Auto Height",
        "category": "Multiple Resources",
        "uid": "00313136",
        "order": 7,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "Group",
        "name": "Horizontal Grouping",
        "category": "Resource Grouping",
        "uid": "00313137",
        "order": 8,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "TimelineResourceGroup",
        "name": "Timeline Grouping",
        "category": "Resource Grouping",
        "uid": "00313138",
        "order": 8,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "GroupByDate",
        "name": "Date-wise Grouping",
        "category": "Resource Grouping",
        "uid": "00313139",
        "order": 8,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "GroupByChild",
        "name": "Hierarchical Grouping",
        "category": "Resource Grouping",
        "uid": "00313140",
        "order": 8,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "AdaptiveGrouping",
        "name": "Adaptive Grouping",
        "category": "Resource Grouping",
        "uid": "00313141",
        "order": 8,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "CellTemplate",
        "name": "Cell",
        "category": "Templates",
        "uid": "00313142",
        "order": 9,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "DateHeader",
        "name": "Date Header",
        "category": "Templates",
        "uid": "00313143",
        "order": 9,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "EventTemplate",
        "name": "Events",
        "category": "Templates",
        "uid": "00313144",
        "order": 9,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "Tooltip",
        "name": "Tooltip",
        "category": "Templates",
        "uid": "00313145",
        "order": 9,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "quickInfoTemplate",
        "name": "Quick Info Template",
        "category": "Templates",
        "uid": "00313146",
        "order": 9,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "EditorValidation",
        "name": "Field Validation",
        "category": "Editor Window",
        "uid": "00313147",
        "order": 10,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "EditorCustomField",
        "name": "Additional Fields",
        "category": "Editor Window",
        "uid": "00313148",
        "order": 10,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "EditorTemplate",
        "name": "Editor Template",
        "category": "Editor Window",
        "uid": "00313149",
        "order": 10,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "HeaderRows",
        "name": "Header Rows",
        "category": "Customization",
        "uid": "00313150",
        "order": 11,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "TimeScale",
        "name": "Timescale",
        "category": "Customization",
        "uid": "00313151",
        "order": 11,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "ContextMenu",
        "name": "Context Menu",
        "category": "Customization",
        "uid": "00313152",
        "order": 11,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "HeaderBar",
        "name": "Header Bar",
        "category": "Customization",
        "uid": "00313153",
        "order": 11,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "ScrollTime",
        "name": "Scroll Time",
        "category": "Customization",
        "uid": "00313154",
        "order": 11,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "WorkDays",
        "name": "Work Days",
        "category": "Customization",
        "uid": "00313155",
        "order": 11,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "HideWeekend",
        "name": "Hide Non-Working Days",
        "category": "Customization",
        "uid": "00313156",
        "order": 11,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "WorkHours",
        "name": "Work Hours",
        "category": "Customization",
        "uid": "00313157",
        "order": 11,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "DayHourLimit",
        "name": "Day Hour Limit",
        "category": "Customization",
        "uid": "00313158",
        "order": 11,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "CellDimension",
        "name": "Cell Dimension",
        "category": "Customization",
        "uid": "00313159",
        "order": 11,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "ReadonlyEvents",
        "name": "Read-only Events",
        "category": "Customization",
        "uid": "00313160",
        "order": 11,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "Reminder",
        "name": "Reminder",
        "category": "Customization",
        "uid": "00313161",
        "order": 11,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "ExcelExport",
        "name": "Excel Exporting",
        "category": "Exporting",
        "uid": "00313162",
        "order": 12,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "CalendarExportImport",
        "name": "Export and Import ICS",
        "category": "Exporting",
        "uid": "00313163",
        "order": 12,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "Print",
        "name": "Print",
        "category": "Exporting",
        "uid": "00313164",
        "order": 12,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "RecurrenceRuleGenerator",
        "name": "Rule Generator",
        "category": "Recurrence Editor",
        "uid": "00313165",
        "order": 13,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "RecurrencePopulateRule",
        "name": "Populate Rule",
        "category": "Recurrence Editor",
        "uid": "00313166",
        "order": 13,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "Clipboard",
        "name": "Clipboard",
        "category": "Miscellaneous",
        "uid": "00313167",
        "order": 14,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031",
        "description": "This demo showcases clipboard operations (cut, copy, and paste) with Scheduler events, along with a context menu for additional actions."
      },
      {
        "url": "KeyboardInteraction",
        "name": "Keyboard Interaction",
        "category": "Miscellaneous",
        "uid": "00313168",
        "order": 14,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      },
      {
        "url": "Events",
        "name": "Events",
        "category": "Miscellaneous",
        "uid": "00313169",
        "order": 14,
        "component": "Schedule",
        "dir": "Schedule",
        "parentId": "031"
      }
    ],
    "order": 4,
    "uid": "031"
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
        "order": 0,
        "component": "Calendar",
        "dir": "Calendar",
        "parentId": "033",
        "uid": "0033330"
      },
      {
        "url": "DisabledDates",
        "name": "Disabled Dates",
        "category": "Calendar",
        "order": 0,
        "component": "Calendar",
        "dir": "Calendar",
        "parentId": "033",
        "uid": "0033331"
      },
      {
        "url": "SpecialDates",
        "name": "Special Dates",
        "category": "Calendar",
        "order": 0,
        "component": "Calendar",
        "dir": "Calendar",
        "parentId": "033",
        "uid": "0033332"
      },
      {
        "url": "DateRange",
        "name": "Date Range",
        "category": "Calendar",
        "order": 0,
        "component": "Calendar",
        "dir": "Calendar",
        "parentId": "033",
        "uid": "0033333"
      },
      {
        "url": "MultiSelection",
        "name": "Multi Selection",
        "category": "Calendar",
        "order": 0,
        "component": "Calendar",
        "dir": "Calendar",
        "parentId": "033",
        "uid": "0033334"
      },
      {
        "url": "IslamicCalendar",
        "name": "Islamic Calendar",
        "category": "Calendar",
        "order": 0,
        "component": "Calendar",
        "dir": "Calendar",
        "parentId": "033",
        "uid": "0033335"
      },
      {
        "url": "MonthPicker",
        "name": "Month Picker",
        "category": "Calendar",
        "order": 0,
        "component": "Calendar",
        "dir": "Calendar",
        "parentId": "033",
        "uid": "0033336"
      }
    ],
    "order": 4,
    "uid": "033"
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
        "order": 0,
        "component": "DatePicker",
        "dir": "DatePicker",
        "parentId": "034",
        "uid": "0034340"
      },
      {
        "url": "DisabledDates",
        "name": "Disabled Dates",
        "category": "DatePicker",
        "order": 0,
        "component": "DatePicker",
        "dir": "DatePicker",
        "parentId": "034",
        "uid": "0034341"
      },
      {
        "url": "DateRange",
        "name": "Date Range",
        "category": "DatePicker",
        "order": 0,
        "component": "DatePicker",
        "dir": "DatePicker",
        "parentId": "034",
        "uid": "0034342"
      },
      {
        "url": "DateFormats",
        "name": "Date Formats",
        "category": "DatePicker",
        "order": 0,
        "component": "DatePicker",
        "dir": "DatePicker",
        "parentId": "034",
        "uid": "0034343"
      },
      {
        "url": "SpecialDates",
        "name": "Special Dates",
        "category": "DatePicker",
        "order": 0,
        "component": "DatePicker",
        "dir": "DatePicker",
        "parentId": "034",
        "uid": "0034344"
      },
      {
        "url": "DatePickerFor",
        "name": "DatePickerFor",
        "category": "DatePicker",
        "order": 0,
        "component": "DatePicker",
        "dir": "DatePicker",
        "parentId": "034",
        "uid": "0034345"
      },
      {
        "url": "MonthPicker",
        "name": "Month Picker",
        "category": "DatePicker",
        "order": 0,
        "component": "DatePicker",
        "dir": "DatePicker",
        "parentId": "034",
        "uid": "0034346"
      },
      {
        "url": "InputMask",
        "name": "Mask Support",
        "category": "DatePicker",
        "order": 0,
        "component": "DatePicker",
        "dir": "DatePicker",
        "parentId": "034",
        "uid": "0034347"
      }
    ],
    "order": 4,
    "uid": "034"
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
        "order": 0,
        "component": "DateRangePicker",
        "dir": "DateRangePicker",
        "parentId": "035",
        "uid": "0035350"
      },
      {
        "url": "DateRange",
        "name": "Date Range",
        "category": "DateRangePicker",
        "order": 0,
        "component": "DateRangePicker",
        "dir": "DateRangePicker",
        "parentId": "035",
        "uid": "0035351"
      },
      {
        "url": "DaySpan",
        "name": "Day Span",
        "category": "DateRangePicker",
        "order": 0,
        "component": "DateRangePicker",
        "dir": "DateRangePicker",
        "parentId": "035",
        "uid": "0035352"
      },
      {
        "url": "Format",
        "name": "Format",
        "category": "DateRangePicker",
        "order": 0,
        "component": "DateRangePicker",
        "dir": "DateRangePicker",
        "parentId": "035",
        "uid": "0035353"
      },
      {
        "url": "Presets",
        "name": "Preset Ranges",
        "category": "DateRangePicker",
        "order": 0,
        "component": "DateRangePicker",
        "dir": "DateRangePicker",
        "parentId": "035",
        "uid": "0035354"
      },
      {
        "url": "MonthRangePicker",
        "name": "Month Range Picker",
        "category": "DateRangePicker",
        "order": 0,
        "component": "DateRangePicker",
        "dir": "DateRangePicker",
        "parentId": "035",
        "uid": "0035355"
      }
    ],
    "order": 4,
    "uid": "035"
  },
{
    "name": "DateTimePicker",
    "directory": "DateTimePicker",
    "category": "Calendars",
    "Sdk": [ ],
    "samples": [
      {
        "url": "DefaultFunctionalities",
        "name": "Default Functionalities",
        "category": "DateTimePicker",
        "order": 0,
        "component": "DateTimePicker",
        "dir": "DateTimePicker",
        "parentId": "036",
        "uid": "0036360"
      },
      {
        "url": "DisabledDates",
        "name": "Disabled Dates",
        "category": "DateTimePicker",
        "order": 0,
        "component": "DateTimePicker",
        "dir": "DateTimePicker",
        "parentId": "036",
        "uid": "0036361"
      },
      {
        "url": "DateRange",
        "name": "Date Range",
        "category": "DateTimePicker",
        "order": 0,
        "component": "DateTimePicker",
        "dir": "DateTimePicker",
        "parentId": "036",
        "uid": "0036362"
      },
      {
        "url": "Format",
        "name": "Format",
        "category": "DateTimePicker",
        "order": 0,
        "component": "DateTimePicker",
        "dir": "DateTimePicker",
        "parentId": "036",
        "uid": "0036363"
      },
      {
        "url": "SpecialDates",
        "name": "Special Dates",
        "category": "DateTimePicker",
        "order": 0,
        "component": "DateTimePicker",
        "dir": "DateTimePicker",
        "parentId": "036",
        "uid": "0036364"
      },
      {
        "url": "DateTimePickerFor",
        "name": "DateTimePickerFor",
        "category": "DateTimePicker",
        "order": 0,
        "component": "DateTimePicker",
        "dir": "DateTimePicker",
        "parentId": "036",
        "uid": "0036365"
      },
      {
        "url": "InputMask",
        "name": "Mask Support",
        "category": "DateTimePicker",
        "order": 0,
        "component": "DateTimePicker",
        "dir": "DateTimePicker",
        "parentId": "036",
        "uid": "0036366"
      }
    ],
    "order": 4,
    "uid": "036"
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
        "order": 0,
        "component": "TimePicker",
        "dir": "TimePicker",
        "parentId": "037",
        "uid": "0037370"
      },
      {
        "url": "TimeRange",
        "name": "Time Range",
        "category": "TimePicker",
        "order": 0,
        "component": "TimePicker",
        "dir": "TimePicker",
        "parentId": "037",
        "uid": "0037371"
      },
      {
        "url": "TimeFormat",
        "name": "Time Format",
        "category": "TimePicker",
        "order": 0,
        "component": "TimePicker",
        "dir": "TimePicker",
        "parentId": "037",
        "uid": "0037372"
      },
      {
        "url": "TimeDuration",
        "name": "Time Duration",
        "category": "TimePicker",
        "order": 0,
        "component": "TimePicker",
        "dir": "TimePicker",
        "parentId": "037",
        "uid": "0037373"
      },
      {
        "url": "TimePickerFor",
        "name": "TimePickerFor",
        "category": "TimePicker",
        "order": 0,
        "component": "TimePicker",
        "dir": "TimePicker",
        "parentId": "037",
        "uid": "0037374"
      },
      {
        "url": "InputMask",
        "name": "Mask Support",
        "category": "TimePicker",
        "order": 0,
        "component": "TimePicker",
        "dir": "TimePicker",
        "parentId": "037",
        "uid": "0037375"
      }
    ],
    "order": 4,
    "uid": "037"
  }
]
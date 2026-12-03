namespace BlazorDemos
{
    internal partial class SampleConfig
    {
        internal SampleConfig()
        {
#if SERVER
#endif
            SampleBrowser.SampleList.Add(new SampleList
            {
                Name = "Scheduler",
                Category = "Scheduler & Calendars",
                Directory = "Schedule/Scheduler",
                Samples = Scheduler,
                ControllerName = "Scheduler",
                DemoPath = "scheduler/overview",
                Type = SampleType.Updated
            });
            SampleBrowser.SampleList.Add(new SampleList
            {
                Name = "Calendar",
                Category = "Scheduler & Calendars",
                Directory = "Calendars/Calendar",
                Type = SampleType.None,
                Samples = Calendar,
                ControllerName = "Calendar",
                DemoPath = "calendar/default-functionalities"
            });
            SampleBrowser.SampleList.Add(new SampleList
            {
                Name = "DatePicker",
                Category = "Scheduler & Calendars",
                Directory = "Calendars/DatePicker",
                Type = SampleType.None,
                Samples = DatePicker,
                ControllerName = "DatePicker",
                DemoPath = "datepicker/default-functionalities"
            });
            SampleBrowser.SampleList.Add(new SampleList
            {
                Name = "DateRangePicker",
                Category = "Scheduler & Calendars",
                Directory = "Calendars/DateRangePicker",
                Type = SampleType.None,
                Samples = DateRangePicker,
                ControllerName = "DateRangePicker",
                DemoPath = "daterangepicker/default-functionalities"
            });
            SampleBrowser.SampleList.Add(new SampleList
            {
                Name = "DateTime Picker",
                Category = "Scheduler & Calendars",
                Directory = "Calendars/DateTimePicker",
                Type = SampleType.None,
                Samples = DateTimePicker,
                ControllerName = "DateTimePicker",
                DemoPath = "datetime-picker/default-functionalities"
            });
            SampleBrowser.SampleList.Add(new SampleList
            {
                Name = "TimePicker",
                Category = "Scheduler & Calendars",
                Directory = "Calendars/TimePicker",
                Type = SampleType.None,
                Samples = TimePicker,
                ControllerName = "TimePicker",
                DemoPath = "timepicker/default-functionalities"
            });
#if SERVER
#endif
        }
    }
}


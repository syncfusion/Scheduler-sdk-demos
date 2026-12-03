"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.samplesList = void 0;
var config_1 = require("../schedule/config");
var config_2 = require("../calendar/config");
var config_3 = require("../datepicker/config");
var config_4 = require("../datetimepicker/config");
var config_5 = require("../daterangepicker/config");
var config_6 = require("../timepicker/config");
var config_7 = require("../ai-schedule/config");
exports.samplesList = [
    {
        'name': 'Scheduler', 'category': 'Smart AI Solutions', 'order': '01', 'path': 'ai-schedule', 'samples': config_7.AISchedulerSampleOrder
    },
    {
        'name': 'Scheduler', 'type': 'update', 'category': 'Calendars', 'order': '02', 'path': 'schedule', 'samples': config_1.ScheduleSampleOrder, 'ftName': 'scheduler'
    },
    {
        'name': 'Calendar', 'category': 'Calendars', 'order': '04', 'path': 'calendar', 'samples': config_2.CalendarSampleOrder
    },
    {
        'name': 'DatePicker', 'category': 'Calendars', 'order': '04', 'path': 'datepicker', 'samples': config_3.DatePickerSampleOrder
    },
    {
        'name': 'DateRangePicker', 'category': 'Calendars', 'order': '04', 'path': 'daterangepicker', 'samples': config_5.DateRangePickerSampleOrder
    },
    {
        'name': 'DateTimePicker', 'category': 'Calendars', 'order': '04', 'path': 'datetimepicker', 'samples': config_4.DateTimeOrder
    },
    {
        'name': 'TimePicker', 'category': 'Calendars', 'order': '04', 'path': 'timepicker', 'samples': config_6.TimePickerSampleOrder
    }
];

"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventBuffer = void 0;
var React = require("react");
var ej2_react_schedule_1 = require("@syncfusion/ej2-react-schedule");
var ej2_react_popups_1 = require("@syncfusion/ej2-react-popups");
require("./event-buffer.css");
var sample_base_1 = require("../common/sample-base");
var roomData = [
    { RoomId: 1, RoomText: 'Cardiac Surgery Suite', Specialty: 'Cardiology', RoomColor: '#ef4444', Icon: '\u2764' },
    { RoomId: 2, RoomText: 'Orthopedic Center', Specialty: 'Orthopedics', RoomColor: '#2563eb', Icon: '🦴' },
    { RoomId: 3, RoomText: 'Neuroscience Unit', Specialty: 'Neurology', RoomColor: '#8b5cf6', Icon: '🧠' },
    { RoomId: 4, RoomText: 'Pediatric Care Suite', Specialty: 'Pediatrics', RoomColor: '#10b981', Icon: '👶' },
    { RoomId: 5, RoomText: 'Emergency Trauma Bay', Specialty: 'Emergency', RoomColor: '#f97316', Icon: '🚑' },
    { RoomId: 6, RoomText: 'Diagnostic Imaging Center', Specialty: 'Radiology', RoomColor: '#0ea5e9', Icon: '🔬' }
];
var subjects = {
    Cardiology: ['Cardiac Checkup', 'Heart Valve Assessment', 'Stress Test', 'ECG Review'],
    Orthopedics: ['Knee Replacement', 'Bone Fracture Review', 'Spine Consultation'],
    Neurology: ['Neurology Evaluation', 'Brain MRI Review'],
    Pediatrics: ['Child Wellness Exam', 'Vaccination Follow-up'],
    Emergency: ['Trauma Assessment', 'Emergency Consultation'],
    Radiology: ['MRI Scan Review', 'CT Scan Analysis']
};
var generateEvents = function (date) {
    var events = [];
    var id = date.getDate() * 100;
    roomData.forEach(function (room) {
        var roomSubjects = subjects[room.Specialty] || ['Procedure'];
        var startPatterns = [
            { hour: 9, minute: 0 },
            { hour: 9, minute: 15 },
            { hour: 9, minute: 30 },
            { hour: 9, minute: 45 }
        ];
        var secondPatterns = [
            { hour: 11, minute: 0 },
            { hour: 11, minute: 15 },
            { hour: 11, minute: 30 },
            { hour: 11, minute: 45 }
        ];
        var pattern1 = startPatterns[Math.floor(Math.random() * startPatterns.length)];
        var pattern2 = secondPatterns[Math.floor(Math.random() * secondPatterns.length)];
        var createEvent = function (startHour, startMinute) {
            var duration = [75, 90][Math.floor(Math.random() * 2)];
            var bufferBefore = [30, 45, 60][Math.floor(Math.random() * 3)];
            var bufferAfter = [30, 45, 60][Math.floor(Math.random() * 3)];
            var subject = roomSubjects[Math.floor(Math.random() * roomSubjects.length)];
            var startTime = new Date(date.getFullYear(), date.getMonth(), date.getDate(), startHour, startMinute);
            var endTime = new Date(startTime.getTime() + duration * 60000);
            return {
                Id: id++,
                Subject: subject,
                StartTime: startTime,
                EndTime: endTime,
                IsAllDay: false,
                RoomId: room.RoomId,
                RequiredSkill: room.Specialty,
                bufferBefore: bufferBefore,
                bufferAfter: bufferAfter
            };
        };
        events.push(createEvent(pattern1.hour, pattern1.minute));
        events.push(createEvent(pattern2.hour, pattern2.minute));
    });
    return events;
};
var generateAllEvents = function (selectedDate) {
    var previousDate = new Date(selectedDate);
    previousDate.setDate(previousDate.getDate() - 1);
    var nextDate = new Date(selectedDate);
    nextDate.setDate(nextDate.getDate() + 1);
    return __spreadArray(__spreadArray(__spreadArray([], generateEvents(previousDate), true), generateEvents(selectedDate), true), generateEvents(nextDate), true);
};
var EventBuffer = /** @class */ (function (_super) {
    __extends(EventBuffer, _super);
    function EventBuffer(props, context) {
        var _this = _super.call(this, props, context) || this;
        _this.bufferTemplate = function (args) {
            var isBefore = args.bufferType === 'before';
            var duration = isBefore ? args.data.bufferBefore : args.data.bufferAfter;
            var iconSrc = isBefore
                ? 'https://ej2.syncfusion.com/demos/src/schedule/images/health-day.svg'
                : 'https://ej2.syncfusion.com/demos/src/schedule/images/cancer-day.svg';
            // 1) duration < 10 -> hide completely
            if (duration < 10) {
                return React.createElement(React.Fragment, null);
            }
            var currentView = _this.scheduleObj && _this.scheduleObj.currentView;
            var isDayView = currentView === 'Day';
            if (isDayView) {
                // Day view
                // 10 <= duration <= 15 -> text only
                // duration > 15 -> image + text
                return duration > 15 && (React.createElement("div", { className: "buffer-minimal" },
                    React.createElement("img", { className: "buffer-svg-icon", src: iconSrc, alt: "" }),
                    React.createElement("span", { className: "buffer-duration" },
                        duration,
                        " min")));
            }
            // TimelineDay / TimelineWeek views
            // 10 <= duration <= 20 -> image only
            // duration > 20 -> image + text
            return (React.createElement("div", { className: "buffer-minimal" },
                React.createElement("img", { className: "buffer-svg-icon", src: iconSrc, alt: "" }),
                duration > 20 && (React.createElement("span", { className: "buffer-duration" },
                    duration,
                    " min"))));
        };
        _this.surgeryData = generateAllEvents(new Date());
        return _this;
    }
    EventBuffer.prototype.headerIndentTemplate = function () {
        if (this.scheduleObj && this.scheduleObj.currentView === 'Day') {
            return null;
        }
        return (React.createElement("div", { className: "resource-header-title" },
            React.createElement("div", { className: "resource-header-main" }, "Operating Rooms"),
            React.createElement("div", { className: "resource-header-sub" }, "Surgery Suites")));
    };
    EventBuffer.prototype.resourceHeaderTemplate = function (props) {
        return (React.createElement("div", { className: "medical-resource" },
            React.createElement("div", { className: "medical-resource-icon" }, props.resourceData.Icon),
            React.createElement("div", { className: "medical-resource-content" },
                React.createElement("div", { className: "medical-resource-specialty" }, props.resourceData.Specialty))));
    };
    EventBuffer.prototype.onDragStop = function (args) {
        var data = Array.isArray(args.data) ? args.data[0] : args.data;
        var room = roomData.find(function (r) { return r.RoomId === data.RoomId; });
        if (!room) {
            return;
        }
        // Cancel the drag when the room's specialty doesn't match the event's RequiredSkill
        if (room.Specialty !== data.RequiredSkill) {
            args.cancel = true;
            this.dialogRef.setProperties({
                enableRtl: this.scheduleObj.element.classList.contains('e-rtl')
            });
            if (this.dialogRef) {
                this.dialogRef.show();
            }
        }
    };
    EventBuffer.prototype.onActionBegin = function (args) {
        if (args.requestType === 'eventCreate') {
            var records = args.data;
            records.forEach(function (event) {
                var room = roomData.find(function (r) { return r.RoomId === event.RoomId; });
                if (room) {
                    event.RequiredSkill = room.Specialty;
                }
            });
        }
    };
    EventBuffer.prototype.render = function () {
        var _this = this;
        return (React.createElement("div", { className: 'schedule-control-section' },
            React.createElement("div", { className: 'col-lg-12 control-section' },
                React.createElement("div", { className: 'control-wrapper' },
                    React.createElement(ej2_react_popups_1.DialogComponent, { ref: function (dialog) { return _this.dialogRef = dialog; }, visible: false, isModal: true, width: "320px", header: "Alert", showCloseIcon: true, animationSettings: { effect: 'Zoom', duration: 400, delay: 0 }, content: "Events cannot be scheduled in this operating room because it does not match the required specialty.", buttons: [
                            {
                                click: function () { return _this.dialogRef && _this.dialogRef.hide(); },
                                buttonModel: { content: 'Ok', isPrimary: true }
                            }
                        ] }),
                    React.createElement(ej2_react_schedule_1.ScheduleComponent, { cssClass: 'medical-scheduler', ref: function (schedule) { return _this.scheduleObj = schedule; }, width: '100%', height: "650px", workHours: { start: '08:00', end: '18:00' }, selectedDate: new Date(), headerIndentTemplate: this.headerIndentTemplate.bind(this), resourceHeaderTemplate: this.resourceHeaderTemplate.bind(this), currentView: 'TimelineDay', allowOverlap: false, dragStop: this.onDragStop.bind(this), actionBegin: this.onActionBegin.bind(this), group: { resources: ['Rooms'] }, timeScale: { enable: true, interval: 60, slotCount: 4 }, eventSettings: {
                            dataSource: this.surgeryData,
                            enableBuffer: true,
                            bufferTemplate: this.bufferTemplate,
                            fields: {
                                bufferBefore: { name: 'bufferBefore' },
                                bufferAfter: { name: 'bufferAfter' }
                            }
                        } },
                        React.createElement(ej2_react_schedule_1.ViewsDirective, null,
                            React.createElement(ej2_react_schedule_1.ViewDirective, { option: 'Day' }),
                            React.createElement(ej2_react_schedule_1.ViewDirective, { option: 'TimelineDay' }),
                            React.createElement(ej2_react_schedule_1.ViewDirective, { option: 'TimelineWeek' })),
                        React.createElement(ej2_react_schedule_1.ResourcesDirective, null,
                            React.createElement(ej2_react_schedule_1.ResourceDirective, { field: 'RoomId', title: 'Operating Room', name: 'Rooms', dataSource: roomData, textField: 'RoomText', idField: 'RoomId', colorField: 'RoomColor' })),
                        React.createElement(ej2_react_schedule_1.Inject, { services: [ej2_react_schedule_1.Day, ej2_react_schedule_1.TimelineViews, ej2_react_schedule_1.DragAndDrop, ej2_react_schedule_1.Resize] })))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This surgery scheduling demo highlights efficient operating room management using configurable pre-procedure and post-procedure buffer times within the Scheduler. Plan surgeries with dedicated preparation and recovery periods, reduce scheduling overlaps, maximize operating room utilization, and streamline healthcare appointment coordination.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null,
                    "The ",
                    React.createElement("a", { target: "_blank", href: "https://ej2.syncfusion.com/react/documentation/api/schedule/eventSettings#enablebuffer" },
                        React.createElement("code", null, "enableBuffer")),
                    " property of ",
                    React.createElement("code", null, "eventSettings"),
                    " activates the buffer feature. The",
                    React.createElement("code", null, "bufferBefore"),
                    " and ",
                    React.createElement("code", null, "bufferAfter"),
                    " field mappings (in minutes) are configured through ",
                    React.createElement("code", null, "eventSettings.fields"),
                    ", and a custom ",
                    React.createElement("code", null, "bufferTemplate"),
                    " renders an icon and the buffer duration inside the buffer pill. Conflict detection with ",
                    React.createElement("code", null, "allowOverlap=false"),
                    "also flags the buffered reserved range, and drag-and-drop is restricted to the room matching the event\u2019s required specialty."),
                React.createElement("p", null, "Buffers are supported across timeline and vertical time-grid views (Day, Week, WorkWeek, Timeline Day, Timeline Week, Timeline WorkWeek) and re-anchor on the EVENT edges during drag and resize previews."),
                React.createElement("p", null,
                    "Looking for the full React Scheduler component overview, features, pricing, and documentation? Visit our",
                    React.createElement("a", { target: "_blank", href: "https://www.syncfusion.com/react-components/react-scheduler" }, " React Scheduler"),
                    " component page."))));
    };
    return EventBuffer;
}(sample_base_1.SampleBase));
exports.EventBuffer = EventBuffer;

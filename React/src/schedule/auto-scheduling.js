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
exports.AutoScheduling = void 0;
var React = require("react");
require("./auto-scheduling.css");
var ej2_react_schedule_1 = require("@syncfusion/ej2-react-schedule");
var ej2_react_grids_1 = require("@syncfusion/ej2-react-grids");
var ej2_react_buttons_1 = require("@syncfusion/ej2-react-buttons");
var sample_base_1 = require("../common/sample-base");
var AutoScheduling = /** @class */ (function (_super) {
    __extends(AutoScheduling, _super);
    function AutoScheduling() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.selectedDate = new Date();
        _this.resourceData = [
            { text: "Smith", id: 1, color: "#df5286", group: "Doctor", skills: ["Cardiology", "General"] },
            { text: "Lee", id: 2, color: "#7fa900", group: "Doctor", skills: ["Pediatrics", "General"] },
            { text: "Patel", id: 3, color: "#ea7a57", group: "Doctor", skills: ["Surgery", "General"] },
            { text: "Amy", id: 4, color: "#5978ee", group: "Nurse", skills: ["ICU", "Ward"] },
            { text: "John", id: 5, color: "#00bdae", group: "Nurse", skills: ["ER", "Ward"] },
            { text: "Sara", id: 6, color: "#f57b42", group: "Nurse", skills: ["ICU", "ER"] },
        ];
        _this.gridData = [
            { Task: "Cardiology Consultation", Duration: "2 Hours", RequiredSkill: "Cardiology" },
            { Task: "Pediatric Health Assessment", Duration: "1 Hour", RequiredSkill: "Pediatrics" },
            { Task: "Pre-Surgical Evaluation", Duration: "3 Hours", RequiredSkill: "Surgery" },
            { Task: "Critical Care Monitoring", Duration: "2 Hours", RequiredSkill: "ICU" },
            { Task: "Emergency Patient Intake", Duration: "1 Hour", RequiredSkill: "ER" },
            { Task: "Inpatient Care Management", Duration: "2 Hours", RequiredSkill: "Ward" },
            { Task: "General Medical Examination", Duration: "1 Hour", RequiredSkill: "General" },
            { Task: "Emergency Case Assessment", Duration: "1 Hour", RequiredSkill: "ER" }
        ];
        _this.getInitialEvents = function () {
            var today = new Date();
            today.setHours(0, 0, 0, 0);
            return [
                {
                    Id: 1,
                    Subject: 'Cardiac Checkup - Mr. Johnson',
                    StartTime: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 9, 0),
                    EndTime: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 11, 30),
                    IsAllDay: false,
                    StaffId: 1,
                    RequiredSkill: 'Cardiology',
                },
                {
                    Id: 2,
                    Subject: 'Consultation - ECG Review',
                    StartTime: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 12, 0),
                    EndTime: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 14, 0),
                    IsAllDay: false,
                    StaffId: 1,
                    RequiredSkill: 'Cardiology',
                },
                {
                    Id: 3,
                    Subject: 'Child Wellness Exam - Emma',
                    StartTime: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 9, 0),
                    EndTime: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 11, 0),
                    IsAllDay: false,
                    StaffId: 2,
                    RequiredSkill: 'Pediatrics',
                },
                {
                    Id: 4,
                    Subject: 'Vaccination Clinic',
                    StartTime: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 11, 30),
                    EndTime: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 13, 0),
                    IsAllDay: false,
                    StaffId: 2,
                    RequiredSkill: 'General',
                },
                {
                    Id: 5,
                    Subject: 'Pre-Op Assessment',
                    StartTime: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 9, 0),
                    EndTime: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 10, 30),
                    IsAllDay: false,
                    StaffId: 3,
                    RequiredSkill: 'Surgery',
                },
                {
                    Id: 6,
                    Subject: 'Surgical Consultation - Mrs. Smith',
                    StartTime: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 11, 0),
                    EndTime: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 13, 30),
                    IsAllDay: false,
                    StaffId: 3,
                    RequiredSkill: 'Surgery',
                },
                {
                    Id: 7,
                    Subject: 'ICU Patient Monitoring',
                    StartTime: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 9, 30),
                    EndTime: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 12, 30),
                    IsAllDay: false,
                    StaffId: 4,
                    RequiredSkill: 'ICU',
                },
                {
                    Id: 8,
                    Subject: 'Vitals Check - ICU Ward',
                    StartTime: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 13, 0),
                    EndTime: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 14, 0),
                    IsAllDay: false,
                    StaffId: 4,
                    RequiredSkill: 'Ward',
                },
                {
                    Id: 9,
                    Subject: 'ER Triage - Patient Intake',
                    StartTime: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 9, 0),
                    EndTime: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 11, 0),
                    IsAllDay: false,
                    StaffId: 5,
                    RequiredSkill: 'ER',
                },
                {
                    Id: 10,
                    Subject: 'Emergency Response Team',
                    StartTime: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 15, 30),
                    EndTime: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 17, 0),
                    IsAllDay: false,
                    StaffId: 5,
                    RequiredSkill: 'ER',
                },
                {
                    Id: 11,
                    Subject: 'ICU Support & Monitoring',
                    StartTime: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 11, 0),
                    EndTime: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 13, 0),
                    IsAllDay: false,
                    StaffId: 6,
                    RequiredSkill: 'ICU',
                },
                {
                    Id: 12,
                    Subject: 'ER Support - Critical Care',
                    StartTime: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 16, 0),
                    EndTime: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 17, 30),
                    IsAllDay: false,
                    StaffId: 6,
                    RequiredSkill: 'ER',
                },
            ];
        };
        _this.eventSettings = { dataSource: _this.getInitialEvents() };
        _this.group = { enableCompactView: false, resources: ["Staff"] };
        _this.editOptions = {
            allowEditing: true,
            allowAdding: true,
            allowDeleting: true,
        };
        _this.resourceWorkload = new Map();
        _this.draggedEventData = null;
        _this.maxDailyWorkload = 8;
        _this.scheduledAppointments = new Set();
        _this.rowDrag = function (args) {
            args.cancel = true;
        };
        _this.isTimeSlotAvailableForResource = function (resourceId, startTime, endTime) {
            if (!_this.scheduleRef) {
                return false;
            }
            var scheduleObj = _this.scheduleRef;
            var allEvents = scheduleObj.getEvents() || [];
            var proposedDay = new Date(startTime);
            proposedDay.setHours(0, 0, 0, 0);
            return !allEvents.some(function (event) {
                if (event.StaffId !== resourceId) {
                    return false;
                }
                var eventDay = new Date(event.StartTime);
                eventDay.setHours(0, 0, 0, 0);
                if (eventDay.getTime() !== proposedDay.getTime()) {
                    return false;
                }
                var eventStart = new Date(event.StartTime).getTime();
                var eventEnd = new Date(event.EndTime).getTime();
                return startTime.getTime() < eventEnd && endTime.getTime() > eventStart;
            });
        };
        _this.rowDrop = function (args) {
            var scheduleObj = _this.scheduleRef;
            if (scheduleObj && _this.gridObj && scheduleObj.element.contains(args.target)) {
                var cellData = scheduleObj.getCellDetails(args.target);
                if (cellData && typeof cellData.groupIndex === "number") {
                    var resourceDetails_1 = scheduleObj.getResourcesByIndex(cellData.groupIndex);
                    var appointment_1 = args.data[0];
                    var durationStr = appointment_1.Duration;
                    var durationHours = parseInt(durationStr.split(" ")[0], 10);
                    var resource = _this.resourceData.find(function (r) { return r.id === resourceDetails_1.resourceData.id; });
                    if (!resource || !resource.skills.includes(appointment_1.RequiredSkill)) {
                        return;
                    }
                    var workload = _this.getResourceWorkloadForDate(resource.id, cellData.startTime);
                    if (workload + durationHours > _this.maxDailyWorkload) {
                        return;
                    }
                    var startTime = new Date(cellData.startTime);
                    var endTime = new Date(startTime.getTime() + durationHours * 60 * 60 * 1000);
                    if (!_this.isTimeSlotAvailableForResource(resourceDetails_1.resourceData.id, startTime, endTime)) {
                        return;
                    }
                    var allEvents = scheduleObj.getEvents();
                    var maxId = 0;
                    if (allEvents && allEvents.length > 0) {
                        maxId = Math.max.apply(Math, allEvents.map(function (e) { return typeof e.Id === 'number' ? e.Id : 0; }));
                    }
                    var eventData = {
                        Id: maxId + 1,
                        Subject: appointment_1.Task,
                        StartTime: startTime,
                        EndTime: endTime,
                        IsAllDay: cellData.isAllDay,
                        StaffId: resourceDetails_1.resourceData.id,
                        RequiredSkill: appointment_1.RequiredSkill,
                    };
                    scheduleObj.addEvent(eventData);
                    var appointmentKey = "".concat(appointment_1.Task, "|").concat(appointment_1.RequiredSkill);
                    _this.scheduledAppointments.add(appointmentKey);
                    _this.gridData = _this.gridData.filter(function (item) { return !(item.Task === appointment_1.Task &&
                        item.RequiredSkill === appointment_1.RequiredSkill); });
                    if (_this.gridObj) {
                        _this.gridObj.dataSource = _this.gridData;
                        _this.gridObj.refresh();
                    }
                }
            }
        };
        _this.handleEventDragStart = function (args) {
            _this.draggedEventData = args.data;
        };
        _this.handleEventDragStop = function (args) {
            if (_this.draggedEventData && args.data) {
                var hasResourceChanged = _this.draggedEventData.StaffId !== args.data.StaffId;
                var hasTimeChanged = new Date(_this.draggedEventData.StartTime).getTime() !== new Date(args.data.StartTime).getTime();
                if (hasResourceChanged || hasTimeChanged) {
                    var targetResource = _this.resourceData.find(function (r) { return r.id === args.data.StaffId; });
                    var eventSkill = _this.draggedEventData.RequiredSkill || _this.getEventSkill(_this.draggedEventData);
                    var startTime = new Date(args.data.StartTime);
                    var endTime = new Date(args.data.EndTime);
                    var durationMs = endTime.getTime() - startTime.getTime();
                    var durationHours = durationMs / (1000 * 60 * 60);
                    if (targetResource && !targetResource.skills.includes(eventSkill)) {
                        args.data.StaffId = _this.draggedEventData.StaffId;
                        args.data.StartTime = new Date(_this.draggedEventData.StartTime);
                        args.data.EndTime = new Date(_this.draggedEventData.EndTime);
                        if (_this.scheduleRef) {
                            _this.scheduleRef.saveEvent(args.data);
                        }
                    }
                    else {
                        var currentWorkload = _this.getResourceWorkloadForDate(args.data.StaffId, startTime, args.data.Id);
                        if (currentWorkload + durationHours > _this.maxDailyWorkload) {
                            args.data.StaffId = _this.draggedEventData.StaffId;
                            args.data.StartTime = new Date(_this.draggedEventData.StartTime);
                            args.data.EndTime = new Date(_this.draggedEventData.EndTime);
                            if (_this.scheduleRef) {
                                _this.scheduleRef.saveEvent(args.data);
                            }
                        }
                        else {
                            if (eventSkill) {
                                args.data.RequiredSkill = eventSkill;
                            }
                        }
                    }
                }
            }
            _this.draggedEventData = null;
        };
        _this.getEventSkill = function (eventData) {
            if (eventData.RequiredSkill)
                return eventData.RequiredSkill;
            var subject = eventData.Subject || '';
            for (var _i = 0, _a = _this.resourceData; _i < _a.length; _i++) {
                var resource = _a[_i];
                for (var _b = 0, _c = resource.skills; _b < _c.length; _b++) {
                    var skill = _c[_b];
                    if (subject.includes(skill)) {
                        return skill;
                    }
                }
            }
            return 'General';
        };
        _this.getResourceWorkloadForDate = function (resourceId, date, excludeEventId) {
            if (!_this.scheduleRef)
                return 0;
            var scheduleObj = _this.scheduleRef;
            var dayStart = new Date(date);
            dayStart.setHours(0, 0, 0, 0);
            var dayEnd = new Date(date);
            dayEnd.setHours(23, 59, 59, 999);
            var allEvents = scheduleObj.getEvents() || [];
            var totalHours = 0;
            for (var _i = 0, allEvents_1 = allEvents; _i < allEvents_1.length; _i++) {
                var event_1 = allEvents_1[_i];
                var eventDate = new Date(event_1.StartTime);
                eventDate.setHours(0, 0, 0, 0);
                var isOnSameDay = eventDate.getTime() === dayStart.getTime();
                var isForResource = event_1.StaffId === resourceId;
                var isNotExcluded = !excludeEventId || event_1.Id !== excludeEventId;
                if (isOnSameDay && isForResource && isNotExcluded) {
                    var startTime = new Date(event_1.StartTime);
                    var endTime = new Date(event_1.EndTime);
                    var durationMs = endTime.getTime() - startTime.getTime();
                    var hours = durationMs / (1000 * 60 * 60);
                    totalHours += hours;
                }
            }
            return totalHours;
        };
        _this.findAvailableTimeSlotForResource = function (resourceId, durationHours, date, tempScheduledEvents) {
            if (!_this.scheduleRef) {
                return null;
            }
            var scheduleObj = _this.scheduleRef;
            var dayStart = new Date(date);
            dayStart.setHours(0, 0, 0, 0);
            var dayEnd = new Date(date);
            dayEnd.setHours(23, 59, 59, 999);
            var workingStart = new Date(dayStart);
            workingStart.setHours(9, 0, 0, 0);
            var workingEnd = new Date(dayStart);
            workingEnd.setHours(23, 0, 0, 0);
            var allEvents = scheduleObj.getEvents(dayStart, dayEnd) || [];
            var resourceEvents = allEvents
                .filter(function (event) { return event.StaffId === resourceId; })
                .sort(function (a, b) {
                return new Date(a.StartTime).getTime() - new Date(b.StartTime).getTime();
            });
            if (tempScheduledEvents && tempScheduledEvents.length > 0) {
                var tempResourceEvents = tempScheduledEvents
                    .filter(function (event) { return event.StaffId === resourceId; })
                    .sort(function (a, b) {
                    return new Date(a.StartTime).getTime() - new Date(b.StartTime).getTime();
                });
                resourceEvents = __spreadArray(__spreadArray([], resourceEvents, true), tempResourceEvents, true).sort(function (a, b) {
                    return new Date(a.StartTime).getTime() - new Date(b.StartTime).getTime();
                });
            }
            var durationMs = durationHours * 60 * 60 * 1000;
            if (resourceEvents.length === 0) {
                if (workingStart.getTime() + durationMs <= workingEnd.getTime()) {
                    return {
                        startTime: new Date(workingStart),
                        endTime: new Date(workingStart.getTime() + durationMs),
                    };
                }
            }
            else {
                var firstEventStart = new Date(resourceEvents[0].StartTime).getTime();
                if (workingStart.getTime() + durationMs <= firstEventStart) {
                    return {
                        startTime: new Date(workingStart),
                        endTime: new Date(workingStart.getTime() + durationMs),
                    };
                }
                for (var i = 0; i < resourceEvents.length - 1; i++) {
                    var currentEventEnd = new Date(resourceEvents[i].EndTime).getTime();
                    var nextEventStart = new Date(resourceEvents[i + 1].StartTime).getTime();
                    if (nextEventStart - currentEventEnd >= durationMs) {
                        return {
                            startTime: new Date(currentEventEnd),
                            endTime: new Date(currentEventEnd + durationMs),
                        };
                    }
                }
                var lastEventEnd = new Date(resourceEvents[resourceEvents.length - 1].EndTime).getTime();
                if (lastEventEnd + durationMs <= workingEnd.getTime()) {
                    return {
                        startTime: new Date(lastEventEnd),
                        endTime: new Date(lastEventEnd + durationMs),
                    };
                }
            }
            return null;
        };
        _this.handleAutoScheduling = function () {
            if (!_this.scheduleRef || !_this.gridObj)
                return;
            var scheduleObj = _this.scheduleRef;
            var appointmentsToSchedule = _this.gridData.filter(function (appt) {
                var appointmentKey = "".concat(appt.Task, "|").concat(appt.RequiredSkill);
                return !_this.scheduledAppointments.has(appointmentKey);
            });
            var successfullyScheduled = [];
            var tempScheduledEvents = [];
            _this.resourceWorkload.clear();
            var scheduleDate = _this.scheduleRef.selectedDate || new Date();
            var dayStart = new Date(scheduleDate);
            dayStart.setHours(0, 0, 0, 0);
            for (var _i = 0, _a = _this.resourceData; _i < _a.length; _i++) {
                var resource = _a[_i];
                _this.resourceWorkload.set(resource.id, _this.getResourceWorkloadForDate(resource.id, dayStart));
            }
            var allExistingEvents = scheduleObj.getEvents() || [];
            var maxEventId = 0;
            if (allExistingEvents.length > 0) {
                maxEventId = Math.max.apply(Math, allExistingEvents.map(function (e) { return typeof e.Id === 'number' ? e.Id : 0; }));
            }
            var nextEventId = maxEventId + 1;
            var _loop_1 = function (appt) {
                var matchingResources = _this.resourceData.filter(function (r) {
                    return r.skills.includes(appt.RequiredSkill);
                });
                if (matchingResources.length === 0)
                    return "continue";
                var durationHours = parseInt(appt.Duration.split(" ")[0], 10);
                var bestResource = null;
                var bestSlot = null;
                var bestWorkload = Infinity;
                for (var _c = 0, matchingResources_1 = matchingResources; _c < matchingResources_1.length; _c++) {
                    var resource = matchingResources_1[_c];
                    var currentWorkload = _this.resourceWorkload.get(resource.id) || 0;
                    if (currentWorkload + durationHours > _this.maxDailyWorkload) {
                        continue;
                    }
                    var slot = _this.findAvailableTimeSlotForResource(resource.id, durationHours, dayStart, tempScheduledEvents);
                    if (!slot) {
                        continue;
                    }
                    if (currentWorkload < bestWorkload) {
                        bestResource = resource;
                        bestSlot = slot;
                        bestWorkload = currentWorkload;
                    }
                }
                if (!bestResource || !bestSlot) {
                    return "continue";
                }
                var eventData = {
                    Id: nextEventId,
                    Subject: appt.Task,
                    StartTime: bestSlot.startTime,
                    EndTime: bestSlot.endTime,
                    IsAllDay: false,
                    StaffId: bestResource.id,
                    RequiredSkill: appt.RequiredSkill,
                };
                scheduleObj.addEvent(eventData);
                tempScheduledEvents.push(eventData);
                var appointmentKey = "".concat(appt.Task, "|").concat(appt.RequiredSkill);
                _this.scheduledAppointments.add(appointmentKey);
                _this.resourceWorkload.set(bestResource.id, bestWorkload + durationHours);
                successfullyScheduled.push(appt.Task);
                nextEventId++;
            };
            for (var _b = 0, appointmentsToSchedule_1 = appointmentsToSchedule; _b < appointmentsToSchedule_1.length; _b++) {
                var appt = appointmentsToSchedule_1[_b];
                _loop_1(appt);
            }
            _this.gridData = _this.gridData.filter(function (item) {
                var appointmentKey = "".concat(item.Task, "|").concat(item.RequiredSkill);
                return !_this.scheduledAppointments.has(appointmentKey);
            });
            _this.gridObj.dataSource = _this.gridData;
            _this.gridObj.dataBind();
        };
        _this.onDataBound = function () {
            var scheduleObj = _this.scheduleRef;
            var resourceCells = scheduleObj.element.querySelectorAll(".e-resource-cells .e-resource-text");
            var workcells = scheduleObj.element.querySelector(".e-work-cells");
            if (!workcells)
                return;
            var timestamp = Number(workcells.getAttribute("data-date"));
            var startDate = new Date(timestamp);
            var endDate = new Date(startDate);
            endDate.setDate(startDate.getDate() + 1);
            var events = scheduleObj.getEvents(startDate, endDate, true);
            var eventsMap = new Map();
            for (var i = 0; i < events.length; i++) {
                var staffId = events[i].StaffId;
                if (!eventsMap.has(staffId)) {
                    eventsMap.set(staffId, []);
                }
                eventsMap.get(staffId).push(events[i]);
            }
            var _loop_2 = function (i) {
                var cell = resourceCells[i];
                var resourceText = cell.getAttribute("data-resource-id");
                var resourceId = resourceText ? parseInt(resourceText, 10) : i + 1;
                var resourceEvents = eventsMap.get(resourceId) || [];
                var currentText = cell.innerText;
                var eventCount = resourceEvents.length;
                var resource = _this.resourceData.find(function (r) { return r.id === resourceId; });
                if (!resource)
                    return "continue";
                var workload = _this.getResourceWorkloadForDate(resourceId, startDate);
                cell.innerHTML = '';
                var container = document.createElement('div');
                container.className = 'resource-header-container';
                var avatar = document.createElement('div');
                avatar.className = 'resource-header-avatar';
                avatar.style.backgroundColor = resource.color;
                avatar.textContent = resource.text.charAt(0).toUpperCase();
                var infoDiv = document.createElement('div');
                infoDiv.className = 'resource-header-info';
                var workloadDiv = document.createElement('div');
                workloadDiv.className = 'resource-header-workload';
                workloadDiv.textContent = "".concat(workload, "/8h");
                var nameDiv = document.createElement('div');
                nameDiv.className = 'resource-header-name';
                nameDiv.textContent = resource.text;
                infoDiv.appendChild(nameDiv);
                if (resource.skills.length > 0) {
                    var skillsDiv_1 = document.createElement('div');
                    skillsDiv_1.className = 'resource-header-skills';
                    resource.skills.forEach(function (skill) {
                        var skillBadge = document.createElement('span');
                        skillBadge.className = 'skill-badge';
                        skillBadge.textContent = skill;
                        skillsDiv_1.appendChild(skillBadge);
                    });
                    infoDiv.appendChild(skillsDiv_1);
                }
                container.appendChild(avatar);
                container.appendChild(infoDiv);
                container.appendChild(workloadDiv);
                cell.appendChild(container);
            };
            for (var i = 0; i < resourceCells.length; i++) {
                _loop_2(i);
            }
        };
        _this.onActionBegin = function (args) {
            if (args.requestType === 'toolbarItemRendering') {
                var autoScheduleItem = {
                    align: 'Right',
                    template: function () { return (React.createElement(ej2_react_buttons_1.ButtonComponent, { cssClass: 'e-primary', onClick: _this.handleAutoScheduling }, "Auto Scheduling")); }
                };
                args.items.push(autoScheduleItem);
                return;
            }
            if (args.requestType !== 'eventChange') {
                return;
            }
            var eventData = Array.isArray(args.data) ? args.data[0] : args.data;
            var startTime = new Date(eventData.StartTime);
            var endTime = new Date(eventData.EndTime);
            var durationHours = (endTime.getTime() - startTime.getTime()) /
                (1000 * 60 * 60);
            var workload = _this.getResourceWorkloadForDate(eventData.StaffId, startTime, eventData.Id);
            if (workload + durationHours > _this.maxDailyWorkload) {
                args.cancel = true;
            }
        };
        _this.onCellClick = function (args) {
            args.cancel = true;
        };
        _this.onPopupOpen = function (args) {
            if (args.type === 'Editor') {
                args.cancel = true;
            }
        };
        _this.taskTemplate = function (props) {
            return (React.createElement("div", { className: "task-template" },
                React.createElement("div", { className: "task-name" }, props.Task),
                React.createElement("div", { className: "task-skill" }, props.RequiredSkill)));
        };
        return _this;
    }
    AutoScheduling.prototype.render = function () {
        var _this = this;
        return (React.createElement("div", { className: 'schedule-control-section' },
            React.createElement("div", { className: "col-lg-12 control-section" },
                React.createElement("div", { className: "control-wrapper auto-scheduling" },
                    React.createElement("div", { className: "schedule-container" },
                        React.createElement("div", { className: "schedule-content" },
                            React.createElement("h5", { style: { textAlign: 'center', margin: '0', position: 'relative', bottom: '10px' } }, "Automated Appointment Assignment"),
                            React.createElement(ej2_react_schedule_1.ScheduleComponent, { id: "Schedule", ref: function (schedule) { return (_this.scheduleRef = schedule); }, width: "100%", height: "100%", currentView: "TimelineDay", selectedDate: this.selectedDate, group: this.group, allowOverlap: false, eventSettings: { dataSource: this.eventSettings.dataSource, fields: { subject: { name: 'Subject' }, startTime: { name: 'StartTime' }, endTime: { name: 'EndTime' }, resourceId: { name: 'StaffId' } } }, cssClass: "grid-auto-scheduling", dragStart: this.handleEventDragStart, dragStop: this.handleEventDragStop, dataBound: this.onDataBound, actionBegin: this.onActionBegin, cellClick: this.onCellClick, popupOpen: this.onPopupOpen },
                                React.createElement(ej2_react_schedule_1.ViewsDirective, null,
                                    React.createElement(ej2_react_schedule_1.ViewDirective, { option: "TimelineDay" })),
                                React.createElement(ej2_react_schedule_1.ResourcesDirective, null,
                                    React.createElement(ej2_react_schedule_1.ResourceDirective, { field: "StaffId", title: "Staff", name: "Staff", allowMultiple: false, dataSource: this.resourceData, textField: "text", idField: "id", colorField: "color", groupIDField: "group" })),
                                React.createElement(ej2_react_schedule_1.Inject, { services: [ej2_react_schedule_1.TimelineViews, ej2_react_schedule_1.DragAndDrop] }))),
                        React.createElement("div", { className: "grid-content" },
                            React.createElement("h5", { style: { textAlign: 'center', margin: '0', position: 'relative', bottom: '10px' } }, "Unplanned Appointments"),
                            React.createElement(ej2_react_grids_1.GridComponent, { dataSource: this.gridData, cssClass: "drag-grid-data", width: "300px", height: "100%", allowRowDragAndDrop: true, rowDrop: this.rowDrop, rowDrag: this.rowDrag, editSettings: this.editOptions, rowDropSettings: { targetID: "Schedule" }, ref: function (grid) { return (_this.gridObj = grid); } },
                                React.createElement(ej2_react_grids_1.ColumnsDirective, null,
                                    React.createElement(ej2_react_grids_1.ColumnDirective, { field: "Task", headerText: "Task", width: 200, template: this.taskTemplate }),
                                    React.createElement(ej2_react_grids_1.ColumnDirective, { field: "Duration", headerText: "Duration", width: 110 })),
                                React.createElement(ej2_react_schedule_1.Inject, { services: [ej2_react_grids_1.RowDD, ej2_react_grids_1.Edit] })))))),
            React.createElement("div", { id: 'action-description' },
                React.createElement("p", null, "This demo showcases Auto Scheduling in the Scheduler with skill-based resource allocation, workload balancing, and automated appointment assignment. Automatically assign unplanned appointments to the most suitable doctor or nurse based on required skills, availability, and optimized time slot matching.")),
            React.createElement("div", { id: 'description' },
                React.createElement("p", null, "Auto Scheduling in the Scheduler helps healthcare teams efficiently assign patient appointments to qualified staff members. Unplanned appointments are listed in the grid with their required skills, while the Scheduler displays the current workload and availability of each resource."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Skill-Based Assignment"),
                    React.createElement("br", null),
                    "Appointments are automatically matched to doctors and nurses who possess the required skill. The scheduler ensures that only qualified resources can be assigned to specialized tasks such as Cardiology, Pediatrics, Surgery, ICU, ER, and Ward care."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Workload Balancing"),
                    React.createElement("br", null),
                    "The scheduling algorithm distributes appointments across available resources while respecting the configured daily workload limit. This helps prevent overbooking and promotes balanced utilization of staff members."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Automatic Scheduling"),
                    React.createElement("br", null),
                    "Clicking the ",
                    React.createElement("b", null, "Auto Scheduling"),
                    " button analyzes resource skills, workload capacity, and available schedule gaps to find the most appropriate time slot for each unplanned appointment."),
                React.createElement("p", null,
                    React.createElement("strong", null, "Interactive Scheduling"),
                    React.createElement("br", null),
                    "Appointments can also be manually assigned by dragging records from the grid into the Scheduler. Skill matching, workload limits, and schedule conflict validation are automatically enforced during drag-and-drop operations."),
                React.createElement("p", null,
                    "Looking for the full React Scheduler component overview, features, pricing, and documentation? Visit our ",
                    React.createElement("a", { href: "https://www.syncfusion.com/scheduler-sdk/react-scheduler", target: "_blank" }, "React Scheduler"),
                    " page."))));
    };
    return AutoScheduling;
}(sample_base_1.SampleBase));
exports.AutoScheduling = AutoScheduling;

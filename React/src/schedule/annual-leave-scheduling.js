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
exports.AnnualLeaveScheduling = void 0;
var React = require("react");
var ej2_react_schedule_1 = require("@syncfusion/ej2-react-schedule");
var ej2_react_navigations_1 = require("@syncfusion/ej2-react-navigations");
var sample_base_1 = require("../common/sample-base");
require("./annual-leave-scheduling.css");
var AnnualLeaveScheduling = /** @class */ (function (_super) {
    __extends(AnnualLeaveScheduling, _super);
    function AnnualLeaveScheduling(props) {
        var _this = _super.call(this, props) || this;
        _this.scheduleObj = null;
        _this.openedFromButton = false;
        _this.contextMenuObj = null;
        _this.selectedLeaveRecord = null;
        _this.statusMetaMap = {
            pending: {
                label: 'Pending',
                eventClass: 'annual-leave-status-pending',
                badgeClass: 'annual-leave-badge-pending'
            },
            approved: {
                label: 'Approved',
                eventClass: 'annual-leave-status-approved',
                badgeClass: 'annual-leave-badge-approved'
            }
        };
        _this.leaveData = [];
        _this.employeeResources = [];
        _this.contentWrap = null;
        _this.handleScheduleScroll = function () {
            var _a;
            (_a = _this.contextMenuObj) === null || _a === void 0 ? void 0 : _a.close();
        };
        _this.onPopupOpen = function (args) {
            if (args.type === 'QuickInfo' ||
                args.type === 'ViewEventInfo' ||
                args.type === 'Editor' ||
                args.type === 'EditEventInfo') {
                args.cancel = true;
            }
        };
        _this.eventTemplate = function (props) {
            var isSingleDay = props.LeaveDaysCount === 1;
            return (React.createElement("div", { className: "annual-leave-card" },
                React.createElement("button", { type: "button", className: "leave-menu-btn", onClick: function (e) {
                        var _a;
                        e.preventDefault();
                        e.stopPropagation();
                        _this.selectedLeaveRecord = props;
                        _this.openedFromButton = true;
                        (_a = _this.contextMenuObj) === null || _a === void 0 ? void 0 : _a.open(e.pageY, e.pageX);
                    } }, "\u22EE"),
                React.createElement("span", { className: "annual-leave-badge ".concat(props.StatusBadgeClass) },
                    React.createElement("span", { className: "e-icons ".concat(props.Status === 'approved'
                            ? 'e-check'
                            : 'e-clock') }),
                    !isSingleDay && (React.createElement("span", { className: "status-label" }, props.StatusLabel))),
                React.createElement("div", { className: "annual-leave-duration" }, isSingleDay
                    ? '1 day'
                    : "".concat(props.LeaveDaysCount, " days"))));
        };
        _this.resourceHeaderTemplate = function (props) {
            var totalLeaveDays = _this.getTotalLeaveDaysForEmployee(props.resourceData.EmployeeName);
            var isMobile = window.innerWidth <= 768;
            return (React.createElement("div", { className: "template-wrap" },
                React.createElement("div", null, props.resourceData.EmployeeName),
                isMobile ? (React.createElement("div", { className: "leave-total-mobile" },
                    totalLeaveDays,
                    " day",
                    totalLeaveDays !== 1 ? 's' : '')) : (React.createElement("div", null,
                    totalLeaveDays,
                    " day",
                    totalLeaveDays !== 1 ? 's' : ''))));
        };
        _this.headerIndentTemplate = function () {
            var isMobile = window.innerWidth <= 768;
            return (React.createElement("div", { className: "template-wrap header-indent" },
                React.createElement("div", null, "Employee"),
                !isMobile && React.createElement("div", null, "Total Leave")));
        };
        var currentYear = new Date().getFullYear();
        var currentMonth = new Date().getMonth();
        var allEmployees = ['Ava Johnson', 'Daniel Martin', 'Sofia Patel', 'Sofi'];
        _this.leaveData = [
            _this.normalizeLeaveRecord({
                Id: 1,
                Subject: 'Ava Johnson - Leave 1',
                EmployeeName: 'Ava Johnson',
                LeaveType: 'Casual Leave',
                StartTime: new Date(currentYear, currentMonth, 5),
                EndTime: new Date(currentYear, currentMonth, 6, 23, 59),
                IsAllDay: true,
                DurationText: '2 working days',
                Status: 'approved'
            }),
            _this.normalizeLeaveRecord({
                Id: 2,
                Subject: 'Ava Johnson - Leave 2',
                EmployeeName: 'Ava Johnson',
                LeaveType: 'Earned Leave',
                StartTime: new Date(currentYear, currentMonth, 12),
                EndTime: new Date(currentYear, currentMonth, 13, 23, 59),
                IsAllDay: true,
                DurationText: '2 working days',
                Status: 'pending'
            }),
            _this.normalizeLeaveRecord({
                Id: 3,
                Subject: 'Daniel Martin - Leave',
                EmployeeName: 'Daniel Martin',
                LeaveType: 'Casual Leave',
                StartTime: new Date(currentYear, currentMonth, 18),
                EndTime: new Date(currentYear, currentMonth, 19, 23, 59),
                IsAllDay: true,
                DurationText: '2 working days',
                Status: 'approved'
            }),
            _this.normalizeLeaveRecord({
                Id: 4,
                Subject: 'Sofia Patel - Leave 1',
                EmployeeName: 'Sofia Patel',
                LeaveType: 'Casual Leave',
                StartTime: new Date(currentYear, currentMonth, 10),
                EndTime: new Date(currentYear, currentMonth, 12, 23, 59),
                IsAllDay: true,
                DurationText: '3 working days',
                Status: 'pending'
            }),
            _this.normalizeLeaveRecord({
                Id: 5,
                Subject: 'Sofia Patel - Leave 2',
                EmployeeName: 'Sofia Patel',
                LeaveType: 'Earned Leave',
                StartTime: new Date(currentYear, currentMonth, 21),
                EndTime: new Date(currentYear, currentMonth, 23, 23, 59),
                IsAllDay: true,
                DurationText: '3 working days',
                Status: 'approved'
            }),
            _this.normalizeLeaveRecord({
                Id: 6,
                Subject: 'Sophia Williams - Leave',
                EmployeeName: 'Sophia Williams',
                LeaveType: 'Casual Leave',
                StartTime: new Date(currentYear, currentMonth, 14),
                EndTime: new Date(currentYear, currentMonth, 15, 23, 59),
                IsAllDay: true,
                DurationText: '2 working days',
                Status: 'pending'
            }),
            _this.normalizeLeaveRecord({
                Id: 7,
                Subject: 'Daniel Martin - Leave',
                EmployeeName: 'Daniel Martin',
                LeaveType: 'Casual Leave',
                StartTime: new Date(currentYear, currentMonth, 8),
                EndTime: new Date(currentYear, currentMonth, 10, 23, 59),
                IsAllDay: true,
                DurationText: '3 working days',
                Status: 'approved'
            }),
            _this.normalizeLeaveRecord({
                Id: 8,
                Subject: 'Daniel Martin - Leave',
                EmployeeName: 'Daniel Martin',
                LeaveType: 'Earned Leave',
                StartTime: new Date(currentYear, currentMonth + 1, 14),
                EndTime: new Date(currentYear, currentMonth + 1, 15, 23, 59),
                IsAllDay: true,
                DurationText: '2 working days',
                Status: 'approved'
            }),
            _this.normalizeLeaveRecord({
                Id: 9,
                Subject: 'Sophia Williams - Leave',
                EmployeeName: 'Sophia Williams',
                LeaveType: 'Earned Leave',
                StartTime: new Date(currentYear, currentMonth, 4),
                EndTime: new Date(currentYear, currentMonth, 5, 23, 59),
                IsAllDay: true,
                DurationText: '2 working days',
                Status: 'pending'
            }),
            _this.normalizeLeaveRecord({
                Id: 10,
                Subject: 'Sophia Williams - Leave',
                EmployeeName: 'Sophia Williams',
                LeaveType: 'Earned Leave',
                StartTime: new Date(currentYear, currentMonth, 22),
                EndTime: new Date(currentYear, currentMonth, 23, 23, 59),
                IsAllDay: true,
                DurationText: '2 working days',
                Status: 'pending'
            }),
            _this.normalizeLeaveRecord({
                Id: 11,
                Subject: 'Ava Johnson - Leave 2',
                EmployeeName: 'Ava Johnson',
                LeaveType: 'Casual Leave',
                StartTime: new Date(currentYear, currentMonth + 1, 18),
                EndTime: new Date(currentYear, currentMonth + 1, 20, 23, 59),
                IsAllDay: true,
                DurationText: '3 working days',
                Status: 'pending'
            }),
            _this.normalizeLeaveRecord({
                Id: 12,
                Subject: 'Sarah Anderson - Leave',
                EmployeeName: 'Sarah Anderson',
                LeaveType: 'Earned Leave',
                StartTime: new Date(currentYear, currentMonth, 9),
                EndTime: new Date(currentYear, currentMonth, 10, 23, 59),
                IsAllDay: true,
                DurationText: '2 working days',
                Status: 'pending'
            }),
            _this.normalizeLeaveRecord({
                Id: 13,
                Subject: 'Sarah Anderson - Leave',
                EmployeeName: 'Sarah Anderson',
                LeaveType: 'Casual Leave',
                StartTime: new Date(currentYear, currentMonth, 17),
                EndTime: new Date(currentYear, currentMonth, 18, 23, 59),
                IsAllDay: true,
                DurationText: '2 working days',
                Status: 'pending'
            }),
            _this.normalizeLeaveRecord({
                Id: 14,
                Subject: 'Sarah Anderson - Leave',
                EmployeeName: 'Sarah Anderson',
                LeaveType: 'Casual Leave',
                StartTime: new Date(currentYear, currentMonth + 1, 17),
                EndTime: new Date(currentYear, currentMonth + 1, 17, 23, 59),
                IsAllDay: true,
                DurationText: '1 working day',
                Status: 'pending'
            }),
            _this.normalizeLeaveRecord({
                Id: 15,
                Subject: 'Lisa Thompson - Leave',
                EmployeeName: 'Lisa Thompson',
                LeaveType: 'Casual Leave',
                StartTime: new Date(currentYear, currentMonth, 10),
                EndTime: new Date(currentYear, currentMonth, 12, 23, 59),
                IsAllDay: true,
                DurationText: '2 working days',
                Status: 'pending'
            }),
            _this.normalizeLeaveRecord({
                Id: 16,
                Subject: 'Lisa Thompson - Leave',
                EmployeeName: 'Lisa Thompson',
                LeaveType: 'Casual Leave',
                StartTime: new Date(currentYear, currentMonth + 1, 15),
                EndTime: new Date(currentYear, currentMonth + 1, 16, 23, 59),
                IsAllDay: true,
                DurationText: '2 working days',
                Status: 'pending'
            })
        ];
        var totals = {};
        _this.leaveData.forEach(function (e) {
            totals[e.EmployeeName] =
                (totals[e.EmployeeName] || 0) + e.LeaveDaysCount;
        });
        _this.employeeResources = allEmployees.map(function (empName) { return ({
            Id: empName,
            EmployeeName: empName,
            LeaveTotalDisplay: totals[empName] || 0
        }); });
        return _this;
    }
    AnnualLeaveScheduling.prototype.getStatusMeta = function (status) {
        return this.statusMetaMap[(status || 'pending').toLowerCase()];
    };
    AnnualLeaveScheduling.prototype.getLeaveDayCount = function (start, end) {
        var diff = Math.round((new Date(end.getFullYear(), end.getMonth(), end.getDate()).getTime() -
            new Date(start.getFullYear(), start.getMonth(), start.getDate()).getTime()) /
            86400000);
        return diff + 1;
    };
    AnnualLeaveScheduling.prototype.getDateRangeText = function (start, end) {
        var s = start.toLocaleDateString('en-US', {
            day: '2-digit',
            month: 'short'
        });
        var e = end.toLocaleDateString('en-US', {
            day: '2-digit',
            month: 'short'
        });
        return "".concat(s, " - ").concat(e);
    };
    AnnualLeaveScheduling.prototype.normalizeLeaveRecord = function (record) {
        var meta = this.getStatusMeta(record.Status);
        record.StatusLabel = meta.label;
        record.StatusBadgeClass = meta.badgeClass;
        // Ensure dates are parsed first
        record.StartTime = this.parseDate(record.StartTime);
        record.EndTime = this.parseDate(record.EndTime);
        record.LeaveDaysCount = this.getLeaveDayCount(record.StartTime, record.EndTime);
        record.LeaveDaysText =
            "".concat(record.LeaveDaysCount, " day").concat(record.LeaveDaysCount > 1 ? 's' : '');
        record.DateRangeText = this.getDateRangeText(record.StartTime, record.EndTime);
        return record;
    };
    AnnualLeaveScheduling.prototype.parseDate = function (value) {
        if (value instanceof Date) {
            return value;
        }
        var parsedDate = new Date(value);
        return isNaN(parsedDate.getTime()) ? new Date() : parsedDate;
    };
    AnnualLeaveScheduling.prototype.getTotalLeaveDaysForEmployee = function (employeeName) {
        return this.leaveData
            .filter(function (record) { return record.EmployeeName === employeeName; })
            .reduce(function (total, record) { return total + (record.LeaveDaysCount || 0); }, 0);
    };
    AnnualLeaveScheduling.prototype.refreshSchedule = function () {
        var _a;
        (_a = this.scheduleObj) === null || _a === void 0 ? void 0 : _a.refreshEvents();
    };
    AnnualLeaveScheduling.prototype.onEventRendered = function (args) {
        var _a, _b;
        var data = args.data;
        var meta = this.getStatusMeta(data.Status);
        (_a = args.element) === null || _a === void 0 ? void 0 : _a.classList.add('annual-leave-event');
        (_b = args.element) === null || _b === void 0 ? void 0 : _b.classList.add(meta.eventClass);
    };
    AnnualLeaveScheduling.prototype.updateLeaveStatus = function (record, status) {
        var target = this.leaveData.find(function (e) { return e.Id === record.Id; });
        if (!target) {
            return;
        }
        target.Status = status;
        this.normalizeLeaveRecord(target);
        this.scheduleObj.eventSettings.dataSource = __spreadArray([], this.leaveData, true);
        this.refreshSchedule();
    };
    AnnualLeaveScheduling.prototype.deleteLeaveRecord = function (record) {
        this.leaveData = this.leaveData.filter(function (e) { return e.Id !== record.Id; });
        this.scheduleObj.eventSettings.dataSource = this.leaveData;
        this.refreshSchedule();
    };
    AnnualLeaveScheduling.prototype.componentDidMount = function () {
        var _a, _b;
        this.contentWrap = (_a = this.scheduleObj) === null || _a === void 0 ? void 0 : _a.element.querySelector('.e-content-wrap');
        (_b = this.contentWrap) === null || _b === void 0 ? void 0 : _b.addEventListener('scroll', this.handleScheduleScroll);
    };
    AnnualLeaveScheduling.prototype.componentWillUnmount = function () {
        var _a;
        (_a = this.contentWrap) === null || _a === void 0 ? void 0 : _a.removeEventListener('scroll', this.handleScheduleScroll);
    };
    AnnualLeaveScheduling.prototype.onContextMenuBeforeOpen = function (args) {
        var _a, _b, _c;
        if (!this.openedFromButton) {
            args.cancel = true;
            return;
        }
        this.openedFromButton = false;
        if (!this.selectedLeaveRecord) {
            args.cancel = true;
            return;
        }
        var status = (_a = this.selectedLeaveRecord.Status) === null || _a === void 0 ? void 0 : _a.toLowerCase();
        if (status === 'pending') {
            (_b = this.contextMenuObj) === null || _b === void 0 ? void 0 : _b.showItems(['ApproveLeave'], true);
        }
        else {
            (_c = this.contextMenuObj) === null || _c === void 0 ? void 0 : _c.hideItems(['ApproveLeave'], true);
        }
    };
    AnnualLeaveScheduling.prototype.onContextMenuSelect = function (args) {
        var _a;
        if (!this.selectedLeaveRecord) {
            return;
        }
        var id = args.item.id;
        switch (id) {
            case 'ApproveLeave':
                this.updateLeaveStatus(this.selectedLeaveRecord, 'approved');
                break;
            case 'DeleteLeave':
                this.deleteLeaveRecord(this.selectedLeaveRecord);
                break;
        }
        this.selectedLeaveRecord = null;
        this.openedFromButton = false;
        (_a = this.contextMenuObj) === null || _a === void 0 ? void 0 : _a.close();
    };
    AnnualLeaveScheduling.prototype.render = function () {
        var _this = this;
        return (React.createElement("div", { className: 'schedule-control-section' },
            React.createElement("div", { className: 'col-lg-12 control-section' },
                React.createElement("div", { className: 'control-wrapper' },
                    React.createElement(ej2_react_schedule_1.ScheduleComponent, { ref: function (s) { return (_this.scheduleObj = s); }, width: "100%", height: "650px", cssClass: 'annual-leave-scheduler', selectedDate: new Date(new Date().getFullYear(), new Date().getMonth(), 8), currentView: "TimelineMonth", timeScale: { enable: false }, readonly: true, popupOpen: this.onPopupOpen, allowDragAndDrop: false, allowResizing: false, headerIndentTemplate: this.headerIndentTemplate, resourceHeaderTemplate: this.resourceHeaderTemplate, eventRendered: this.onEventRendered.bind(this), group: { resources: ['Employees'] }, eventSettings: {
                            dataSource: this.leaveData,
                            fields: {
                                subject: {
                                    name: 'Subject'
                                },
                                startTime: {
                                    name: 'StartTime'
                                },
                                endTime: {
                                    name: 'EndTime'
                                },
                                isAllDay: {
                                    name: 'IsAllDay'
                                },
                            }
                        } },
                        React.createElement(ej2_react_schedule_1.ResourcesDirective, null,
                            React.createElement(ej2_react_schedule_1.ResourceDirective, { field: "EmployeeName", name: "Employees", dataSource: this.employeeResources, textField: "EmployeeName", idField: "Id", allowMultiple: false })),
                        React.createElement(ej2_react_schedule_1.ViewsDirective, null,
                            React.createElement(ej2_react_schedule_1.ViewDirective, { option: "TimelineMonth", eventTemplate: this.eventTemplate })),
                        React.createElement(ej2_react_schedule_1.Inject, { services: [ej2_react_schedule_1.TimelineMonth] })),
                    React.createElement(ej2_react_navigations_1.ContextMenuComponent, { ref: function (menu) { return (_this.contextMenuObj = menu); }, target: "body", cssClass: "annual-leave-context-menu", beforeOpen: this.onContextMenuBeforeOpen.bind(this), select: this.onContextMenuSelect.bind(this), items: [
                            {
                                text: 'Approve Leave',
                                id: 'ApproveLeave',
                                iconCss: 'e-icons e-check'
                            },
                            {
                                text: 'Delete Leave',
                                id: 'DeleteLeave',
                                iconCss: 'e-icons e-trash'
                            }
                        ] }))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This demo showcases an Annual Leave Scheduling in the React Scheduler component with visual leave status tracking, employee leave summaries, timeline-based planning, and interactive leave management. Review employee availability and manage leave requests directly from the Scheduler.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "The Annual Leave Scheduling displays employee leave requests in a timeline month view with a refined visual design. Each leave event shows the leave status and duration, while color-coded indicators help quickly distinguish between pending and approved leave requests."),
                React.createElement("p", null,
                    React.createElement("b", null, "Leave Status Tracking")),
                React.createElement("p", null, "Leave requests are displayed with visual status indicators. Pending leave requests are shown in orange, while approved leave requests are displayed in green, enabling quick identification of approval status across the organization."),
                React.createElement("p", null,
                    React.createElement("b", null, "Employee Leave Summary")),
                React.createElement("p", null, "Employees are organized as resources with their total leave days displayed alongside their names. This summary provides quick visibility into leave utilization and helps managers plan team availability more effectively."),
                React.createElement("p", null,
                    React.createElement("b", null, "Timeline Planning View")),
                React.createElement("p", null, "The Scheduler presents leave requests in a month-long timeline view, making it easy to identify overlapping absences, review employee availability, and plan workforce coverage across teams."),
                React.createElement("p", null,
                    React.createElement("b", null, "Interactive Leave Management")),
                React.createElement("p", null,
                    "Manage leave requests directly from the Scheduler using the context menu. Pending requests can be approved through the ",
                    React.createElement("b", null, "Approve Leave"),
                    " action, while existing leave requests can be removed using the ",
                    React.createElement("b", null, "Delete Leave"),
                    " option."),
                React.createElement("p", null,
                    React.createElement("b", null, "Leave Duration Display")),
                React.createElement("p", null, "Each leave event displays the total duration in days, providing immediate visibility into the length of employee absences without requiring additional calculations."),
                React.createElement("p", null,
                    "Looking for the full React Scheduler component overview, features, pricing, and documentation? Visit our",
                    React.createElement("a", { href: "https://www.syncfusion.com/scheduler-sdk/react-scheduler", target: "_blank" }, "React Scheduler"),
                    " page."))));
    };
    return AnnualLeaveScheduling;
}(sample_base_1.SampleBase));
exports.AnnualLeaveScheduling = AnnualLeaveScheduling;

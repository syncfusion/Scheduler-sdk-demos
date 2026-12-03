"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
Object.defineProperty(exports, "__esModule", { value: true });
var React = require("react");
var react_1 = require("react");
var ej2_react_schedule_1 = require("@syncfusion/ej2-react-schedule");
var ej2_react_navigations_1 = require("@syncfusion/ej2-react-navigations");
var sample_base_1 = require("../common/sample-base");
require("./annual-leave-scheduling.css");
var AnnualLeaveScheduling = function () {
    (0, react_1.useEffect)(function () {
        (0, sample_base_1.updateSampleSection)();
    }, []);
    var scheduleObj = (0, react_1.useRef)(null);
    var contextMenuObj = (0, react_1.useRef)(null);
    var openedFromButton = (0, react_1.useRef)(false);
    var allEmployees = ['Ava Johnson', 'Daniel Martin', 'Sofia Patel', 'Sophia Williams', 'Sarah Anderson', 'Lisa Thompson'];
    var selectedLeaveRecord = (0, react_1.useRef)(null);
    var statusMetaMap = {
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
    var getStatusMeta = function (status) {
        return statusMetaMap[(status || 'pending').toLowerCase()];
    };
    var parseDate = function (value) {
        if (value instanceof Date) {
            return value;
        }
        var parsedDate = new Date(value);
        return isNaN(parsedDate.getTime())
            ? new Date()
            : parsedDate;
    };
    (0, react_1.useEffect)(function () {
        var _a;
        var contentWrap = (_a = scheduleObj.current) === null || _a === void 0 ? void 0 : _a.element.querySelector('.e-content-wrap');
        var handleScroll = function () {
            var _a;
            (_a = contextMenuObj.current) === null || _a === void 0 ? void 0 : _a.close();
        };
        contentWrap === null || contentWrap === void 0 ? void 0 : contentWrap.addEventListener('scroll', handleScroll);
        return function () {
            contentWrap === null || contentWrap === void 0 ? void 0 : contentWrap.removeEventListener('scroll', handleScroll);
        };
    }, []);
    var onPopupOpen = function (args) {
        if (args.type === 'QuickInfo' ||
            args.type === 'ViewEventInfo' ||
            args.type === 'Editor' ||
            args.type === 'EditEventInfo') {
            args.cancel = true;
        }
    };
    var getLeaveDayCount = function (start, end) {
        var diff = Math.round((new Date(end.getFullYear(), end.getMonth(), end.getDate()).getTime()
            -
                new Date(start.getFullYear(), start.getMonth(), start.getDate()).getTime()) / 86400000);
        return diff + 1;
    };
    var getDateRangeText = function (start, end) {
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
    var normalizeLeaveRecord = function (record) {
        var meta = getStatusMeta(record.Status);
        record.StatusLabel = meta.label;
        record.StatusBadgeClass = meta.badgeClass;
        record.StartTime = parseDate(record.StartTime);
        record.EndTime = parseDate(record.EndTime);
        record.LeaveDaysCount = getLeaveDayCount(record.StartTime, record.EndTime);
        record.LeaveDaysText =
            "".concat(record.LeaveDaysCount, " day").concat(record.LeaveDaysCount > 1 ? 's' : '');
        record.DateRangeText = getDateRangeText(record.StartTime, record.EndTime);
        return record;
    };
    var currentYear = new Date().getFullYear();
    var currentMonth = new Date().getMonth();
    var _a = (0, react_1.useState)(function () { return [
        normalizeLeaveRecord({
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
        normalizeLeaveRecord({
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
        normalizeLeaveRecord({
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
        normalizeLeaveRecord({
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
        normalizeLeaveRecord({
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
        normalizeLeaveRecord({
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
        normalizeLeaveRecord({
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
        normalizeLeaveRecord({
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
        normalizeLeaveRecord({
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
        normalizeLeaveRecord({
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
        normalizeLeaveRecord({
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
        normalizeLeaveRecord({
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
        normalizeLeaveRecord({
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
        normalizeLeaveRecord({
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
        normalizeLeaveRecord({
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
        normalizeLeaveRecord({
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
    ]; }), leaveData = _a[0], setLeaveData = _a[1];
    var employeeResources = (0, react_1.useMemo)(function () {
        var totals = {};
        leaveData.forEach(function (e) {
            totals[e.EmployeeName] =
                (totals[e.EmployeeName] || 0)
                    + e.LeaveDaysCount;
        });
        return allEmployees.map(function (empName) { return ({
            Id: empName,
            EmployeeName: empName,
            LeaveTotalDisplay: totals[empName] || 0
        }); });
    }, [leaveData, allEmployees]);
    var getTotalLeaveDaysForEmployee = function (employeeName) {
        return leaveData
            .filter(function (x) {
            return x.EmployeeName === employeeName;
        })
            .reduce(function (total, item) {
            return total +
                (item.LeaveDaysCount || 0);
        }, 0);
    };
    var onEventRendered = function (args) {
        var _a, _b;
        var data = args.data;
        var meta = getStatusMeta(data.Status);
        (_a = args.element) === null || _a === void 0 ? void 0 : _a.classList.add('annual-leave-event');
        (_b = args.element) === null || _b === void 0 ? void 0 : _b.classList.add(meta.eventClass);
    };
    var updateLeaveStatus = function (record, status) {
        var updatedData = leaveData.map(function (item) {
            if (item.Id === record.Id) {
                return normalizeLeaveRecord(__assign(__assign({}, item), { Status: status }));
            }
            return item;
        });
        setLeaveData(updatedData);
    };
    var deleteLeaveRecord = function (record) {
        setLeaveData(function (prev) {
            return prev.filter(function (item) {
                return item.Id !== record.Id;
            });
        });
    };
    var onContextMenuBeforeOpen = function (args) {
        var _a, _b, _c;
        if (!openedFromButton.current) {
            args.cancel = true;
            return;
        }
        openedFromButton.current = false;
        if (!selectedLeaveRecord.current) {
            args.cancel = true;
            return;
        }
        var status = (_a = selectedLeaveRecord.current.Status) === null || _a === void 0 ? void 0 : _a.toLowerCase();
        if (status === 'pending') {
            (_b = contextMenuObj.current) === null || _b === void 0 ? void 0 : _b.showItems(['ApproveLeave'], true);
        }
        else {
            (_c = contextMenuObj.current) === null || _c === void 0 ? void 0 : _c.hideItems(['ApproveLeave'], true);
        }
    };
    var onContextMenuSelect = function (args) {
        var _a;
        if (!selectedLeaveRecord.current) {
            return;
        }
        var menuId = args.item.id;
        switch (menuId) {
            case 'ApproveLeave':
                updateLeaveStatus(selectedLeaveRecord.current, 'approved');
                break;
            case 'DeleteLeave':
                deleteLeaveRecord(selectedLeaveRecord.current);
                break;
        }
        selectedLeaveRecord.current = null;
        openedFromButton.current = false;
        (_a = contextMenuObj.current) === null || _a === void 0 ? void 0 : _a.close();
    };
    var eventTemplate = function (props) {
        var isSingleDay = props.LeaveDaysCount === 1;
        return (React.createElement("div", { className: "annual-leave-card" },
            React.createElement("button", { type: "button", className: "leave-menu-btn", onClick: function (e) {
                    var _a;
                    e.preventDefault();
                    e.stopPropagation();
                    selectedLeaveRecord.current = props;
                    openedFromButton.current = true;
                    (_a = contextMenuObj.current) === null || _a === void 0 ? void 0 : _a.open(e.pageY, e.pageX);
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
    var resourceHeaderTemplate = function (props) {
        var totalLeaveDays = getTotalLeaveDaysForEmployee(props.resourceData.EmployeeName);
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
    var headerIndentTemplate = function () {
        var isMobile = window.innerWidth <= 768;
        return (React.createElement("div", { className: "template-wrap header-indent" },
            React.createElement("div", null, "Employee"),
            !isMobile && React.createElement("div", null, "Total Leave")));
    };
    return (React.createElement("div", { className: 'schedule-control-section' },
        React.createElement("div", { className: 'col-lg-12 control-section' },
            React.createElement("div", { className: 'control-wrapper' },
                React.createElement(ej2_react_schedule_1.ScheduleComponent, { ref: scheduleObj, width: "100%", height: "650px", currentView: "TimelineMonth", cssClass: 'annual-leave-scheduler', popupOpen: onPopupOpen, selectedDate: new Date(currentYear, currentMonth, 8), timeScale: { enable: false }, readonly: true, allowDragAndDrop: false, allowResizing: false, eventRendered: onEventRendered, headerIndentTemplate: headerIndentTemplate, resourceHeaderTemplate: resourceHeaderTemplate, group: {
                        resources: ['Employees']
                    }, eventSettings: {
                        dataSource: leaveData,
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
                            resourceFields: 'EmployeeName'
                        }
                    } },
                    React.createElement(ej2_react_schedule_1.ResourcesDirective, null,
                        React.createElement(ej2_react_schedule_1.ResourceDirective, { field: "EmployeeName", name: "Employees", dataSource: employeeResources, textField: "EmployeeName", idField: "Id", allowMultiple: false })),
                    React.createElement(ej2_react_schedule_1.ViewsDirective, null,
                        React.createElement(ej2_react_schedule_1.ViewDirective, { option: "TimelineMonth", eventTemplate: eventTemplate })),
                    React.createElement(ej2_react_schedule_1.Inject, { services: [
                            ej2_react_schedule_1.TimelineMonth
                        ] })),
                React.createElement(ej2_react_navigations_1.ContextMenuComponent, { ref: contextMenuObj, target: "body", cssClass: "annual-leave-context-menu", beforeOpen: onContextMenuBeforeOpen, select: onContextMenuSelect, items: [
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
exports.default = AnnualLeaveScheduling;

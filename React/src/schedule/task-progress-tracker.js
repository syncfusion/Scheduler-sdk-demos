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
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaskProgressTracker = void 0;
var React = require("react");
var ej2_react_schedule_1 = require("@syncfusion/ej2-react-schedule");
require("./task-progress-tracker.css");
var ej2_base_1 = require("@syncfusion/ej2-base");
var ej2_dropdowns_1 = require("@syncfusion/ej2-dropdowns");
var sample_base_1 = require("../common/sample-base");
var dataSource = require("./datasource.json");
var TaskProgressTracker = /** @class */ (function (_super) {
    __extends(TaskProgressTracker, _super);
    function TaskProgressTracker() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.employeeData = [
            { Text: 'Sarah', Id: 1, Color: '#EF4444' },
            { Text: 'John', Id: 2, Color: '#10B981' },
            { Text: 'Emma', Id: 3, Color: '#3B82F6' },
            { Text: 'Michael', Id: 4, Color: '#F59E0B' },
            { Text: 'Lisa', Id: 5, Color: '#8B5CF6' },
            { Text: 'David', Id: 6, Color: '#EC4899' }
        ];
        _this.eventData = (0, ej2_base_1.extend)([], dataSource.taskData, null, true);
        _this.STATUS_MAP = {
            'pending': { icon: 'e-clock', color: '#DC2626' },
            'in-progress': { icon: 'e-play', color: '#3B82F6' },
            'review': { icon: 'e-eye', color: '#F59E0B' },
            'done': { icon: 'e-check', color: '#10B981' }
        };
        _this.eventTemplate = function (props) {
            var config = _this.STATUS_MAP[props.Status] || _this.STATUS_MAP['pending'];
            var progressText = (props.Progress || 0) + '%';
            var statusLabel = props.Status || 'pending';
            return (React.createElement("div", { className: "custom-event", style: { '--status-color': config.color }, title: props.Subject || 'Task' },
                React.createElement("div", { className: "event-header" },
                    React.createElement("div", { className: "event-subject" }, props.Subject || 'Task'),
                    React.createElement("div", { className: "event-progress-percent" }, progressText)),
                React.createElement("div", { className: "event-footer" },
                    React.createElement("div", { className: "label-wrapper" },
                        React.createElement("span", { className: "e-icons ".concat(config.icon, " status-icon") }),
                        React.createElement("span", { className: "status-label" }, statusLabel)))));
        };
        _this.onPopupOpen = function (args) {
            if (args.type !== 'Editor')
                return;
            var dialog = args.element.closest('.e-dialog');
            if (dialog) {
                dialog.querySelectorAll('.e-repeat-parent-row, .e-recurrenceeditor').forEach(function (el) {
                    el.style.display = 'none';
                });
            }
            var form = args.element.querySelector('.e-schedule-form');
            if (!form)
                return;
            var existingCustomFields = form.querySelector('.custom-fields');
            if (existingCustomFields) {
                existingCustomFields.remove();
            }
            var container = (0, ej2_base_1.createElement)('div', { className: 'custom-fields' });
            var fullEventData = args.data;
            if (args.data.Id) {
                var foundEvent = _this.eventData.find(function (e) { return e.Id === args.data.Id; });
                if (foundEvent) {
                    fullEventData = foundEvent;
                }
            }
            var progressValue = fullEventData.Progress !== undefined && fullEventData.Progress !== null ? fullEventData.Progress : '0';
            var statusValue = fullEventData.Status || 'pending';
            container.innerHTML = [
                '<div class="e-field-group e-custom-row">',
                '  <input id="statusDropdown" name="Status" type="text" class="e-field" value="' + statusValue + '" />',
                '</div>',
                '<div class="e-field-group e-custom-row">',
                '  <div class="e-float-input e-control-wrapper e-input-group">',
                '    <input id="progressInput"',
                '      name="Progress"',
                '      type="number"',
                '      class="e-field e-input"',
                '      min="0"',
                '      max="100"',
                '      value="' + progressValue + '" />',
                '    <span class="e-float-line"></span>',
                '    <label class="e-float-text e-label-top">Progress (%)</label>',
                '  </div>',
                '</div>'
            ].join('');
            form.appendChild(container);
            var progressEl = container.querySelector('[name="Progress"]');
            var statusDropdown = new ej2_dropdowns_1.DropDownList({
                dataSource: [
                    { text: 'Pending', value: 'pending' },
                    { text: 'In-Progress', value: 'in-progress' },
                    { text: 'Review', value: 'review' },
                    { text: 'Done', value: 'done' }
                ],
                fields: { text: 'text', value: 'value' },
                value: statusValue,
                created: function () {
                    _this.applyStatusRules(statusValue, progressEl);
                },
                change: function (e) {
                    _this.applyStatusRules(e.value, progressEl);
                },
                placeholder: 'Status',
                floatLabelType: 'Auto'
            });
            statusDropdown.appendTo('#statusDropdown');
            progressEl.addEventListener('input', function (e) {
                var target = e.target;
                var value = Number(target.value) || 0;
                var currentStatus = String(statusDropdown.value || 'pending');
                if (currentStatus === 'in-progress') {
                    if (value >= 99)
                        value = 98;
                    if (value < 0)
                        value = 0;
                }
                else if (currentStatus === 'pending') {
                    value = 0;
                }
                else if (currentStatus === 'review') {
                    value = 99;
                }
                else if (currentStatus === 'done') {
                    value = 100;
                }
                target.value = value.toString();
            });
        };
        _this.applyStatusRules = function (status, progressEl) {
            var statusStr = String(status);
            if (statusStr === 'done') {
                progressEl.value = '100';
                progressEl.disabled = true;
            }
            else if (statusStr === 'review') {
                progressEl.value = '99';
                progressEl.disabled = true;
            }
            else if (statusStr === 'pending') {
                progressEl.value = '0';
                progressEl.disabled = true;
            }
            else if (statusStr === 'in-progress') {
                var currentValue = Number(progressEl.value) || 0;
                if (currentValue >= 99) {
                    progressEl.value = '98';
                }
                progressEl.disabled = false;
            }
            else {
                progressEl.disabled = false;
            }
        };
        return _this;
    }
    TaskProgressTracker.prototype.render = function () {
        var _this = this;
        return (React.createElement("div", { className: 'schedule-control-section' },
            React.createElement("div", { className: 'col-lg-12 control-section' },
                React.createElement("div", { className: 'control-wrapper' },
                    React.createElement(ej2_react_schedule_1.ScheduleComponent, { cssClass: 'event-customization-schedule', width: '100%', height: '550px', selectedDate: new Date(2026, 3, 24), currentView: 'TimelineWeek', popupOpen: this.onPopupOpen, startHour: '09:00', endHour: '18:00', showWeekend: false, allowOverlap: false, group: { resources: ['Employees'] }, ref: function (schedule) { return (_this.scheduleObj = schedule); }, eventSettings: {
                            dataSource: this.eventData,
                            fields: {
                                id: 'Id',
                                subject: { name: 'Subject' },
                                startTime: { name: 'StartTime' },
                                endTime: { name: 'EndTime' },
                                description: { name: 'Description' },
                                status: { name: 'Status' },
                                progress: { name: 'Progress' }
                            },
                            template: this.eventTemplate
                        } },
                        React.createElement(ej2_react_schedule_1.ViewsDirective, null,
                            React.createElement(ej2_react_schedule_1.ViewDirective, { option: 'TimelineWeek' })),
                        React.createElement(ej2_react_schedule_1.ResourcesDirective, null,
                            React.createElement(ej2_react_schedule_1.ResourceDirective, { field: 'EmployeeId', title: 'Employees', name: 'Employees', dataSource: this.employeeData, textField: 'Text', idField: 'Id', colorField: 'Color' })),
                        React.createElement(ej2_react_schedule_1.Inject, { services: [ej2_react_schedule_1.TimelineViews, ej2_react_schedule_1.Resize, ej2_react_schedule_1.DragAndDrop] })))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "This demo showcases an advanced task progress tracker in the Scheduler with elegant event customization, vibrant status indicators, real-time progress visualization, and interactive editing. Track and manage team task assignments with visual status icons and completion percentage indicators.")),
            React.createElement("div", { id: "description" },
                React.createElement("p", null, "The Task Progress Tracker displays team tasks with a refined visual design. Each event shows the task subject on the left and completion percentage on the right, while the status indicator icon is positioned at the bottom left with a colored background matching the task status."),
                React.createElement("p", null,
                    React.createElement("b", null, "Status Tracking")),
                React.createElement("p", null, "Tasks are displayed with visual status indicators: clock icon for pending tasks, play icon for in-progress work, eye icon for tasks under review, and checkmark icon for completed tasks. Each status has a distinct color for quick visual identification."),
                React.createElement("p", null,
                    React.createElement("b", null, "Progress Visualization")),
                React.createElement("p", null, "Each event displays the completion percentage in real-time. The progress indicator updates dynamically as tasks advance through different status states."),
                React.createElement("p", null,
                    React.createElement("b", null, "Interactive Editing")),
                React.createElement("p", null, "Edit task details directly from the Scheduler using the editor. Customize task status and progress percentage with automatic validation rules ensuring data consistency based on the selected status."),
                React.createElement("p", null,
                    "Looking for the full React Scheduler component overview, features, pricing, and documentation? Visit our ",
                    React.createElement("a", { href: "https://www.syncfusion.com/scheduler-sdk/react-scheduler", target: "_blank" }, "React Scheduler"),
                    " page."))));
    };
    return TaskProgressTracker;
}(sample_base_1.SampleBase));
exports.TaskProgressTracker = TaskProgressTracker;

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
exports.Presets = void 0;
var React = require("react");
var ej2_react_calendars_1 = require("@syncfusion/ej2-react-calendars");
var sample_base_1 = require("../common/sample-base");
require("./preset-style.css");
var Presets = /** @class */ (function (_super) {
    __extends(Presets, _super);
    function Presets(props) {
        var _this = _super.call(this, props) || this;
        _this.today = new Date();
        _this.weekStart = new Date(_this.today);
        _this.weekEnd = new Date(_this.today);
        _this.monthStart = new Date(_this.today.getFullYear(), _this.today.getMonth(), 1);
        _this.monthEnd = new Date(_this.today.getFullYear(), _this.today.getMonth() + 1, 0);
        _this.lastStart = new Date(_this.today.getFullYear(), _this.today.getMonth() - 1, 1);
        _this.lastEnd = new Date(_this.today.getFullYear(), _this.today.getMonth(), 0);
        _this.yearStart = new Date(_this.today.getFullYear() - 1, 0, 1);
        _this.yearEnd = new Date(_this.today.getFullYear() - 1, 11, 31);
        _this.weekStart.setDate(_this.today.getDate() - ((_this.today.getDay() + 7) % 7));
        _this.weekEnd = new Date(_this.weekStart);
        _this.weekEnd.setDate(_this.weekStart.getDate() + 6);
        return _this;
    }
    Presets.prototype.render = function () {
        return (React.createElement("div", { className: 'control-pane' },
            React.createElement("div", { className: 'control-section' },
                React.createElement("div", { className: 'datepicker-control-section' },
                    React.createElement(ej2_react_calendars_1.DateRangePickerComponent, { placeholder: 'Select a range' },
                        React.createElement(ej2_react_calendars_1.PresetsDirective, null,
                            React.createElement(ej2_react_calendars_1.PresetDirective, { label: "This Week", start: this.weekStart, end: this.weekEnd }),
                            React.createElement(ej2_react_calendars_1.PresetDirective, { label: "This Month", start: this.monthStart, end: this.monthEnd }),
                            React.createElement(ej2_react_calendars_1.PresetDirective, { label: "Last Month", start: this.lastStart, end: this.lastEnd }),
                            React.createElement(ej2_react_calendars_1.PresetDirective, { label: "Last Year", start: this.yearStart, end: this.yearEnd }))))),
            React.createElement("div", { id: "action-description" },
                React.createElement("p", null, "Click/Touch the DateRangePicker popup icon to view and select the list of custom preset ranges. Select the custom range option which is provided at the end of this list to open date range picker popup calendar for selecting custom ranges.")),
            React.createElement("div", { id: 'description' },
                React.createElement("p", null,
                    "The ",
                    React.createElement("code", null, "DateRangePicker"),
                    " component has presets support to display the collection of required ranges in the popup element. User can select a required range from the list and the selected range value will be updated in the component."),
                React.createElement("p", null,
                    "More information on the DateRangePicker presets support can be found in the",
                    React.createElement("a", { href: "https://ej2.syncfusion.com/react/documentation/daterangepicker/customization/#preset-ranges", target: "_blank" }, "documentation section"),
                    "."))));
    };
    return Presets;
}(sample_base_1.SampleBase));
exports.Presets = Presets;

define(["require", "exports", "../common/culture-loader", "@syncfusion/ej2-schedule", "@syncfusion/ej2-charts", "@syncfusion/ej2-dropdowns", "./datasource.json", "@syncfusion/ej2-base", "./theme-color"], function (require, exports, culture_loader_1, ej2_schedule_1, ej2_charts_1, ej2_dropdowns_1, dataSource, ej2_base_1, theme_color_1) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    ej2_charts_1.Chart.Inject(ej2_charts_1.ColumnSeries, ej2_charts_1.Category, ej2_charts_1.Legend, ej2_charts_1.Tooltip, ej2_charts_1.Highlight);
    ej2_schedule_1.Schedule.Inject(ej2_schedule_1.TimelineMonth, ej2_schedule_1.Resize, ej2_schedule_1.DragAndDrop);
    window.default = function () {
        (0, culture_loader_1.loadCultureFiles)();
        var currentWeekTruckData = (0, ej2_base_1.extend)([], dataSource.truckData, null, true);
        var driversMaster = [
            { driver: 'Ben Smith', id: 1, color: '#ea7a57', truck: 'Volvo FH16', capacity: '325 t' },
            { driver: 'Sarah Johnson', id: 2, color: '#7fa900', truck: 'Scania R730', capacity: '310 t' },
            { driver: 'Mike Chen', id: 3, color: '#5978ee', truck: 'Mercedes Actros', capacity: '290 t' },
            { driver: 'Emma Davis', id: 4, color: '#fec200', truck: 'MAN TGX', capacity: '280 t' },
            { driver: 'Carlos Rodriguez', id: 5, color: '#df5286', truck: 'DAF XF', capacity: '300 t' },
            { driver: 'Olivia Wilson', id: 6, color: '#00bdae', truck: 'Kenworth T680', capacity: '315 t' },
            { driver: 'James Taylor', id: 7, color: '#865fcf', truck: 'Peterbilt 579', capacity: '305 t' },
            { driver: 'Sophia Martinez', id: 8, color: '#1aaa55', truck: 'Freightliner Cascadia', capacity: '295 t' },
            { driver: 'Daniel Lee', id: 9, color: '#df5286', truck: 'Mack Anthem', capacity: '285 t' },
            { driver: 'Ava Thompson', id: 10, color: '#710193', truck: 'International LT', capacity: '275 t' }
        ];
        var driversById = new Map(driversMaster.map(function (d) { return [d.id, d.driver]; }));
        function generateChartData(mode) {
            if (mode === 'capacity') {
                return driversMaster.map(function (d) { return ({
                    Truck: d.truck,
                    Driver: d.driver,
                    Value: parseFloat(d.capacity.replace(' t', '')),
                }); });
            }
            else if (mode === 'tripcount') {
                var countMap_1 = {};
                for (var i = 0; i < currentWeekTruckData.length; i++) {
                    var driver = currentWeekTruckData[i].Driver || driversById.get(currentWeekTruckData[i].DriverID);
                    if (driver) {
                        countMap_1[driver] = (countMap_1[driver] || 0) + 1;
                    }
                }
                return driversMaster.map(function (d) { return ({ Driver: d.driver, Value: countMap_1[d.driver] || 0 }); });
            }
            else if (mode === 'longest') {
                var maxMap_1 = {};
                for (var i = 0; i < currentWeekTruckData.length; i++) {
                    var driver = currentWeekTruckData[i].Driver || driversById.get(currentWeekTruckData[i].DriverID);
                    if (driver && currentWeekTruckData[i].StartTime && currentWeekTruckData[i].EndTime) {
                        var duration = (new Date(currentWeekTruckData[i].EndTime).getTime() - new Date(currentWeekTruckData[i].StartTime).getTime()) / (1000 * 3600);
                        maxMap_1[driver] = Math.max(maxMap_1[driver] || 0, duration);
                    }
                }
                return driversMaster.map(function (d) { return ({ Driver: d.driver, Value: maxMap_1[d.driver] || 0 }); }).filter(function (d) { return d.Value > 0; });
            }
            return [];
        }
        var currentMode = 'tripcount';
        var chartData = generateChartData(currentMode);
        var scheduleObj = new ej2_schedule_1.Schedule({
            width: 'calc(100% - 360px)',
            height: '650px',
            selectedDate: new Date(2026, 0, 12),
            allowOverlap: false,
            resourceHeaderTemplate: '#resourceTemplate',
            headerIndentTemplate: '#headerIndentTemplate',
            views: ['TimelineMonth'],
            group: {
                resources: ['TruckDetails'],
                headerTooltipTemplate: '#tooltipTemplate'
            },
            resources: [
                {
                    field: 'DriverID',
                    title: 'Driver',
                    name: 'TruckDetails',
                    allowMultiple: false,
                    dataSource: driversMaster,
                    textField: 'driver',
                    idField: 'id',
                    colorField: 'color'
                }
            ],
            eventSettings: { dataSource: currentWeekTruckData },
            actionComplete: function (args) { return onScheduleActionComplete(args); }
        });
        scheduleObj.appendTo('#scheduler');
        var chart = new ej2_charts_1.Chart({
            primaryXAxis: {
                valueType: 'Category',
                interval: 1,
                labelIntersectAction: ej2_base_1.Browser.isDevice ? 'None' : 'Trim',
                labelRotation: ej2_base_1.Browser.isDevice ? -45 : 315,
                majorTickLines: { width: 0 },
                labelStyle: {
                    size: '12px',
                    fontWeight: '500',
                }
            },
            chartArea: { border: { width: 0 }, margin: { bottom: 20, top: 30, left: 50, right: 30 } },
            primaryYAxis: {
                interval: 2,
                majorTickLines: { width: 0 },
                lineStyle: { width: 0 },
                title: 'Count',
                labelStyle: {
                    size: '11px',
                }
            },
            series: [
                {
                    type: 'Column',
                    xName: 'Driver',
                    yName: 'Value',
                    columnSpacing: 0.2,
                    columnWidth: 0.85,
                    legendShape: 'Rectangle',
                    dataSource: chartData,
                    cornerRadius: { topLeft: 8, topRight: 8 },
                    name: 'Value',
                    marker: {
                        visible: false
                    },
                    border: {
                        width: 1,
                        color: 'rgba(255, 255, 255, 0.3)'
                    }
                }
            ],
            width: '100%',
            height: '550px',
            title: 'Trip Count',
            tooltip: {
                enable: true,
                header: '<b>${point.x}</b>',
                format: 'Value: <b>${point.y}</b>',
                enableHighlight: true
            },
            legendSettings: {
                visible: false
            },
            load: function (args) {
                (0, theme_color_1.loadChartTheme)(args);
            },
            axisLabelRender: function (args) {
                var numeric = Number(String(args.text).replace(/,/g, ''));
                if (!isNaN(numeric) && numeric >= 1000) {
                    args.text = (numeric / 1000).toFixed(1) + 'K';
                }
            },
            tooltipRender: function (args) {
                if (args.text) {
                    var unit = '';
                    if (currentMode === 'capacity')
                        unit = ' t';
                    else if (currentMode === 'longest')
                        unit = ' hours';
                }
            },
            pointRender: function (args) {
                if (!args.point)
                    return;
                var resource;
                if (currentMode === 'capacity') {
                    var truckName_1 = args.point.x;
                    resource = driversMaster.find(function (d) { return d.truck === truckName_1; });
                }
                else {
                    var driverName_1 = args.point.x;
                    resource = driversMaster.find(function (d) { return d.driver === driverName_1; });
                }
                if (resource === null || resource === void 0 ? void 0 : resource.color) {
                    args.fill = resource.color;
                    args.border = {
                        color: 'rgba(255, 255, 255, 0.4)',
                        width: 1.5
                    };
                }
            }
        });
        chart.appendTo('#chart');
        var ddlData = [
            { text: 'Trip Count', value: 'tripcount' },
            { text: 'Truck Capacity', value: 'capacity' },
            { text: 'Longest Trips', value: 'longest' }
        ];
        var ddl = new ej2_dropdowns_1.DropDownList({
            dataSource: ddlData,
            fields: { text: 'text', value: 'value' },
            value: 'tripcount',
            width: '100%',
            change: function (args) {
                currentMode = args.value;
                updateChart();
            }
        });
        ddl.appendTo('#chart-ddl');
        function updateChart() {
            chartData = generateChartData(currentMode);
            chart.series[0].dataSource = chartData;
            chart.series[0].name = ddl.text || 'Value';
            chart.title = ddl.text || '';
            chart.primaryYAxis.title = currentMode === 'capacity' ? 'Capacity (t)' :
                currentMode === 'longest' ? 'Duration (hours)' : 'Count';
            if (currentMode === 'tripcount') {
                chart.primaryYAxis.interval = 2;
            }
            else {
                chart.primaryYAxis.interval = null;
            }
            chart.series[0].xName =
                currentMode === 'capacity' ? 'Truck' : 'Driver';
            chart.refresh();
        }
        function onScheduleActionComplete(args) {
            if (args.requestType === 'eventChanged' || args.requestType === 'eventCreated' || args.requestType === 'eventRemoved') {
                updateChart();
            }
        }
    };
});

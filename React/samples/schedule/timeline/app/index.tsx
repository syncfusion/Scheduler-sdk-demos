import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import {
    ScheduleComponent, ViewsDirective, ViewDirective, Agenda, TimelineViews, TimelineMonth, Inject, Resize, DragAndDrop
} from '@syncfusion/ej2-react-schedule';

import { extend } from '@syncfusion/ej2-base';
import { DatePickerComponent, ChangeEventArgs } from '@syncfusion/ej2-react-calendars';
import { SampleBase } from './sample-base';
import { PropertyPane } from './property-pane';
import * as dataSource from './datasource.json';

/**
 * Schedule timeline sample
 */

export class TimelineView extends SampleBase<{}, {}> {
    private scheduleObj: ScheduleComponent;
    private workDays: number[] = [0, 1, 2, 3, 4, 5];
    private data: Record<string, any>[] =
        extend([], (dataSource as Record<string, any>).scheduleData.concat((dataSource as Record<string, any>).timelineData), null, true) as Record<string, any>[];

    private change(args: ChangeEventArgs): void {
        this.scheduleObj.selectedDate = args.value;
        this.scheduleObj.dataBind();
    }

    render() {
        return (
            <div className='schedule-control-section'>
                <div className='col-lg-9 control-section'>
                    <div className='control-wrapper'>
                        <ScheduleComponent height='650px' ref={schedule => this.scheduleObj = schedule}
                            selectedDate={new Date(2021, 0, 10)} workDays={this.workDays} eventSettings={{ dataSource: this.data }}>
                            <ViewsDirective>
                                <ViewDirective option='TimelineDay' />
                                <ViewDirective option='TimelineWeek' />
                                <ViewDirective option='TimelineWorkWeek' />
                                <ViewDirective option='TimelineMonth' />
                                <ViewDirective option='Agenda' />
                            </ViewsDirective>
                            <Inject services={[TimelineViews, TimelineMonth, Agenda, Resize, DragAndDrop]} />
                        </ScheduleComponent>
                    </div>
                </div>
                <div className='col-lg-3 property-section'>
                    <PropertyPane title='Properties'>
                        <table id='property' title='Properties' className='property-panel-table' style={{ width: '100%' }}>
                            <tbody>
                                <tr style={{ height: '50px' }}>
                                    <td style={{ width: '100%' }}>
                                        <div className='datepicker-control-section'>
                                            <DatePickerComponent value={new Date(2021, 0, 10)} showClearButton={false}
                                                change={this.change.bind(this)} placeholder='Current Date' floatLabelType='Always'>
                                            </DatePickerComponent>
                                        </div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </PropertyPane>
                </div>
            </div>
        );
    }
}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<TimelineView />);
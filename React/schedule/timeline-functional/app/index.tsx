import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect, useRef, useState } from 'react';
import { ScheduleComponent, ViewsDirective, ViewDirective, Agenda, TimelineViews, TimelineMonth, Inject, Resize, DragAndDrop } from '@syncfusion/ej2-react-schedule';

import { extend } from '@syncfusion/ej2-base';
import { DatePickerComponent, ChangeEventArgs } from '@syncfusion/ej2-react-calendars';
import { updateSampleSection } from './sample-base';
import { PropertyPane } from './property-pane';
import * as dataSource from './datasource.json';

/**
 * Schedule timeline sample
 */

const TimelineView = () => {
    useEffect(() => {
        updateSampleSection();
    }, [])
    const scheduleObj = useRef<ScheduleComponent>(null);
    const workDays: number[] = [0, 1, 2, 3, 4, 5];
    const data: Record<string, any>[] = extend([], (dataSource as Record<string, any>).scheduleData.concat((dataSource as Record<string, any>).timelineData), null, true) as Record<string, any>[];
    const change = (args: ChangeEventArgs): void => {
        scheduleObj.current.selectedDate = args.value;
        scheduleObj.current.dataBind();
    }

    return (
        <div className='schedule-control-section'>
            <div className='col-lg-9 control-section'>
                <div className='control-wrapper'>
                    <ScheduleComponent height='650px' ref={scheduleObj} selectedDate={new Date(2021, 0, 10)} workDays={workDays} eventSettings={{ dataSource: data }}>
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
                                        <DatePickerComponent value={new Date(2021, 0, 10)} showClearButton={false} change={change} placeholder='Current Date' floatLabelType='Always' />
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
export default TimelineView;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<TimelineView />);
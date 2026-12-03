import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect, useRef } from 'react';
import { ScheduleComponent, ViewsDirective, ViewDirective, TimelineMonth, getWeekNumber, Inject, CellTemplateArgs, EventRenderedArgs, HeaderRowDirective, HeaderRowsDirective, Resize, DragAndDrop, getWeekLastDate } from '@syncfusion/ej2-react-schedule';

import { extend, Internationalization } from '@syncfusion/ej2-base';
import { updateSampleSection } from './sample-base';
import { applyCategoryColor } from '../helper';
import * as dataSource from './datasource.json';

/**
 * schedule header rows sample
 */

const HeaderRows = () => {
    useEffect(() => {
        updateSampleSection();
    }, [])
    const data: Record<string, any>[] = extend([], (dataSource as Record<string, any>).headerRowData, null, true) as Record<string, any>[];
    const scheduleObj = useRef<ScheduleComponent>(null);
    const instance: Internationalization = new Internationalization();

    const getMonthDetails = (value: CellTemplateArgs) => {
        return instance.formatDate((value as CellTemplateArgs).date, { skeleton: 'yMMMM' });
    }

    const getWeekDetails = (value: CellTemplateArgs) => {
        return 'Week ' + getWeekNumber(getWeekLastDate(value.date, 0));
    }

    const monthTemplate = (props) => {
        return (<span className="month">{getMonthDetails(props)}</span>);
    }

    const weekTemplate = (props) => {
        return (<span className="week">{getWeekDetails(props)}</span>);
    }

    const onEventRendered = (args: EventRenderedArgs): void => {
        applyCategoryColor(args, scheduleObj.current.currentView);
    }

    return (
        <div className='schedule-control-section'>
            <div className='col-lg-12 control-section'>
                <div className='control-wrapper'>
                    <ScheduleComponent ref={scheduleObj} width='100%' height='650px' selectedDate={new Date(2021, 0, 1)} eventSettings={{ dataSource: data }} eventRendered={onEventRendered}>
                        <HeaderRowsDirective>
                            <HeaderRowDirective option='Month' template={monthTemplate} />
                            <HeaderRowDirective option='Week' template={weekTemplate} />
                            <HeaderRowDirective option='Date' />
                        </HeaderRowsDirective>
                        < ViewsDirective >
                            <ViewDirective option='TimelineMonth' interval={12} />
                        </ViewsDirective>
                        <Inject services={[TimelineMonth, Resize, DragAndDrop]} />
                    </ScheduleComponent>
                </div>
            </div>
        </div>
    );
}
export default HeaderRows;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<HeaderRows />);
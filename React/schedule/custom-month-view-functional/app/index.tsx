import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect } from 'react';
import { ScheduleComponent, ViewsDirective, ViewDirective, Month, Inject, Resize, DragAndDrop } from '@syncfusion/ej2-react-schedule';
import { generateObject } from '../helper';
import { updateSampleSection } from './sample-base';

/**
 * Schedule custom month view sample
 */

const CustomMonthView = () => {
    useEffect(() => {
        updateSampleSection();
    }, [])
    return (
        <div className='schedule-control-section'>
            <div className='col-lg-12 control-section'>
                <div className='control-wrapper'>
                    <ScheduleComponent height='650px' eventSettings={{ dataSource: generateObject(new Date(2021, 11, 19).getTime(), new Date(2022, 2, 12).getTime(), true) }}>
                        <ViewsDirective>
                            <ViewDirective option='Month' displayDate={new Date(2022, 0, 16)} numberOfWeeks={4} maxEventsPerRow={3} />
                        </ViewsDirective>
                        <Inject services={[Month, Resize, DragAndDrop]} />
                    </ScheduleComponent>
                </div>
            </div>
        </div>
    );
}
export default CustomMonthView;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<CustomMonthView />);
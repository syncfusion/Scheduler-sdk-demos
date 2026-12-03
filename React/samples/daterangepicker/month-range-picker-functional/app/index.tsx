import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect } from 'react';
import { updateSampleSection } from './sample-base';
import { DateRangePickerComponent, CalendarView } from '@syncfusion/ej2-react-calendars';


const MonthRangePicker = () => {
    useEffect(() => {
        updateSampleSection();
    }, [])
    const start: CalendarView = 'Year';
    const depth: CalendarView = 'Year';

    return (
        <div className='control-pane'>
            <div className='control-section'>
                <div className='daterangepicker-control-section'>
                    <DateRangePickerComponent format='MMM/yyyy hh:mm a' start={start} depth={depth}></DateRangePickerComponent>
                </div>
            </div>
        </div>
    )
}
export default MonthRangePicker;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<MonthRangePicker />);
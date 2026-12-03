import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect } from 'react';
import { updateSampleSection } from './sample-base';
import { DatePickerComponent, CalendarView } from '@syncfusion/ej2-react-calendars';


const MonthPicker = () => {
    useEffect(() => {
        updateSampleSection();
    }, [])
    const start: CalendarView = 'Year';
    const depth: CalendarView = 'Year';
    const format: string = 'MMMM y';
    const dateValue: Date = new Date();

    return (
        <div className='control-pane'>
            <div className='control-section'>
                <div className='datepicker-control-section'>
                    <DatePickerComponent value={dateValue} start={start} depth={depth} format={format}></DatePickerComponent>
                </div>
            </div>
        </div>
    )
}
export default MonthPicker;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<MonthPicker />);
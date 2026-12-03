import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect } from 'react';
import { updateSampleSection } from './sample-base';
import { DateRangePickerComponent } from '@syncfusion/ej2-react-calendars';


const DateRange = () => {
    useEffect(() => {
        updateSampleSection();
    }, [])
    const minDate: Date = new Date('1/15/2017');
    const maxDate: Date = new Date('12/20/2017');
    return (
        <div className='control-pane'>
            <div className='control-section'>
                <div className='daterangepicker-control-section'>
                    <DateRangePickerComponent min={minDate} max={maxDate}></DateRangePickerComponent>
                </div>
            </div>
        </div>
    )
}
export default DateRange;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<DateRange />);
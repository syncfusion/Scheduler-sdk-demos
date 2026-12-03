import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect } from 'react';
import { updateSampleSection } from './sample-base';
import { DateTimePickerComponent } from '@syncfusion/ej2-react-calendars';


const Range = () => {
    useEffect(() => {
        updateSampleSection();
    }, [])
    const minDate: Date = new Date(new Date().getFullYear(), new Date().getMonth(), 7, 10);
    const maxDate: Date = new Date(new Date().getFullYear(), new Date().getMonth(), 27, 22, 30);
    const minTime: Date = new Date(new Date().getFullYear(), new Date().getMonth(), 7, 10);
    const maxTime: Date = new Date(new Date().getFullYear(), new Date().getMonth(), 27, 20, 30);
    const dateValue: Date = new Date(new Date().getFullYear(), new Date().getMonth(), 14, 10, 30);
    return (
        <div className='control-pane'>
            <div className='control-section'>
                <div className='col-lg-6'>
                    <div className='datetimepicker-control-section' id="datetime-restriction">
                        <label className="h4">DateTime Restriction</label>
                        <DateTimePickerComponent id="calendar1" min={minDate} max={maxDate} value={dateValue} ></DateTimePickerComponent>
                    </div>
                </div>
                <div className='col-lg-6'>
                    <div className='datetimepicker-control-section' id="time-restriction">
                        <label className="h4">Time Restriction</label>
                        <DateTimePickerComponent id="calendar2" minTime={minTime} maxTime={maxTime} value={dateValue} ></DateTimePickerComponent>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Range;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<Range />);
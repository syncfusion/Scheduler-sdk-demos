import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect } from 'react';
import { updateSampleSection } from './sample-base';
import { DateRangePickerComponent } from '@syncfusion/ej2-react-calendars';


const DaySpan = () => {
    useEffect(() => {
        updateSampleSection();
    }, [])
    const minDays: number = 5;
    const maxDays: number = 10;
    return (
        <div className='control-pane'>
            <div className='control-section'>
                <div className='daterangepicker-control-section'>
                    <DateRangePickerComponent minDays={minDays} maxDays={maxDays}></DateRangePickerComponent>
                </div>
            </div>
        </div>
    )
}
export default DaySpan;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<DaySpan />);
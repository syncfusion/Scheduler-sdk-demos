import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect } from 'react';
import { updateSampleSection } from './sample-base';
import { DatePickerComponent } from '@syncfusion/ej2-react-calendars';


const Default = () => {
    useEffect(() => {
        updateSampleSection();
    }, [])
    const dateValue: Date = new Date();
    return (
        <div className='control-pane'>
            <div className='control-section'>
                <div className='datepicker-control-section'>
                    <DatePickerComponent value={dateValue}></DatePickerComponent>
                </div>
            </div>
        </div>
    )
}
export default Default;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<Default />);
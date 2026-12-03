import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect } from 'react';
import { updateSampleSection } from './sample-base';
import { DateRangePickerComponent } from '@syncfusion/ej2-react-calendars';


const Default = () => {
    useEffect(() => {
        updateSampleSection();
    }, [])

    return (
        <div className='control-pane'>
            <div className='control-section'>
                <div className='daterangepicker-control-section'>
                    <DateRangePickerComponent></DateRangePickerComponent>
                </div>
            </div>
        </div>
    )
}
export default Default;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<Default />);
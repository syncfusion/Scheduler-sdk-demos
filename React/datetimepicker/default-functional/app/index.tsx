import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect } from 'react';
import { updateSampleSection } from './sample-base';
import { DateTimePickerComponent } from '@syncfusion/ej2-react-calendars';


const Default = () => {
    useEffect(() => {
        updateSampleSection();
    }, [])
    return (
        <div className='control-pane'>
            <div className='control-section'>
                <div className='datetimepicker-control-section'>
                    <DateTimePickerComponent></DateTimePickerComponent>
                </div>
            </div>
        </div>
    )
}
export default Default;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<Default />);
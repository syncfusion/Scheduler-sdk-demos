import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { updateSampleSection } from './sample-base';
import { TimePickerComponent } from '@syncfusion/ej2-react-calendars';


function Format() {
    React.useEffect(() => {
        updateSampleSection();
    }, [])
    const value: Date = new Date();
    const interval: number = 60;
    const customFormat: string = 'HH:mm';
    return (
        <div className='control-pane format'>
            <div className='control-section'>
                <div className='timepicker-control-section'>
                    <TimePickerComponent value={value} step={interval} format={customFormat}></TimePickerComponent>
                </div>
            </div>
        </div>
    )
}
export default Format;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<Format />);
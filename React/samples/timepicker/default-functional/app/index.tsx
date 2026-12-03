import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { updateSampleSection } from './sample-base';
import { TimePickerComponent } from '@syncfusion/ej2-react-calendars';


function Default() {
    React.useEffect(() => {
        updateSampleSection();
    }, [])
    return (
        <div className='control-pane default'>
            <div className='control-section'>
                <div className='timepicker-control-section'>
                    <TimePickerComponent ></TimePickerComponent>
                </div>
            </div>
        </div>
    )
}
export default Default;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<Default />);
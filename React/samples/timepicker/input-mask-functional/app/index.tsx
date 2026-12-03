import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { updateSampleSection } from './sample-base';
import { TimePickerComponent, Inject, MaskedDateTime } from '@syncfusion/ej2-react-calendars';


function MaskSupport() {
    React.useEffect(() => {
        updateSampleSection();
    }, [])
    return (
        <div className='control-pane default'>
            <div className='control-section'>
                <div className='timepicker-control-section'>
                    <TimePickerComponent format='h:mm a' enableMask={true}>
                <Inject services={[MaskedDateTime]} /></TimePickerComponent>
                </div>
            </div>
        </div>
    )
}
export default MaskSupport;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<MaskSupport />);
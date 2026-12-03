import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect } from 'react';
import { updateSampleSection } from './sample-base';
import { DateTimePickerComponent, Inject, MaskedDateTime } from '@syncfusion/ej2-react-calendars';


const MaskSupport = () => {
    useEffect(() => {
        updateSampleSection();
    }, [])
    return (
        <div className='control-pane'>
            <div className='control-section'>
                <div className='datetimepicker-control-section'>
                    <DateTimePickerComponent format='M/d/yyyy hh:mm a' enableMask={true}>
                        <Inject services={[MaskedDateTime]} /></DateTimePickerComponent>
                </div>
            </div>
        </div>
    )
}
export default MaskSupport;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<MaskSupport />);
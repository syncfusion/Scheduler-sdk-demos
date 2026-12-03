import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect } from 'react';
import { updateSampleSection } from './sample-base';
import { DatePickerComponent, Inject, MaskedDateTime } from '@syncfusion/ej2-react-calendars';


const MaskSupport = () => {
    useEffect(() => {
        updateSampleSection();
    }, [])

    return (
        <div className='control-pane'>
            <div className='control-section'>
                <div className='datepicker-control-section'>
                    <DatePickerComponent format='M/d/yyyy' enableMask={true}>
                        <Inject services={[MaskedDateTime]} />
                    </DatePickerComponent>
                </div>
            </div>
        </div>
    )
}
export default MaskSupport;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<MaskSupport />);
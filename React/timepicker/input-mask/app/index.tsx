import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { TimePickerComponent, Inject, MaskedDateTime } from '@syncfusion/ej2-react-calendars';
import { SampleBase } from './sample-base';


export class MaskSupport extends SampleBase<{}, {}> {

    render() {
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
}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<MaskSupport />);
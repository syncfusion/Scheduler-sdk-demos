import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { DatePickerComponent, Inject, MaskedDateTime } from '@syncfusion/ej2-react-calendars';
import { SampleBase } from './sample-base';


export class MaskSupport extends SampleBase<{}, {}> {
    private dateValue: Date = new Date();
    render() {
        return (
            <div className='control-pane'>
                <div className='control-section'>
                    <div className='datepicker-control-section'>
                        <DatePickerComponent format='M/d/yyyy' enableMask={true}>
                    <Inject services={[MaskedDateTime]} /></DatePickerComponent>
                    </div>
                </div>
            </div>
        )
    }
}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<MaskSupport />);
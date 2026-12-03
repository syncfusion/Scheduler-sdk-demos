import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect } from 'react';
import { updateSampleSection } from './sample-base';
import { DateTimePickerComponent, RenderDayCellEventArgs } from '@syncfusion/ej2-react-calendars';


const Disabled = () => {
    useEffect(() => {
        updateSampleSection();
    }, [])
    const disabledDate = (args: RenderDayCellEventArgs): void => {
        if (args.date.getDay() === 0 || args.date.getDay() === 6) {
            /*set 'true' to disable the weekends*/
            args.isDisabled = true;
        }
    }
    return (
        <div className='control-pane'>
            <div className='control-section'>
                <div className='datetimepicker-control-section'>
                    <DateTimePickerComponent renderDayCell={disabledDate}></DateTimePickerComponent>
                </div>
            </div>
        </div>
    )
}
export default Disabled;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<Disabled />);
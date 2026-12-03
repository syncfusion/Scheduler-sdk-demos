import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect, useState } from 'react';
import { updateSampleSection } from './sample-base';
import { CalendarComponent, RenderDayCellEventArgs, ChangedEventArgs } from '@syncfusion/ej2-react-calendars';


const Disabled = () => {
    useEffect(() => {
        updateSampleSection();
    }, [])
    const [selectedValue, setSelectedValue] = useState<string>(null);
    const disabledDate = (args: RenderDayCellEventArgs): void => {
        if (args.date.getDay() === 0 || args.date.getDay() === 6) {
            /*set 'true' to disable the weekends*/
            args.isDisabled = true;
        }
    }
    const onchange = (args: ChangedEventArgs): void => {
        /*Displays selected date in the label*/
        setSelectedValue(args.value.toLocaleDateString());
    }
    return (
        <div className='control-pane'>
            <div className='control-section'>
                <div className='calendar-control-section' style={{ overflow: 'auto' }}>
                    <CalendarComponent renderDayCell={disabledDate} change={onchange} ></CalendarComponent>
                    <label id="date_label">Selected Value: {selectedValue}</label>
                </div>
            </div>
        </div>
    )
}
export default Disabled;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<Disabled />);
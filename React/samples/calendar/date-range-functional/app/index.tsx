import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect, useState } from 'react';
import { updateSampleSection } from './sample-base';
import { CalendarComponent, ChangedEventArgs } from '@syncfusion/ej2-react-calendars';


const Range = () => {
    useEffect(() => {
        updateSampleSection();
    }, [])
    const minDate: Date = new Date(new Date().getFullYear(), new Date().getMonth(), 7);
    const maxDate: Date = new Date(new Date().getFullYear(), new Date().getMonth(), 27);
    const [selectedValue, setSelectedValue] = useState<string>(null);
    const onchange = (args: ChangedEventArgs): void => {
        /*Displays selected date in the label*/
        setSelectedValue(args.value.toLocaleDateString())
    }

    return (
        <div className='control-pane'>
            <div className='control-section'>
                <div className='calendar-control-section' style={{ overflow: 'auto' }}>
                    <CalendarComponent id="calendar" min={minDate} max={maxDate} change={onchange}></CalendarComponent>
                    <label id='date_label'>Selected Value:{selectedValue}</label>
                </div>
            </div>
        </div>
    )
}
export default Range;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<Range />);
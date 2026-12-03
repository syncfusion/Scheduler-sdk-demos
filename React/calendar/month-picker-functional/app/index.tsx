import { createRoot } from 'react-dom/client';
import * as React from 'react';
import { useEffect, useState } from 'react';
import { updateSampleSection } from './sample-base';
import { CalendarComponent, ChangedEventArgs } from '@syncfusion/ej2-react-calendars';

const MonthPicker = () => {
    useEffect(() => {
        updateSampleSection();
    }, [])
    const start = 'Year';
    const depth = 'Year';
    const [selectedValue, setSelectedValue] = useState<string>(null);
    const onchange = (args: ChangedEventArgs) => {
        /*Displays selected date in the label*/
        let month = args.value.toLocaleDateString('default', { month: 'long' });
        let year = args.value.getFullYear();
        setSelectedValue(month + ' ' + year);
    }
    return (<div className='control-pane'>
        <div className='control-section'>
            <div className='calendar-control-section' style={{ overflow: 'auto' }}>
                <CalendarComponent change={onchange} start={start} depth={depth}></CalendarComponent>
                <label id="date_label">Selected Value: {selectedValue} </label>
            </div>
        </div>
    </div>
    );
}
export default MonthPicker;

const root = createRoot(document.getElementById('sample') as Element);
root.render(<MonthPicker />);
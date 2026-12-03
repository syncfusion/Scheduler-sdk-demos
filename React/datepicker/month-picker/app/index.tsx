import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { DatePickerComponent, CalendarView } from '@syncfusion/ej2-react-calendars';
import { SampleBase } from './sample-base';


export class MonthPicker extends SampleBase<{}, {}> {
    private start: CalendarView = 'Year';
    private depth: CalendarView = 'Year';
    private format: string = 'MMMM y';
    private dateValue: Date = new Date();
    render() {
        return (
            <div className='control-pane'>
                <div className='control-section'>
                    <div className='datepicker-control-section'>
                        <DatePickerComponent value={this.dateValue} start={this.start} depth={this.depth} format={this.format}></DatePickerComponent>
                    </div>
                </div>
            </div>
        )
    }
}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<MonthPicker />);
import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { DateRangePickerComponent ,CalendarView} from '@syncfusion/ej2-react-calendars';
import { SampleBase } from './sample-base';


export class MonthRangePicker extends SampleBase<{}, {}> {
    private start: CalendarView = 'Year';
    private depth: CalendarView = 'Year';
    render() {
        return (
            <div className='control-pane'>
                <div className='control-section'>
                    <div className='daterangepicker-control-section'>
                        <DateRangePickerComponent format='MMM/yyyy hh:mm a' start={this.start} depth={this.depth}></DateRangePickerComponent>
                    </div>
                </div>
            </div>
        )
    }
}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<MonthRangePicker />);
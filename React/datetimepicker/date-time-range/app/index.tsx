import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { DateTimePickerComponent } from '@syncfusion/ej2-react-calendars';
import { SampleBase } from './sample-base';


export class Range extends SampleBase<{}, {}> {

    private minDate: Date = new Date(new Date().getFullYear(), new Date().getMonth(), 7, 10);
    private maxDate: Date = new Date(new Date().getFullYear(), new Date().getMonth(), 27, 22, 30);
    private minTime: Date = new Date(new Date().getFullYear(), new Date().getMonth(), 7, 10);
    private maxTime: Date = new Date(new Date().getFullYear(), new Date().getMonth(), 27, 20, 30);
    private dateValue: Date = new Date(new Date().getFullYear(), new Date().getMonth(), 14, 10, 30);

    render() {
        return (
            <div className='control-pane'>
                <div className='control-section'>
                    <div className='col-lg-6'>
                        <div className='datetimepicker-control-section' id="datetime-restriction">
                        <h4>DateTime Restriction</h4>
                            <DateTimePickerComponent id="calendar1" min={this.minDate} max={this.maxDate} value={this.dateValue} ></DateTimePickerComponent>
                        </div>
                    </div>
                    <div className='col-lg-6'>
                        <div className='datetimepicker-control-section' id="time-restriction">
                        <h4>Time Restriction</h4>
                            <DateTimePickerComponent id="calendar2" minTime={this.minTime} maxTime={this.maxTime}  value={this.dateValue} ></DateTimePickerComponent>
                        </div>
                    </div>
                </div>
            </div>
        )
    }
}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<Range />);
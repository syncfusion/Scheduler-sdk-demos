import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { TimePickerComponent } from '@syncfusion/ej2-react-calendars';
import { SampleBase } from './sample-base';


export class Format extends SampleBase<{}, {}> {

    private value: Date = new Date();
    private interval: number = 60;
    private customFormat: string = 'HH:mm';

    render() {
        return (
            <div className='control-pane format'>
                <div className='control-section'>
                    <div className='timepicker-control-section'>
                        <TimePickerComponent value={this.value} step={this.interval} format={this.customFormat}></TimePickerComponent>
                    </div>
                </div>
            </div>
        )
    }
}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<Format />);
import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { CalendarComponent, ChangedEventArgs, CalendarView } from '@syncfusion/ej2-react-calendars';
import { SampleBase } from './sample-base';
import { Internationalization } from '@syncfusion/ej2-base';


export class MonthPicker extends SampleBase<{}, {}> {
    private start: CalendarView = 'Year';
    private depth: CalendarView = 'Year';
    public onchange(args: ChangedEventArgs): void {
        let intl: Internationalization = new Internationalization();
        let value = intl.formatDate(args.value, { type: 'dateTime', format: 'MMMM y' });
        /*Displays selected date in the label*/
        (document.getElementById('date_label') as HTMLElement).textContent = 'Selected Value: ' + value;
    }

    render() {
        return (
            <div className='control-pane'>
                <div className='control-section'>
                    <div className='calendar-control-section'>
                        <CalendarComponent change={this.onchange} start={this.start} depth={this.depth}></CalendarComponent>
                        <label id='date_label'>Selected Value:</label>
                    </div>
                </div>
            </div>
        )
    }
}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<MonthPicker />);
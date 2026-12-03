import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect } from 'react';
import { updateSampleSection } from './sample-base';
import { DateTimePickerComponent, RenderDayCellEventArgs } from '@syncfusion/ej2-react-calendars';
import { addClass } from '@syncfusion/ej2-base';


const Special = () => {
    useEffect(() => {
        updateSampleSection();
    }, [])
    const dateValue: Date = new Date('1/7/2017');

    const specialDate = (args, name) => {
        let span = document.createElement('span');
        span.setAttribute('class', 'e-icons highlight');
        args.element.firstElementChild.setAttribute('title', name + '!');
        addClass([args.element], ['e-day', 'special', name.toLowerCase()]);
        args.element.setAttribute('data-val', name + '!');
        args.element.setAttribute('title', name + '!');
        args.element.appendChild(span);
    }

    const customDates = (args: RenderDayCellEventArgs): void => {
        /*Date need to be customized*/
        if (args.date.getDate() === 10) {
            specialDate(args, "Birthday");
        }
        if (args.date.getDate() === 15) {
            specialDate(args, "Farewell");
        }
        if (args.date.getDate() === 20) {
            specialDate(args, "Vacation");
        }
    }
    return (
        <div className='control-pane'>
            <div className='control-section'>
                <div className='datetimepicker-control-section'>
                    <DateTimePickerComponent renderDayCell={customDates.bind(this)} value={dateValue} cssClass='e-customStyle'></DateTimePickerComponent>
                </div>
            </div>
        </div>
    )
}
export default Special;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<Special />);
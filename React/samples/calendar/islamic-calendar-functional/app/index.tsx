import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect, useState } from 'react';
import { updateSampleSection } from './sample-base';
import { CalendarComponent, RenderDayCellEventArgs, ChangedEventArgs, Islamic, Inject } from '@syncfusion/ej2-react-calendars';
import { addClass, Internationalization } from '@syncfusion/ej2-base';


const IslamicCalendar = () => {
    useEffect(() => {
        updateSampleSection();
    }, [])
    const globalize: Internationalization = new Internationalization('en');
    const calendarMode: any = 'Islamic';
    const [selectedValue, setSelectedValue] = useState<string>(null);
    const valueChange = (args: ChangedEventArgs) => {
        setSelectedValue(
            globalize.formatDate(args.value, {
                type: 'date', format: 'ddMMMyyyy', calendar: 'islamic',
            })
        );
    };
    const disableDate = (args: RenderDayCellEventArgs) => {
        /*Date need to be disabled*/
        if (args.date.getDate() === 2 || args.date.getDate() === 10 || args.date.getDate() === 28) {
            args.isDisabled = true;
        }
        if (args.date.getDate() === 13) {
            let span: HTMLElement;
            span = document.createElement('span');
            args.element.children[0].className += 'e-day sf-icon-cup highlight';
            addClass([args.element], ['special', 'e-day', 'dinner']);
            args.element.setAttribute('data-val', ' Dinner !');
            args.element.appendChild(span);
        }
        if (args.date.getDate() === 23) {
            args.element.children[0].className += 'e-day sf-icon-start highlight';
            let span: HTMLElement;
            span = document.createElement('span');
            span.setAttribute('class', 'sf-icons-star highlight');
            //use the imported method to add the multiple classes to the given element
            addClass([args.element], ['special', 'e-day', 'holiday']);
            args.element.setAttribute('data-val', ' Holiday !');
            args.element.appendChild(span);
        }
    }
    return (
        <div className='control-pane e-react-islamic-calendar'>
            <div className='control-section'>
                <div className='calendar-control-section' style={{ overflow: 'auto' }}>
                    <CalendarComponent calendarMode={calendarMode} renderDayCell={disableDate.bind(this)} change={valueChange}>
                        <Inject services={[Islamic]} />
                    </CalendarComponent>
                    <label id="date_label">Selected Value:{selectedValue}</label>
                </div>
            </div>
        </div>
    )
}
export default IslamicCalendar;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<IslamicCalendar />);
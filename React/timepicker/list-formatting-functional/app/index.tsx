import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { updateSampleSection } from './sample-base';
import { TimePickerComponent, ItemEventArgs } from '@syncfusion/ej2-react-calendars';


function Formatting() {
    React.useEffect(() => {
        updateSampleSection();
    }, [])
    //initial time variable declaration
    let startTime: Date;
    const value: Date = new Date();
    let timeObj: TimePickerComponent;
    // scrollTo value will be assigned only if the timepicker value is not null or undefined and is a valid value.
    function onOpen(args: any): void {
        if (timeObj.value && !isNaN(+timeObj.value))
            //assign the current value as the scrollTo value
            timeObj.scrollTo = timeObj.value;
    }
    //item render event handler
    function itemRenderHandler(args: ItemEventArgs): void {
        // inner element declaration for text
        let span: HTMLElement = document.createElement('span');
        if (args.value.getHours() === 0 && args.value.getMinutes() === 0 && args.value.getSeconds() === 0) {
            //assign the initial value to the variable
            startTime = args.value;
        }
        //get the minutes details
        let minutes: number = (+args.value - +startTime) / 60000;
        //get the hours details
        let hours: number = parseInt('' + (minutes / 60), 10);
        let mins: number = (minutes % 60) / 6;
        //displayed text formation for each LI element.
        let minText: string;
        if (minutes === 0 || minutes === 30) {
            minText = minutes + ' mins';
        } else {
            minText = (mins > 0) ? ('.' + mins) : '';
        }
        span.innerHTML = ' (' + ((hours > 0) ? (hours + minText + ' hrs') : ('' + ' mins')) + ')';

        //disable the specific time from the selection
        if ((minutes / 60) % 3 === 0) {
            //disable the time values by addeding the e-disabled class.
            args.element.classList.add('e-disabled');
        }

        //append the custom SPAN element into LI element
        args.element.appendChild(span);
    }

    return (
        <div className='control-pane default'>
            <div className='control-section'>
                <div className='timepicker-control-section'>
                    <TimePickerComponent cssClass='e-custom-style' value={value} ref={Timepicker => timeObj = Timepicker} open={onOpen.bind(this)} itemRender={itemRenderHandler.bind(this)}></TimePickerComponent>
                </div>
            </div>
        </div>
    )
}
export default Formatting;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<Formatting />);
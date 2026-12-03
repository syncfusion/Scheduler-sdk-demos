import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { updateSampleSection } from './sample-base';
import { TimePickerComponent } from '@syncfusion/ej2-react-calendars';
import { CheckBoxComponent } from '@syncfusion/ej2-react-buttons';


function Range() {
    React.useEffect(() => {
        updateSampleSection();
        rendereComplete();
    }, [])
    let endObject: TimePickerComponent;
    let startObject: TimePickerComponent;
    let checkObj: CheckBoxComponent;
    let isStartTimeChange: Boolean = true;
    let endTimeInput: HTMLInputElement;
    let value: Date;

    function rendereComplete(): void {
        endTimeInput = document.getElementById('maxtimepick') as HTMLInputElement;
    }

    function changeTime(): void {
        /*To determine whether we have selected business hours or not*/
        isStartTimeChange = false;
        if (checkObj.checked) {
            /*Business hours*/
            startObject.value = new Date('9/6/2017 9:00');
            endObject.enabled = true;
            endObject.value = new Date('9/6/2017 18:00');
            startObject.readonly = true;
            endObject.readonly = true;
        } else {
            endObject.value = null;
            startObject.value = null;
            endTimeInput.value = '';
            startObject.readonly = false;
            endObject.readonly = false;
            endObject.enabled = false;
        }
    }
    function onEnableEndTime(args: any): void {
        /*Enables end time if start time is selected*/
        if (isStartTimeChange) {
            endObject.enabled = true;
            endObject.value = null;
            endTimeInput.value = '';
            value = new Date(args.value);
            value.setMinutes(value.getMinutes() + endObject.step);
            endObject.min = value;
        } else {
            isStartTimeChange = true;
        }
    }
    return (
        <div className='control-pane range'>
            <div className='control-section'>
                <div className='timepicker-control-section range'>
                    <TimePickerComponent id="mintimepick"  ref={(mintimepick) => {startObject = mintimepick }} change={onEnableEndTime.bind(this)}></TimePickerComponent>
                </div>
                <div className='timepicker-control-section range'>
                    <TimePickerComponent id="maxtimepick" enabled={false}  ref={(maxtimepick) => {endObject = maxtimepick }} ></TimePickerComponent>
                </div>
                <div className='timepicker-control-section range'>
                    <CheckBoxComponent id="checkbox" ref={(checkbox) => {checkObj = checkbox }} label="Business Hours" change={changeTime.bind(this)}></CheckBoxComponent>
                </div>
            </div>
        </div>
    )
}
export default Range;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<Range />);
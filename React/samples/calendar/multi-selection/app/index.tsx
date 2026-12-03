import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { CalendarComponent, ChangedEventArgs } from '@syncfusion/ej2-react-calendars';
import { SampleBase } from './sample-base';


export class MultipleSelection extends SampleBase<{}, {}> {

    private calendarInstance: CalendarComponent;
    private selectedValues: Date[] = [new Date(new Date().getFullYear(), new Date().getMonth(), 10), new Date(new Date().getFullYear(), new Date().getMonth(), 15),
    new Date(new Date().getFullYear(), new Date().getMonth(), 25)];

    public onchange(): void {
        var element: Element = document.getElementById('multiselect');
        element.innerHTML = '';
        for (var index: number = 0; index < this.calendarInstance.values.length; index++) {
            element.insertBefore(document.createTextNode(this.calendarInstance.values[index].toString()), element.childNodes[0]);
            element.insertBefore(document.createElement('br'), element.childNodes[0]);
        }
    }

    render() {
        return (
            <div className="col-lg-12">
                <div className="col-lg-7 control-section">
                    <div id="control_wrapper" className="col-lg-6 col-sm-8 col-md-8 multiselectWrapper">
                        <div className='calendar-control-section'>
                            <CalendarComponent id="calendar" isMultiSelection={true} values={this.selectedValues}
                                ref={(scope) => { this.calendarInstance = scope; }} change={this.onchange.bind(this)} created={this.onchange.bind(this)}></CalendarComponent>
                        </div>
                    </div>
                </div>
                <div className="col-lg-5">
                    <label style={{paddingTop: "22px"}}>Selected values</label>
                    <div className="content-value">
                        <div id="multiselect"></div>
                    </div>
                </div>
            </div>);
    }
}


const root = createRoot(document.getElementById('sample') as Element);
root.render(<MultipleSelection />);
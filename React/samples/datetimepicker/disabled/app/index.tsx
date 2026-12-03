import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { DateTimePickerComponent, RenderDayCellEventArgs } from '@syncfusion/ej2-react-calendars';
import { SampleBase } from './sample-base';


export class Disabled extends SampleBase<{}, {}> {

  public disabledDate(args: RenderDayCellEventArgs): void {
    if (args.date.getDay() === 0 || args.date.getDay() === 6) {
      /*set 'true' to disable the weekends*/
      args.isDisabled = true;
    }
  }

  render() {
    return (
      <div className='control-pane'>
        <div className='control-section'>
          <div className='datetimepicker-control-section'>
            <DateTimePickerComponent renderDayCell={this.disabledDate}></DateTimePickerComponent>
          </div>
        </div>
      </div>
    )
  }
}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<Disabled />);
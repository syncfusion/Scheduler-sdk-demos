import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import {
  ScheduleComponent, ViewsDirective, ViewDirective, Day, Week, Month, TimelineViews,
  TimelineMonth, EventRenderedArgs, Inject, Resize, DragAndDrop
} from '@syncfusion/ej2-react-schedule';
import { applyCategoryColor } from '../helper';

import { extend } from '@syncfusion/ej2-base';
import { MultiSelectComponent, CheckBoxSelection, MultiSelectChangeEventArgs } from '@syncfusion/ej2-react-dropdowns';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { SampleBase } from './sample-base';
import { PropertyPane } from './property-pane';
import * as dataSource from './datasource.json';

/**
 *  Schedule hide non-working days sample
 */

MultiSelectComponent.Inject(CheckBoxSelection);

export class HideWeekend extends SampleBase<{}, {}> {
  private scheduleObj: ScheduleComponent;
  private btnObj: ButtonComponent;
  private data: Record<string, any>[] = extend([], (dataSource as any).employeeEventData, null, true) as Record<string, any>[];
  private weekDays: Record<string, any>[] = [
    { Name: 'Sunday', Value: '0' },
    { Name: 'Monday', Value: '1' },
    { Name: 'Tuesday', Value: '2' },
    { Name: 'Wednesday', Value: '3' },
    { Name: 'Thursday', Value: '4' },
    { Name: 'Friday', Value: '5' },
    { Name: 'Saturday', Value: '6' }
  ];
  private localFields: Record<string, any> = { text: 'Name', value: 'Value' };
  private value: string[] = ['1', '3', '4', '5'];

  private onChange(): void {
    if (this.btnObj.element.classList.contains('e-active')) {
      this.btnObj.content = 'Hide';
      this.scheduleObj.showWeekend = true;
    } else {
      this.btnObj.content = 'Show';
      this.scheduleObj.showWeekend = false;
    }
  }

  private onMultiSelectChange(args: MultiSelectChangeEventArgs): void {
    let value: number[] = (args.value as number[]).slice(0).map(Number).sort();
    this.scheduleObj.workDays = value.length === 0 ? [0] : value;
    this.scheduleObj.dataBind();
  }

  private OnEventRendered(args: EventRenderedArgs): void {
    applyCategoryColor(args, this.scheduleObj.currentView);
  }

  render() {
    return (
      <div className='schedule-control-section'>
        <div className='col-lg-9 control-section'>
          <div className='control-wrapper'>
            <ScheduleComponent width='100%' height='650px' ref={t => this.scheduleObj = t} workDays={[1, 3, 4, 5]}
              workHours={{ start: '08:00' }} selectedDate={new Date(2021, 1, 15)} eventSettings={{ dataSource: this.data }} showWeekend={false}
              eventRendered={this.OnEventRendered.bind(this)}>
              <ViewsDirective>
                <ViewDirective option='Day' />
                <ViewDirective option='Week' />
                <ViewDirective option='Month' />
                <ViewDirective option='TimelineWeek' />
                <ViewDirective option='TimelineMonth' />
              </ViewsDirective>
              <Inject services={[Day, Week, Month, TimelineViews, TimelineMonth, Resize, DragAndDrop]} />
            </ScheduleComponent>
          </div>
        </div>
        <div className='col-lg-3 property-section'>
          <PropertyPane title='Properties'>
            <table id='property' title='Properties' className='property-panel-table' style={{ width: '100%' }}>
              <tbody>
                <tr style={{ height: '50px' }}>
                  <td style={{ width: '100%' }}>
                    <div className='multi-prop'>
                      <div className='workdayscheckbox' style={{ paddingBottom: '10px' }}>
                        <MultiSelectComponent id='workdayscheckbox' dataSource={this.weekDays} fields={this.localFields} mode='CheckBox'
                          value={this.value} change={this.onMultiSelectChange.bind(this)} showDropDownIcon={true}
                          showClearButton={false} placeholder='Working days' floatLabelType='Always'>
                        </MultiSelectComponent>
                      </div>
                    </div>
                  </td>
                </tr>
                <tr style={{ height: '50px' }}>
                  <td style={{ width: '100%' }}>
                    <div style={{ fontWeight: 500 }}>Non-Working days</div>
                    <div className='evtbtn' style={{ paddingBottom: '10px' }}>
                      <ButtonComponent title='Show/hide weekend' ref={(scope) => { this.btnObj = scope; }} isToggle={true}
                        onClick={this.onChange.bind(this)}>Show</ButtonComponent>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </PropertyPane>
        </div>
      </div>
    );
  }
}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<HideWeekend />);
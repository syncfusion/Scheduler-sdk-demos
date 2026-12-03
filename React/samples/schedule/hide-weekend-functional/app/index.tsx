import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect, useRef, useState } from 'react';
import { ScheduleComponent, ViewsDirective, ViewDirective, Day, Week, Month, TimelineViews, TimelineMonth, EventRenderedArgs, Inject, Resize, DragAndDrop, View } from '@syncfusion/ej2-react-schedule';
import { applyCategoryColor } from '../helper';

import { extend } from '@syncfusion/ej2-base';
import { MultiSelectComponent, CheckBoxSelection, MultiSelectChangeEventArgs } from '@syncfusion/ej2-react-dropdowns';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { updateSampleSection } from './sample-base';
import { PropertyPane } from './property-pane';
import * as dataSource from './datasource.json';

/**
 *  Schedule hide non-working days sample
 */

MultiSelectComponent.Inject(CheckBoxSelection);

const HideWeekend = () => {
  useEffect(() => {
    updateSampleSection();
  }, [])
  const scheduleObj = useRef<ScheduleComponent>(null);
  const data: Record<string, any>[] = extend([], (dataSource as any).employeeEventData, null, true) as Record<string, any>[];
  const weekDays: Record<string, any>[] = [
    { Name: 'Sunday', Value: '0' },
    { Name: 'Monday', Value: '1' },
    { Name: 'Tuesday', Value: '2' },
    { Name: 'Wednesday', Value: '3' },
    { Name: 'Thursday', Value: '4' },
    { Name: 'Friday', Value: '5' },
    { Name: 'Saturday', Value: '6' }
  ];
  const localFields: Record<string, any> = { text: 'Name', value: 'Value' };
  const value: string[] = ['1', '3', '4', '5'];
  const [content, setContent] = useState<string>('Show');
  const [showWeekend, setShowWeekend] = useState<boolean>(false);
  const onChange = (args: any): void => {
    setContent(args.target.classList.contains('e-active') ? 'Hide' : 'Show');
    setShowWeekend(args.target.classList.contains('e-active') ? true : false);
  }

  const onMultiSelectChange = (args: MultiSelectChangeEventArgs): void => {
    if (scheduleObj.current) {
      const value: number[] = (args.value as number[]).slice(0).map(Number).sort();
      scheduleObj.current.workDays = (value.length === 0 ? [0] : value) as number[];
      scheduleObj.current.dataBind();
    }
  }

  const OnEventRendered = (args: EventRenderedArgs): void => {
    applyCategoryColor(args, scheduleObj.current?.currentView as View);
  }

  return (
    <div className='schedule-control-section'>
      <div className='col-lg-9 control-section'>
        <div className='control-wrapper'>
          <ScheduleComponent width='100%' height='650px' ref={scheduleObj} workDays={[1, 3, 4, 5]} workHours={{ start: '08:00' }} selectedDate={new Date(2021, 1, 15)} eventSettings={{ dataSource: data }} showWeekend={showWeekend} eventRendered={OnEventRendered}>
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
                      <MultiSelectComponent id='workdayscheckbox' dataSource={weekDays} fields={localFields} mode='CheckBox' value={value} change={onMultiSelectChange} showDropDownIcon={true} showClearButton={false} placeholder='Working days' floatLabelType='Always' />
                    </div>
                  </div>
                </td>
              </tr>
              <tr style={{ height: '50px' }}>
                <td style={{ width: '100%' }}>
                  <div style={{ fontWeight: 500 }}>Non-Working days</div>
                  <div className='evtbtn' style={{ paddingBottom: '10px' }}>
                    <ButtonComponent title='Show/hide weekend' isToggle={true} onClick={onChange}>{content}</ButtonComponent>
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
export default HideWeekend;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<HideWeekend />);
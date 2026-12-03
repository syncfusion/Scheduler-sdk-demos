import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect, useRef, useState } from 'react';
import { ScheduleComponent, Day, Week, WorkWeek, Month, Agenda, EventRenderedArgs, Inject, Resize, DragAndDrop, EventSettingsModel } from '@syncfusion/ej2-react-schedule';
import { applyCategoryColor } from '../helper';

import { extend } from '@syncfusion/ej2-base';
import { CheckBoxComponent } from '@syncfusion/ej2-react-buttons';
import { ChangeEventArgs } from '@syncfusion/ej2-buttons';
import { updateSampleSection } from './sample-base';
import { PropertyPane } from './property-pane';
import * as dataSource from './datasource.json';

/**
 *  Schedule event tooltip sample
 */

const Tooltip = () => {
  useEffect(() => {
    updateSampleSection();
  }, [])
  const scheduleObj = useRef<ScheduleComponent>(null);
  const data: Record<string, any>[] = extend([], (dataSource as Record<string, any>).eventsData, null, true) as Record<string, any>[];
  const template = (props) => {
    return (
      <div className="tooltip-wrap">
        <div className={"image " + props.EventType}></div>
        <div className="content-area"><div className="event-name">{props.Subject}</div>
          {(props.City !== null && props.City !== undefined) ? <div className="city">{props.City}</div> : ''}
          <div className="time">From&nbsp;:&nbsp;{props.StartTime.toLocaleString()}</div>
          <div className="time">To&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;:&nbsp;{props.EndTime.toLocaleString()}</div>
        </div>
      </div>
    );
  }
  
  const [eventSettings, setEventSettings] = useState<EventSettingsModel>({
    dataSource: data,
    enableTooltip: true,
    tooltipTemplate: template.bind(this)
  });

  const onToolTipChange = (args: ChangeEventArgs): void => {
    setEventSettings({ ...eventSettings, enableTooltip: args.checked });
    scheduleObj.current.dataBind();
  }

  const onToolTipTemplateChange = (args: ChangeEventArgs): void => {
    setEventSettings({ ...eventSettings, tooltipTemplate: (args.checked) ? template.bind(this) : null });
    scheduleObj.current.dataBind();
  }

  const onEventRendered = (args: EventRenderedArgs): void => {
    applyCategoryColor(args, scheduleObj.current.currentView);
  }

  return (
    <div className='schedule-control-section'>
      <div className='col-lg-9 control-section'>
        <div className='control-wrapper'>
          <ScheduleComponent width='100%' height='650px' ref={scheduleObj} selectedDate={new Date(2021, 1, 15)} eventSettings={eventSettings} eventRendered={onEventRendered}>
            <Inject services={[Day, Week, WorkWeek, Month, Agenda, Resize, DragAndDrop]} />
          </ScheduleComponent>
        </div>
      </div>
      <div className='col-lg-3 property-section'>
        <PropertyPane title='Properties'>
          <table id='property' title='Properties' className='property-panel-table' style={{ width: '100%' }}>
            <tbody>
              <tr style={{ height: '50px' }}>
                <td style={{ width: '90%' }}>
                  <div className='enableTooltip'>
                    <CheckBoxComponent checked={true} label='Enable Tooltip' change={onToolTipChange} />
                  </div>
                </td>
              </tr>
              <tr style={{ height: '50px' }}>
                <td style={{ width: '90%' }}>
                  <div className='enableTooltipTemplate'>
                    <CheckBoxComponent checked={true} label='Enable Tooltip Template' change={onToolTipTemplateChange} />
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
export default Tooltip;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<Tooltip />);
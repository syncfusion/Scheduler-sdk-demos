import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect } from 'react';
import { ScheduleComponent, ViewsDirective, ViewDirective, Day, Week, Month, Agenda, ResourcesDirective, ResourceDirective, Inject, Resize, DragAndDrop } from '@syncfusion/ej2-react-schedule';
import { applyCategoryColor } from '../helper';

import { Internationalization, extend } from '@syncfusion/ej2-base';
import { updateSampleSection } from './sample-base';
import * as dataSource from './datasource.json';

/**
 *  Schedule view based configuration sample
 */

const ViewConfigurations = () => {
  useEffect(() => {
    updateSampleSection();
  }, [])
  const data: Record<string, any>[] = extend([], (dataSource as Record<string, any>).fifaEventsData, null, true) as Record<string, any>[];
  const instance: Internationalization = new Internationalization();
  const resourceData: Record<string, any>[] = [
    { GroupText: 'Group A', GroupId: 1, GroupColor: '#1aaa55' },
    { GroupText: 'Group B', GroupId: 2, GroupColor: '#357cd2' }
  ];

  const getTimeString = (value: Date) => {
    return instance.formatDate(value, { skeleton: 'Hm' });
  }

  const agendaTemplate = (props) => {
    return (
      <div>
        <div className="subject ">{props.Subject}</div>
        {(props.Description !== null && props.Description !== undefined && props.Description !== "") ? <div className="group">{props.Description}</div> : ""}
        <div className="location">{getTimeString(props.StartTime)}{(props.City !== null && props.City !== undefined && props.City !== "") ? ", " + props.City : ""}</div>
      </div>
    );
  }

  const monthEventTemplate = (props) => {
    return (<div className="e-subject">{props.Subject}</div>);
  }

  return (
    <div className='schedule-control-section'>
      <div className='col-lg-12 control-section'>
        <div className='control-wrapper'>
          <ScheduleComponent cssClass='schedule-views-config' width='100%' height='650px' currentView='Month' selectedDate={new Date(2021, 5, 20)} eventSettings={{ dataSource: data, fields: { location: { name: 'City' } } }}>
            <ResourcesDirective>
              <ResourceDirective field='GroupId' title='Owner' name='Owners' dataSource={resourceData} textField='GroupText' idField='GroupId' colorField='GroupColor' />
            </ResourcesDirective>
            <ViewsDirective>
              <ViewDirective option='Day' startHour='07:00' endHour='18:00' />
              <ViewDirective option='Week' startHour='09:00' endHour='19:00' showWeekend={false} timeScale={{ interval: 60, slotCount: 4 }} />
              <ViewDirective option='Month' group={{ resources: ['Owners'] }} eventTemplate={monthEventTemplate} />
              <ViewDirective option='Agenda' eventTemplate={agendaTemplate} />
            </ViewsDirective>
            <Inject services={[Day, Week, Month, Agenda, Resize, DragAndDrop]} />
          </ScheduleComponent>
        </div>
      </div>
    </div>
  );
}
export default ViewConfigurations;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<ViewConfigurations />);
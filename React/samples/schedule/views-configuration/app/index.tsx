import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import {
  ScheduleComponent, ViewsDirective, ViewDirective, Day, Week, Month, Agenda, ResourcesDirective, ResourceDirective,
  Inject, Resize, DragAndDrop
} from '@syncfusion/ej2-react-schedule';
import { applyCategoryColor } from '../helper';

import { Internationalization, extend } from '@syncfusion/ej2-base';
import { SampleBase } from './sample-base';
import * as dataSource from './datasource.json';

/**
 *  Schedule view based configuration sample
 */

export class ViewConfigurations extends SampleBase<{}, {}> {
  private scheduleObj: ScheduleComponent;
  private data: Record<string, any>[] = extend([], (dataSource as Record<string, any>).fifaEventsData, null, true) as Record<string, any>[];
  private instance: Internationalization = new Internationalization();
  private resourceData: Record<string, any>[] = [
    { GroupText: 'Group A', GroupId: 1, GroupColor: '#1aaa55' },
    { GroupText: 'Group B', GroupId: 2, GroupColor: '#357cd2' }
  ];

  private getTimeString(value: Date) {
    return this.instance.formatDate(value, { skeleton: 'Hm' });
  }

  private agendaTemplate(props): JSX.Element {
    return (<div><div className="subject ">{props.Subject}</div>
      {(props.Description !== null && props.Description !== undefined && props.Description !== "") ?
        <div className="group">{props.Description}</div> : ""}
      <div className="location">{this.getTimeString(props.StartTime)}
        {(props.City !== null && props.City !== undefined && props.City !== "") ? ", " + props.City : ""}</div></div>);
  }

  private monthEventTemplate(props): JSX.Element {
    return (<div className="e-subject">{props.Subject}</div>);
  }

  render() {
    return (
      <div className='schedule-control-section'>
        <div className='col-lg-12 control-section'>
          <div className='control-wrapper'>
            <ScheduleComponent cssClass='schedule-views-config' width='100%' height='650px' ref={t => this.scheduleObj = t}
              currentView='Month' selectedDate={new Date(2021, 5, 20)}
              eventSettings={{ dataSource: this.data, fields: { location: { name: 'City' } } }}>
              <ResourcesDirective>
                <ResourceDirective field='GroupId' title='Owner' name='Owners'
                  dataSource={this.resourceData} textField='GroupText' idField='GroupId' colorField='GroupColor'>
                </ResourceDirective>
              </ResourcesDirective>
              <ViewsDirective>
                <ViewDirective option='Day' startHour='07:00' endHour='18:00' />
                <ViewDirective option='Week' startHour='09:00' endHour='19:00' showWeekend={false}
                  timeScale={{ interval: 60, slotCount: 4 }} />
                <ViewDirective option='Month' group={{ resources: ['Owners'] }} eventTemplate={this.monthEventTemplate.bind(this)} />
                <ViewDirective option='Agenda' eventTemplate={this.agendaTemplate.bind(this)} />
              </ViewsDirective>
              <Inject services={[Day, Week, Month, Agenda, Resize, DragAndDrop]} />
            </ScheduleComponent>
          </div>
        </div>
      </div>
    );
  }
}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<ViewConfigurations />);
import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import {
  Day, Week, WorkWeek, Month, Agenda, ScheduleComponent, ViewsDirective, ViewDirective,
  ResourcesDirective, ResourceDirective, Inject, Resize, DragAndDrop
} from '@syncfusion/ej2-react-schedule';
import { extend } from '@syncfusion/ej2-base';
import { SampleBase } from './sample-base';
import * as dataSource from './datasource.json';

/**
 * schedule resources group-bychild sample
 */

export class GroupByChild extends SampleBase<{}, {}> {
  private data: Record<string, any>[] = extend([], (dataSource as Record<string, any>).resourceTeamData, null, true) as Record<string, any>[];
  private projectData: Record<string, any>[] = [
    { text: 'PROJECT 1', id: 1, color: '#cb6bb2' },
    { text: 'PROJECT 2', id: 2, color: '#56ca85' }
  ];
  private categoryData: Record<string, any>[] = [
    { text: 'Development', id: 1, color: '#1aaa55' },
    { text: 'Testing', id: 2, color: '#7fa900' }
  ];

  render() {
    return (
      <div className='schedule-control-section'>
        <div className='col-lg-12 control-section'>
          <div className='control-wrapper'>
            <ScheduleComponent cssClass='group-bychild' width='100%' height='650px' selectedDate={new Date(2021, 5, 5)}
              currentView='WorkWeek' startHour='09:00' endHour='19:00' eventSettings={{
                dataSource: this.data, fields: {
                  subject: { title: 'Summary', name: 'Subject' },
                  description: { title: 'Comments', name: 'Description' }
                }
              }}
              group={{ byGroupID: false, resources: ['Projects', 'Categories'] }} >
              <ResourcesDirective>
                <ResourceDirective field='ProjectId' title='Choose Project' name='Projects' allowMultiple={false}
                  dataSource={this.projectData} textField='text' idField='id' colorField='color'>
                </ResourceDirective>
                <ResourceDirective field='CategoryId' title='Category' name='Categories' allowMultiple={true}
                  dataSource={this.categoryData} textField='text' idField='id' colorField='color'>
                </ResourceDirective>
              </ResourcesDirective>
              <ViewsDirective>
                <ViewDirective option='Day' />
                <ViewDirective option='Week' />
                <ViewDirective option='WorkWeek' />
                <ViewDirective option='Month' />
                <ViewDirective option='Agenda' />
              </ViewsDirective>
              <Inject services={[Day, Week, WorkWeek, Month, Agenda, Resize, DragAndDrop]} />
            </ScheduleComponent>
          </div>
        </div>
      </div>
    );
  }
}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<GroupByChild />);
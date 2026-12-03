import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import {
  Day, Week, Month, Agenda, ScheduleComponent, ViewsDirective,
  ViewDirective, ResourcesDirective, ResourceDirective, Inject, Resize, DragAndDrop
} from '@syncfusion/ej2-react-schedule';
import { extend } from '@syncfusion/ej2-base';
import { SampleBase } from './sample-base';
import * as dataSource from './datasource.json';
import { ChangeEventArgs, CheckBoxComponent } from '@syncfusion/ej2-react-buttons';

/**
 * schedule resources group-bydate sample
 */

export class GroupByDate extends SampleBase<{}, {}> {
  private data: Record<string, any>[] = extend([], (dataSource as Record<string, any>).resourceData, null, true) as Record<string, any>[];
  private scheduleObj: ScheduleComponent;
  private resourceData: Record<string, any>[] = [
    { text: 'Alice', id: 1, color: '#1aaa55', workDays: [1, 2, 3, 4] },
    { text: 'Smith', id: 2, color: '#7fa900', workDays: [2, 3, 5] }
  ];
  private onChange(args: ChangeEventArgs): void {
    if (args.checked) {
      this.scheduleObj.group.hideNonWorkingDays = true;
    }
    else {
      this.scheduleObj.group.hideNonWorkingDays = false;
    }
  }
  render() {
    return (
      <div className='schedule-control-section'>
        <div className='col-lg-12 control-section'>
          <div className='control-wrapper'>
            <CheckBoxComponent checked={true} label='Hide non working days' change={this.onChange.bind(this)}></CheckBoxComponent>
            <br></br>
            <ScheduleComponent ref={schedule => this.scheduleObj = schedule} width='100%' height='650px' selectedDate={new Date(2023, 0, 6)}
              eventSettings={{
                dataSource: this.data, fields: {
                  subject: { title: 'Task', name: 'Subject' },
                  location: { title: 'Project Name', name: 'Location' },
                  description: { title: 'Comments', name: 'Description' }
                }
              }}
              group={{ byDate: true, hideNonWorkingDays: true, resources: ['Owners'] }} >
              <ResourcesDirective>
                <ResourceDirective field='TaskId' title='Assignee' name='Owners' allowMultiple={true}
                  dataSource={this.resourceData} textField='text' idField='id' colorField='color' workDaysField='workDays'>
                </ResourceDirective>
              </ResourcesDirective>
              <ViewsDirective>
                <ViewDirective option='Day' />
                <ViewDirective option='Week' />
                <ViewDirective option='Month' />
                <ViewDirective option='Agenda' />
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
root.render(<GroupByDate />);
import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { ScheduleComponent, ViewsDirective, ViewDirective, MonthAgenda, Inject } from '@syncfusion/ej2-react-schedule';

import { extend } from '@syncfusion/ej2-base';
import { SampleBase } from './sample-base';
import * as dataSource from './datasource.json';

/**
 * Schedule month agenda sample
 */

export class MonthAgendaView extends SampleBase<{}, {}> {
  private data: Record<string, any>[] = extend([], (dataSource as Record<string, any>).fifaEventsData, null, true) as Record<string, any>[];

  render() {
    return (
      <div className='schedule-control-section'>
        <div className='col-lg-12 control-section'>
          <div className='control-wrapper schedule-wrapper'>
            <ScheduleComponent width='100%' height='510px' selectedDate={new Date(2021, 5, 20)} eventSettings={{ dataSource: this.data }}>
              <ViewsDirective>
                <ViewDirective option='MonthAgenda' />
              </ViewsDirective>
              <Inject services={[MonthAgenda]} />
            </ScheduleComponent>
          </div>
        </div>
      </div>
    );
  }
}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<MonthAgendaView />);
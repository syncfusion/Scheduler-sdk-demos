import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { ScheduleComponent, Day, Week, WorkWeek, Month, Agenda, Inject } from '@syncfusion/ej2-react-schedule';

import { SampleBase } from './sample-base';
import { DataManager, WebApiAdaptor } from '@syncfusion/ej2-data';

/**
 * Schedule remote data sample
 */

export class RemoteData extends SampleBase<{}, {}> {
  private dataManager: DataManager = new DataManager({
    url: 'https://services.syncfusion.com/react/production/api/schedule',
    adaptor: new WebApiAdaptor,
    crossDomain: true
  });

  render() {
    return (
      <div className='schedule-control-section'>
        <div className='control-section'>
          <div className='control-wrapper'>
            <ScheduleComponent width='100%' height='650px' currentView='Month'
              eventSettings={{ dataSource: this.dataManager }} readonly={true}>
              <Inject services={[Day, Week, WorkWeek, Month, Agenda]} />
            </ScheduleComponent>
          </div>
        </div>
      </div>
    );
  }
}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<RemoteData />);
import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect } from 'react';
import { ScheduleComponent, Day, Week, WorkWeek, Month, Agenda, Inject } from '@syncfusion/ej2-react-schedule';

import { updateSampleSection } from './sample-base';
import { DataManager, WebApiAdaptor } from '@syncfusion/ej2-data';

/**
 * Schedule remote data sample
 */

const RemoteData = () => {
  useEffect(() => {
    updateSampleSection();
  }, [])
  const dataManager: DataManager = new DataManager({
    url: 'https://services.syncfusion.com/react/production/api/schedule',
    adaptor: new WebApiAdaptor,
    crossDomain: true
  });
  return (
    <div className='schedule-control-section'>
      <div className='control-section'>
        <div className='control-wrapper'>
          <ScheduleComponent width='100%' height='650px' currentView='Month' eventSettings={{ dataSource: dataManager }} readonly={true}>
            <Inject services={[Day, Week, WorkWeek, Month, Agenda]} />
          </ScheduleComponent>
        </div>
      </div>
    </div>
  );
}
export default RemoteData;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<RemoteData />);
import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect } from 'react';
import { ScheduleComponent, ViewsDirective, ViewDirective, Day, Week, WorkWeek, Month, Inject, Resize, DragAndDrop, PopupOpenEventArgs, ActionEventArgs, DragEventArgs, ResizeEventArgs } from '@syncfusion/ej2-react-schedule';

import { updateSampleSection } from './sample-base';
import { getReadOnlyEventsData } from '../helper';

/**
 * Schedule readonly events sample
 */

const ReadonlyEvents = () => {
  useEffect(() => {
    updateSampleSection();
  }, [])
  const data: Record<string, any>[] = getReadOnlyEventsData();

  const onPopupOpen = (args: PopupOpenEventArgs): void => {
    if ((args.target && !args.target.classList.contains('e-appointment') && (args.type === 'QuickInfo')) || (args.type === 'Editor')) {
      args.cancel = onEventCheck(args);
    }
  }

  const onActionBegin = (args: ActionEventArgs): void => {
    if ((args.requestType === 'eventCreate') || args.requestType === 'eventChange') {
      args.cancel = onEventCheck(args);
    }
  }

  const onDragStop = (args: DragEventArgs): void => {
    args.cancel = onEventCheck(args);
  }

  const onResizeStop = (args: ResizeEventArgs): void => {
    args.cancel = onEventCheck(args);
  }

  const onEventCheck = (args: Record<string, any>): boolean => {
    let eventObj: Record<string, any> = args.data instanceof Array ? args.data[0] : args.data;
    return (eventObj.StartTime < new Date());
  }

  return (
    <div className='schedule-control-section'>
      <div className='col-lg-12 control-section'>
        <div className='control-wrapper'>
          <ScheduleComponent width='100%' height='650px' eventSettings={{ dataSource: data }} popupOpen={onPopupOpen} actionBegin={onActionBegin} dragStop={onDragStop} resizeStop={onResizeStop}>
            <ViewsDirective>
              <ViewDirective option='Day' />
              <ViewDirective option='Week' />
              <ViewDirective option='WorkWeek' />
              <ViewDirective option='Month' />
            </ViewsDirective>
            <Inject services={[Day, Week, WorkWeek, Month, Resize, DragAndDrop]} />
          </ScheduleComponent>
        </div>
      </div>
    </div>
  );
}
export default ReadonlyEvents;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<ReadonlyEvents />);
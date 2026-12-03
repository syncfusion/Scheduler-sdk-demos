import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect, useRef } from 'react';
import { ScheduleComponent, ViewsDirective, ViewDirective, Day, Week, WorkWeek, Month, TimelineMonth, RenderCellEventArgs, EventRenderedArgs, Inject, Resize, DragAndDrop } from '@syncfusion/ej2-react-schedule';
import { applyCategoryColor } from '../helper';

import { Internationalization, extend } from '@syncfusion/ej2-base';
import { updateSampleSection } from './sample-base';
import * as dataSource from './datasource.json';

/**
 * Schedule date header template sample
 */

const DateHeaderTemplate = () => {
  useEffect(() => {
    updateSampleSection();
  }, [])
  let scheduleObj = useRef<ScheduleComponent>(null);
  const data: Record<string, any>[] = extend([], (dataSource as Record<string, any>).scheduleData, null, true) as Record<string, any>[];
  let instance: Internationalization = new Internationalization();

  const getDateHeaderText = (value: Date): string => {
    return instance.formatDate(value, { skeleton: 'Ed' });
  }

  const getWeather = (value: Date) => {
    switch (value.getDay()) {
      case 0:
        return '<img class="weather-image"  src= "https://ej2.syncfusion.com/react/demos/src/schedule/images/weather-clear.svg" alt="Clear weather"/><div class="weather-text">25°C</div>';
      case 1:
        return '<img class="weather-image" src="https://ej2.syncfusion.com/react/demos/src/schedule/images/weather-clouds.svg" alt="Clouds weather"/><div class="weather-text">18°C</div>';
      case 2:
        return '<img class="weather-image" src="https://ej2.syncfusion.com/react/demos/src/schedule/images/weather-rain.svg" alt="Rain weather"/><div class="weather-text">10°C</div>';
      case 3:
        return '<img class="weather-image" src="https://ej2.syncfusion.com/react/demos/src/schedule/images/weather-clouds.svg" alt="Clouds weather"/><div class="weather-text">16°C</div>';
      case 4:
        return '<img class="weather-image" src="https://ej2.syncfusion.com/react/demos/src/schedule/images/weather-rain.svg" alt="Rain weather"/><div class="weather-text">8°C</div>';
      case 5:
        return '<img class="weather-image" src="https://ej2.syncfusion.com/react/demos/src/schedule/images/weather-clear.svg" alt="Clear weather"/><div class="weather-text">27°C</div>';
      case 6:
        return '<img class="weather-image" src="https://ej2.syncfusion.com/react/demos/src/schedule/images/weather-clouds.svg" alt="Clouds weather"/><div class="weather-text">17°C</div>';
      default:
        return null;
    }
  }

  const dateHeaderTemplate = (props) => {
    return (
      <div>
        <div>{getDateHeaderText(props.date)}</div>
          <div className="date-text" dangerouslySetInnerHTML={{ __html: getWeather(props.date) }}></div>
      </div>
    );
  }

  const onRenderCell = (args: RenderCellEventArgs): void => {
    if (args.elementType === 'monthCells' && scheduleObj.current.currentView === 'Month') {
      let ele: Element = document.createElement('div');
      ele.innerHTML = getWeather(args.date);
      (args.element).appendChild(ele.firstChild);
    }
  }

  const onEventRendered = (args: EventRenderedArgs): void => {
    applyCategoryColor(args, scheduleObj.current.currentView);
  }
  return (
    <div className='schedule-control-section'>
      <div className='control-section'>
        <div className='control-wrapper'>
          <ScheduleComponent width='100%' height='650px' cssClass='schedule-date-header-template' ref={scheduleObj} renderCell={onRenderCell} eventRendered={onEventRendered} selectedDate={new Date(2021, 0, 10)} eventSettings={{ dataSource: data }} dateHeaderTemplate={dateHeaderTemplate}>
            <ViewsDirective>
              <ViewDirective option='Day' />
              <ViewDirective option='Week' />
              <ViewDirective option='WorkWeek' />
              <ViewDirective option='Month' />
              <ViewDirective option='TimelineMonth' />
            </ViewsDirective>
            <Inject services={[Day, Week, WorkWeek, Month, TimelineMonth, Resize, DragAndDrop]} />
          </ScheduleComponent>
        </div>
      </div>
    </div>
  );
}
export default DateHeaderTemplate;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<DateHeaderTemplate />);
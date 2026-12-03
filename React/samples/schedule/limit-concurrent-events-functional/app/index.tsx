import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect, useRef, useState } from 'react';
import { ScheduleComponent, ViewsDirective, ViewDirective, Day, Week, WorkWeek, Inject, Resize, DragAndDrop } from '@syncfusion/ej2-react-schedule';
import { extend } from '@syncfusion/ej2-base';
import { RadioButtonComponent } from '@syncfusion/ej2-react-buttons';
import { NumericTextBoxComponent } from '@syncfusion/ej2-react-inputs';
import { updateSampleSection } from './sample-base';
import { PropertyPane } from './property-pane';
import * as dataSource from './datasource.json';


const LimitConcurrentEvents = () => {
  useEffect(() => {
    updateSampleSection();
  }, [])
  const scheduleObj = useRef(null);
  const data: Record<string, any>[] = extend([], (dataSource as Record<string, any>).overlappingData, null, true) as Record<string, any>[];
  const [displayMode, setDisplayMode] = useState<string>('limited');
  const [maxEventsLimit, setMaxEventsLimit] = useState<number>(1);

  const getMaxStack = (): number => {
    return displayMode === 'all' ? 0 : maxEventsLimit;
  }

  const getEventDataSource = (): Record<string, any>[] => {
    const scheduleData: Record<string, any>[] = scheduleObj.current?.getEvents() || [];
    return scheduleData.length > 0 ? scheduleData : data;
  }

  const onDisplayModeChange = (mode: string) => {
    setDisplayMode(mode);
    if (mode === 'all') {
      scheduleObj.current.activeViewOptions.maxEventStack = 0;
    }
    else {
      scheduleObj.current.activeViewOptions.maxEventStack = maxEventsLimit;
    }
    scheduleObj.current.refreshEvents();
  };

  const onLimitChange = (value: number) => {
    setMaxEventsLimit(value);
    scheduleObj.current.activeViewOptions.maxEventStack = value;
    scheduleObj.current.refreshEvents();
  };

  const applyMaxStackToAllViews = (value: number) => {
    if (!scheduleObj.current) return;
    const currentViews = scheduleObj.current.views as any[];
    const updatedViews = currentViews.map((view) => ({
      ...view,
      maxEventStack: value
    }));
    scheduleObj.current.setProperties(
      { views: updatedViews },
      true
    );
    scheduleObj.current.dataBind();
    scheduleObj.current.refreshEvents();
  };

  const onNavigating = (args: any) => {
    if (args.action == "view") {
      const value = displayMode === 'all' ? 0 : maxEventsLimit;
      applyMaxStackToAllViews(value);
    }
  };
  
  return (
    <div className='schedule-control-section'>
      <div className='col-lg-8 control-section'>
        <div className='control-wrapper'>
          <ScheduleComponent cssClass='schedule-limit-concurrent' ref={scheduleObj} width='100%' height='650px'
            currentView='Week' selectedDate={new Date(2026, 4, 29)} eventSettings={{ dataSource: getEventDataSource() }}
            navigating={onNavigating}>
            <ViewsDirective>
              <ViewDirective option='Day' maxEventStack={getMaxStack()} />
              <ViewDirective option='Week' maxEventStack={getMaxStack()} />
              <ViewDirective option='WorkWeek' maxEventStack={getMaxStack()} />
            </ViewsDirective>
            <Inject services={[Day, Week, WorkWeek, Resize, DragAndDrop]} />
          </ScheduleComponent>
        </div>
      </div>

      <div className='col-lg-4 property-section' style={{ padding: '15px' }}>
        <PropertyPane title='Properties'>
          <div style={{ display: 'flex', alignItems: 'center', height: '70px' }}>
            <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
              <RadioButtonComponent
                cssClass={"schedule-radio-button"}
                name="eventDisplay"
                value="all"
                checked={displayMode === 'all'}
                change={() => onDisplayModeChange('all')}
              />
              <span style={{ fontSize: '16px', marginLeft: '30px' }}>
                <b>Show all events</b>
              </span>
            </label>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', height: '70px' }}>
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <RadioButtonComponent
                cssClass={"schedule-radio-button"}
                name="eventDisplay"
                value="limited"
                checked={displayMode === 'limited'}
                change={() => onDisplayModeChange('limited')}
              />
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                fontSize: '16px',
                marginLeft: '30px',
                gap: '6px'
              }}
            >
              <b>Show up to</b>
              <NumericTextBoxComponent
                value={maxEventsLimit}
                min={1}
                width="110px"
                format="n0"
                enabled={displayMode === 'limited'}
                change={(e) => onLimitChange(e.value)}
              />
              <b>labels</b>
            </div>
          </div>
        </PropertyPane>
      </div>

    </div>
  );
}
export default LimitConcurrentEvents;

const root = createRoot(document.getElementById('sample') as Element);
root.render(<LimitConcurrentEvents />);
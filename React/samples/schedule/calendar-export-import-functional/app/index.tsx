import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect, useRef } from 'react';
import { ScheduleComponent, ViewsDirective, ViewDirective, Day, Week, WorkWeek, Month, Agenda, ICalendarExport, ICalendarImport, Inject, Resize, DragAndDrop } from '@syncfusion/ej2-react-schedule';

import { extend } from '@syncfusion/ej2-base';
import { UploaderComponent } from '@syncfusion/ej2-react-inputs';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { updateSampleSection } from './sample-base';
import { PropertyPane } from './property-pane';
import * as dataSource from './datasource.json';

/**
 * Schedule ICS Export and Import sample
 */

const CalendarImportExport = () => {
  useEffect(() => {
    updateSampleSection();
  }, [])
  let scheduleObj = useRef<ScheduleComponent>(null);
  let multiple: boolean = false;
  let showFileList: boolean = false;
  let allowedExtensions: string = '.ics';
  const data: Record<string, any>[] = extend([], (dataSource as Record<string, any>).scheduleData, null, true) as Record<string, any>[];

  const onClick = (): void => {
    scheduleObj.current.exportToICalendar();
  }

  const onSelect = (args): void => {
    scheduleObj.current.importICalendar(args.event.target.files[0]);
  }
  return (
    <div className='schedule-control-section'>
      <div className='col-lg-9 control-section'>
        <div className='control-wrapper'>
          <ScheduleComponent width='100%' height='650px' ref={scheduleObj} selectedDate={new Date(2021, 0, 10)} eventSettings={{ dataSource: data }}>
            <ViewsDirective>
              <ViewDirective option='Day' />
              <ViewDirective option='Week' />
              <ViewDirective option='WorkWeek' />
              <ViewDirective option='Month' />
              <ViewDirective option='Agenda' />
            </ViewsDirective>
            <Inject services={[Day, Week, WorkWeek, Month, Agenda, ICalendarExport, ICalendarImport, Resize, DragAndDrop]} />
          </ScheduleComponent>
        </div>
      </div>
      <div className='col-lg-3 property-section'>
        <PropertyPane title='Properties'>
          <table id='property' title='Properties' className='property-panel-table' style={{ width: '100%' }}>
            <tbody>
              <tr style={{ height: '50px' }}>
                <td style={{ width: '50%' }}>
                  <div className='col-md-12' style={{ paddingTop: '8px' }}>Export as iCalendar</div>
                </td>
                <td style={{ width: '50%' }}>
                  <div className='evtbtn' style={{ paddingBottom: '10px' }}>
                    <ButtonComponent id='ics-export' title='Export' onClick={onClick}>Export</ButtonComponent>
                  </div>
                </td>
              </tr>
              <tr style={{ height: '50px' }}>
                <td style={{ width: '50%' }}>
                  <div className='col-md-12' style={{ paddingTop: '8px' }}>Import iCalendar file</div>
                </td>
                <td style={{ width: '50%' }}>
                  <UploaderComponent id='fileUpload' type='file' allowedExtensions={allowedExtensions} cssClass='calendar-import' buttons={{ browse: 'Choose file' }} multiple={multiple} showFileList={showFileList} selected={onSelect} />
                </td>
              </tr>
            </tbody>
          </table>
        </PropertyPane>
      </div>
    </div>
  );
}
export default CalendarImportExport;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<CalendarImportExport />);
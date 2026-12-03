import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import {
  ScheduleComponent, ViewsDirective, ViewDirective, Day, Week, WorkWeek,
  Month, Agenda, ICalendarExport, ICalendarImport, Inject, Resize, DragAndDrop
} from '@syncfusion/ej2-react-schedule';

import { extend } from '@syncfusion/ej2-base';
import { UploaderComponent } from '@syncfusion/ej2-react-inputs';
import { ButtonComponent } from '@syncfusion/ej2-react-buttons';
import { SampleBase } from './sample-base';
import { PropertyPane } from './property-pane';
import * as dataSource from './datasource.json';

/**
 * Schedule ICS Export and Import sample
 */

export class CalendarImportExport extends SampleBase<{}, {}> {
  private scheduleObj: ScheduleComponent;
  private multiple: boolean = false;
  private showFileList: boolean = false;
  private allowedExtensions: string = '.ics';
  private data: Record<string, any>[] = extend([], (dataSource as Record<string, any>).scheduleData, null, true) as Record<string, any>[];

  constructor(props) {
    super(props);
  }

  private onClick(): void {
    this.scheduleObj.exportToICalendar();
  }

  private onSelect(args): void {
    this.scheduleObj.importICalendar(args.event.target.files[0]);
  }

  render() {
    return (
      <div className='schedule-control-section'>
        <div className='col-lg-9 control-section'>
          <div className='control-wrapper'>
            <ScheduleComponent width='100%' height='650px' ref={schedule => this.scheduleObj = schedule}
              selectedDate={new Date(2021, 0, 10)} eventSettings={{ dataSource: this.data }}>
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
                      <ButtonComponent id='ics-export' title='Export' onClick={this.onClick.bind(this)}>Export</ButtonComponent>
                    </div>
                  </td>
                </tr>
                <tr style={{ height: '50px' }}>
                  <td style={{ width: '50%' }}>
                    <div className='col-md-12' style={{ paddingTop: '8px' }}>Import iCalendar file</div>
                  </td>
                  <td style={{ width: '50%' }}>
                    <UploaderComponent id='fileUpload' type='file' allowedExtensions={this.allowedExtensions} cssClass='calendar-import'
                      buttons={{ browse: 'Choose file' }} multiple={this.multiple} showFileList={this.showFileList}
                      selected={this.onSelect.bind(this)}></UploaderComponent>
                  </td>
                </tr>
              </tbody>
            </table>
          </PropertyPane>
        </div>
      </div>
    );
  }
}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<CalendarImportExport />);
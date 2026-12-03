import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect, useRef } from 'react';
import { extend } from '@syncfusion/ej2-base';
import { updateSampleSection } from './sample-base';
import { ItemModel } from '@syncfusion/ej2-react-navigations';
import { ScheduleComponent, ViewDirective, Week, Resize, ExcelExport, ExportOptions, ActionEventArgs, DragAndDrop, Inject, ViewsDirective, ExportFieldInfo } from '@syncfusion/ej2-react-schedule';

import * as dataSource from './datasource.json';

/**
 *  Schedule header customization sample
 */

const ExportToExcel = () => {
  useEffect(() => {
    updateSampleSection();
  }, [])
  let scheduleObj = useRef<ScheduleComponent>(null);
  const data: Record<string, any>[] = extend([], (dataSource as Record<string, any>).scheduleData, null, true) as Record<string, any>[];

  const onActionBegin = (args: ActionEventArgs): void => {
    if (args.requestType === 'toolbarItemRendering') {
      let exportItem: ItemModel = {
        align: 'Right', showTextOn: 'Both', prefixIcon: 'e-icons e-export-excel',
        text: 'Excel Export', cssClass: 'e-excel-export', click: onExportClick.bind(this)
      };
      args.items.push(exportItem);
    }
  }

  const onExportClick = (): void => {
    const exportFields: ExportFieldInfo[] = [
      { name: 'Id', text: 'Id' },
      { name: 'Subject', text: 'Summary' },
      { name: 'StartTime', text: 'Start Date' },
      { name: 'EndTime', text: 'End Date' },
      { name: 'Location', text: 'Place' }
    ];
    const exportValues: ExportOptions = { fieldsInfo: exportFields };
    scheduleObj.current.exportToExcel(exportValues);
  }

  return (
    <div className='schedule-control-section'>
      <div className='col-lg-12 control-section'>
        <div className='control-wrapper'>
          <ScheduleComponent cssClass='excel-export' width='100%' height='650px' id='schedule' ref={scheduleObj} selectedDate={new Date(2021, 0, 10)} eventSettings={{ dataSource: data }} actionBegin={onActionBegin}>
            <ViewsDirective>
              <ViewDirective option='Week' />
            </ViewsDirective>
            <Inject services={[Week, Resize, DragAndDrop, ExcelExport]} />
          </ScheduleComponent>
        </div>
      </div>
    </div>
  );
}
export default ExportToExcel;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<ExportToExcel />);
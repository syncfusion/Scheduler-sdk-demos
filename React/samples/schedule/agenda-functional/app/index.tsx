import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect, useState } from 'react';
import { ScheduleComponent, Agenda, Inject, View, ViewsModel } from '@syncfusion/ej2-react-schedule';
import { generateObject } from '../helper';
import { NumericTextBoxComponent, ChangeEventArgs } from '@syncfusion/ej2-react-inputs';

import { DropDownListComponent, ChangeEventArgs as DropDownChangeArgs } from '@syncfusion/ej2-react-dropdowns';
import { updateSampleSection } from './sample-base';
import { PropertyPane } from './property-pane';

/**
 * Schedule agenda sample
 */

const AgendaView = () => {
  useEffect(() => {
    updateSampleSection();
  }, [])
  const virtualScrollOptions: Record<string, any>[] = [
    { text: 'True', value: true },
    { text: 'False', value: false }
  ];
  const hideEmptyAgendaDaysOptions: Record<string, any>[] = [
    { text: 'True', value: true },
    { text: 'False', value: false }
  ];
  const fields: Record<string, any> = { text: 'text', value: 'value' };
  const [views, setViews] = useState<View[] | ViewsModel[]>([{ option: 'Agenda', allowVirtualScrolling: false }]);
  const [hideEmptyAgendaDays, setHideEmptyAgendaDays] = useState<boolean>(true);
  const [agendaDaysCount, setAgendaDaysCount] = useState<number>(7)
  const onVirtualChange = (args: DropDownChangeArgs): void => {
    setViews([{ option: 'Agenda', allowVirtualScrolling: args.value as boolean }])
  }
  const onEmptyAgendaDaysChange = (args: DropDownChangeArgs): void => {
    setHideEmptyAgendaDays(args.value as boolean)
  }
  const onCountChange = (args: ChangeEventArgs): void => {
    setAgendaDaysCount(args.value !== null ? args.value : 7)
  }

  return (
    <div className='schedule-control-section'>
      <div className='col-lg-9 control-section'>
        <div className='control-wrapper'>
          <ScheduleComponent width='100%' height='650px' views={views} currentView='Agenda' selectedDate={new Date(2021, 1, 15)} eventSettings={{ dataSource: generateObject() }} hideEmptyAgendaDays={hideEmptyAgendaDays} agendaDaysCount={agendaDaysCount}>
            <Inject services={[Agenda]} />
          </ScheduleComponent>
        </div>
      </div>
      <div className='col-lg-3 property-section'>
        <PropertyPane title='Properties'>
          <table id='property' title='Properties' className='property-panel-table' style={{ width: '100%' }}>
            <tbody>
              <tr style={{ height: '50px' }}>
                <td style={{ width: '100%' }}>
                  <div>
                    <DropDownListComponent style={{ padding: '6px' }} value={false} dataSource={virtualScrollOptions} fields={fields} change={onVirtualChange} floatLabelType='Always' placeholder='Allow Virtual Scrolling'></DropDownListComponent>
                  </div>
                </td>
              </tr>
              <tr style={{ height: '50px' }}>
                <td style={{ width: '100%' }}>
                  <div>
                    <DropDownListComponent style={{ padding: '6px' }} value={hideEmptyAgendaDays} dataSource={hideEmptyAgendaDaysOptions} fields={fields} change={onEmptyAgendaDaysChange} floatLabelType='Always' placeholder='Hide Empty Days'></DropDownListComponent>
                  </div>
                </td>
              </tr>
              <tr style={{ height: '50px' }}>
                <td style={{ width: '100%' }}>
                  <div>
                    <NumericTextBoxComponent format='n0' value={agendaDaysCount} min={1} max={15} change={onCountChange} floatLabelType='Always' placeholder='Days Count' />
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </PropertyPane>
      </div>
    </div>
  );
}
export default AgendaView;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<AgendaView />);
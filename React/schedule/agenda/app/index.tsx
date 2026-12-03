import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { ScheduleComponent, ViewsDirective, ViewDirective, Agenda, Inject } from '@syncfusion/ej2-react-schedule';
import { generateObject } from '../helper';
import { NumericTextBoxComponent, ChangeEventArgs } from '@syncfusion/ej2-react-inputs';

import { DropDownListComponent, ChangeEventArgs as DropDownChangeArgs } from '@syncfusion/ej2-react-dropdowns';
import { SampleBase } from './sample-base';
import { PropertyPane } from './property-pane';

/**
 * Schedule agenda sample
 */

export class AgendaView extends SampleBase<{}, {}> {
  private scheduleObj: ScheduleComponent;
  private virtualScrollOptions: Record<string, any>[] = [
    { text: 'True', value: true },
    { text: 'False', value: false }
  ];
  private hideEmptyAgendaDaysOptions: Record<string, any>[] = [
    { text: 'True', value: true },
    { text: 'False', value: false }
  ];
  private fields: Record<string, any> = { text: 'text', value: 'value' };
  private onVirtualChange(args: DropDownChangeArgs): void {
    this.scheduleObj.views = [{ option: 'Agenda', allowVirtualScrolling: args.value as boolean }];
  }
  private onEmptyAgendaDaysChange(args: DropDownChangeArgs): void {
    this.scheduleObj.hideEmptyAgendaDays = args.value as boolean;
  }
  private onCountChange(args: ChangeEventArgs): void {
    this.scheduleObj.agendaDaysCount = args.value !== null ? args.value : 7;
  }

  render() {
    return (
      <div className='schedule-control-section'>
        <div className='col-lg-9 control-section'>
          <div className='control-wrapper'>
            <ScheduleComponent width='100%' height='650px' ref={schedule => this.scheduleObj = schedule}
              currentView='Agenda' selectedDate={new Date(2021, 1, 15)} eventSettings={{ dataSource: generateObject() }}>
              <ViewsDirective>
                <ViewDirective option='Agenda' allowVirtualScrolling={false} />
              </ViewsDirective>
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
                      <DropDownListComponent style={{ padding: '6px' }} value={false} dataSource={this.virtualScrollOptions}
                        fields={this.fields} change={this.onVirtualChange.bind(this)} floatLabelType='Always'
                        placeholder='Allow Virtual Scrolling'></DropDownListComponent>
                    </div>
                  </td>
                </tr>
                <tr style={{ height: '50px' }}>
                  <td style={{ width: '100%' }}>
                    <div>
                      <DropDownListComponent style={{ padding: '6px' }} value={true} dataSource={this.hideEmptyAgendaDaysOptions}
                        fields={this.fields} change={this.onEmptyAgendaDaysChange.bind(this)} floatLabelType='Always'
                        placeholder='Hide Empty Days'></DropDownListComponent>
                    </div>
                  </td>
                </tr>
                <tr style={{ height: '50px' }}>
                  <td style={{ width: '100%' }}>
                    <div>
                      <NumericTextBoxComponent format='n0' value={7} min={1} max={15}
                        change={this.onCountChange.bind(this)} floatLabelType='Always' placeholder='Days Count'>
                      </NumericTextBoxComponent>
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
}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<AgendaView />);
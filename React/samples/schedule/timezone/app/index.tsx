import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import {
  ScheduleComponent, Day, Week, WorkWeek, Month, Agenda, Timezone, EventRenderedArgs, Inject, Resize, DragAndDrop
} from '@syncfusion/ej2-react-schedule';
import { applyCategoryColor } from '../helper';

import { Browser, extend } from '@syncfusion/ej2-base';
import { DropDownListComponent, ChangeEventArgs } from '@syncfusion/ej2-react-dropdowns';
import { tz } from 'moment-timezone';
import { SampleBase } from './sample-base';
import * as dataSource from './datasource.json';

/**
 *  Schedule timezone events sample
 */

if (Browser.isIE) {
  Timezone.prototype.offset = (date: Date, timezone: string): number => {
    return tz.zone(timezone).utcOffset(date.getTime());
  };
}

export class TimeZone extends SampleBase<{}, {}> {
  private scheduleObj: ScheduleComponent;
  private fifaEvents: Record<string, any>[] = extend([], ((dataSource as Record<string, any>).fifaEventsData), null, true) as Record<string, any>[];
  private timezone: Timezone = new Timezone();
  private timeZoneOptions: Record<string, any>[] = [
    { text: '(UTC-05:00) Eastern Time', value: 'America/New_York' },
    { text: 'Coordinated Universal Time', value: 'UTC' },
    { text: '(UTC+03:00) Moscow+00 - Moscow', value: 'Europe/Moscow' },
    { text: '(UTC+05:30) India Standard Time', value: 'Asia/Kolkata' },
    { text: '(UTC+08:00) Western Time - Perth', value: 'Australia/Perth' }
  ];
  private fields: Record<string, any> = { text: 'text', value: 'value' };

  // Here remove the local offset from events
  componentDidMount(): void {
    for (let fifaEvent of this.fifaEvents) {
      let event: Record<string, any> = fifaEvent as Record<string, any>;
      event.StartTime = this.timezone.removeLocalOffset(new Date(event.StartTime as string));
      event.EndTime = this.timezone.removeLocalOffset(new Date(event.EndTime as string));
    }
  }

  private onEventRendered(args: EventRenderedArgs): void {
    applyCategoryColor(args, this.scheduleObj.currentView);
  }

  private onTimeZoneChange(args: ChangeEventArgs): void {
    this.scheduleObj.timezone = args.value as string;
    this.scheduleObj.dataBind();
  }

  render() {
    return (
      <div className='schedule-control-section'>
        <div className='col-lg-12 control-section'>
          <div className='control-wrapper'>
            <table id='property' title='Properties' className='property-panel-table' style={{ width: '100%', marginBottom: '18px' }}>
              <tbody>
                <tr style={{ height: '50px' }}>
                <td style={{ width: '5%' }}>
                    <div className='timezone' style={{ fontSize: '14px' }}> Timezone
                    </div>
                </td>
                  <td style={{ width: '70%' }}>
                    <div>
                      <DropDownListComponent style={{ padding: '6px' }} value={'UTC'} popupWidth='auto' fields={this.fields}
                        dataSource={this.timeZoneOptions} change={this.onTimeZoneChange.bind(this)}
                        floatLabelType='Always' width='250'>
                      </DropDownListComponent>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
            <ScheduleComponent width='100%' height='650px' ref={schedule => this.scheduleObj = schedule} selectedDate={new Date(2021, 5, 20)}
              timezone='UTC' workHours={{ start: '11:00' }} eventSettings={{ dataSource: this.fifaEvents }}
               eventRendered={this.onEventRendered.bind(this)}>
              <Inject services={[Day, Week, WorkWeek, Month, Agenda, Resize, DragAndDrop]} />
            </ScheduleComponent>
          </div>
        </div>
      </div>
    );
  }
}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<TimeZone />);
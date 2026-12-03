import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { RecurrenceEditorComponent } from '@syncfusion/ej2-react-schedule';

import { DropDownListComponent, ChangeEventArgs } from '@syncfusion/ej2-react-dropdowns';
import { SampleBase } from './sample-base';

/**
 * Recurrence editor populate rule
 */

export class PopulateRule extends SampleBase<{}, {}> {
  private recObject: RecurrenceEditorComponent;
  private datas: Record<string, string>[] = [
    { rule: 'FREQ=DAILY;INTERVAL=1' },
    { rule: 'FREQ=DAILY;INTERVAL=2;UNTIL=20410606T000000Z' },
    { rule: 'FREQ=DAILY;INTERVAL=2;COUNT=8' },
    { rule: 'FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR;INTERVAL=1;UNTIL=20410729T000000Z' },
    { rule: 'FREQ=MONTHLY;BYDAY=FR;BYSETPOS=2;INTERVAL=1;UNTIL=20410729T000000Z' },
    { rule: 'FREQ=MONTHLY;BYDAY=FR;BYSETPOS=2;INTERVAL=1' },
    { rule: 'FREQ=YEARLY;BYDAY=MO;BYSETPOS=-1;INTERVAL=1;COUNT=5' }];
  private fields: Record<string, any> = { text: 'rule', value: 'rule' };

  private onChange(e: ChangeEventArgs): void {
    this.recObject.setRecurrenceRule(e.value as string);
  }

  render() {
    return (
      <div className='schedule-control-section'>
        <div className='control-section'>
          <div className='recurrence-editor-wrap'>
            <div style={{ paddingBottom: '15px' }}>
              Select Rule
              <DropDownListComponent id='RecurrenceList' dataSource={this.datas} index={2} fields={this.fields}
                change={this.onChange.bind(this)} popupHeight='200px' />
            </div>
            <div className='RecurrenceEditor'>
              <RecurrenceEditorComponent id='RecurrenceEditor' ref={t => this.recObject = t} value={this.datas[2].rule}></RecurrenceEditorComponent>
            </div>
          </div>
        </div>
      </div>
    );
  }
}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<PopulateRule />);
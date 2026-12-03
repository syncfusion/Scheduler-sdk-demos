import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { RecurrenceEditorComponent, RecurrenceEditorChangeEventArgs } from '@syncfusion/ej2-react-schedule';

import { SampleBase } from './sample-base';

/**
 * Recurrence editor generate rule
 */

export class RuleGenerate extends SampleBase<{}, {}> {
  private recObject: RecurrenceEditorComponent;
  private recRule: string = 'FREQ=DAILY;INTERVAL=2;COUNT=8';

  private onChange(args: RecurrenceEditorChangeEventArgs): void {
    let outputElement: HTMLElement = document.querySelector('#rule-output') as HTMLElement;
    outputElement.innerText = args.value;
  }

  render() {
    return (
      <div className='schedule-control-section'>
        <div className='control-section'>
          <div className='recurrence-editor-wrap'>
            <div className='generate-rule' style={{ paddingBottom: '15px' }}>
              <label>Rule Output</label>
              <div className='rule-output-container'>
                <div id='rule-output'>{this.recRule}</div>
              </div>
            </div>
            <div className='RecurrenceEditor'>
              <RecurrenceEditorComponent id='RecurrenceEditor' value={this.recRule} ref={t => this.recObject = t} change={this.onChange.bind(this)}></RecurrenceEditorComponent>
            </div>
          </div>
        </div>
      </div>
    );
  }
}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<RuleGenerate />);
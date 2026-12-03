import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect, useRef, useState } from 'react';
import { RecurrenceEditorComponent, RecurrenceEditorChangeEventArgs } from '@syncfusion/ej2-react-schedule';

import { updateSampleSection } from './sample-base';

/**
 * Recurrence editor generate rule
 */

const RuleGenerate = () => {
  useEffect(() => {
    updateSampleSection();
  }, [])

  const [ruleOutput, setRuleOutput] = useState<string>('FREQ=DAILY;INTERVAL=2;COUNT=8');

  const onChange = (args: RecurrenceEditorChangeEventArgs): void => {
    setRuleOutput(args.value);
  }
  return (
    <div className='schedule-control-section'>
      <div className='control-section'>
        <div className='recurrence-editor-wrap'>
          <div className='generate-rule' style={{ paddingBottom: '15px' }}>
            <label>Rule Output</label>
            <div className='rule-output-container'>
              <div id='rule-output'>{ruleOutput}</div>
            </div>
          </div>
          <div className='RecurrenceEditor'>
            <RecurrenceEditorComponent id='RecurrenceEditor' value={ruleOutput} change={onChange}></RecurrenceEditorComponent>
          </div>
        </div>
      </div>
    </div>
  );
}
export default RuleGenerate;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<RuleGenerate />);
import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';

import { DateRangePickerComponent, RenderDayCellEventArgs } from '@syncfusion/ej2-react-calendars';
import { DropDownListComponent, ChangeEventArgs, MultiSelectComponent, CheckBoxSelection, Inject } from '@syncfusion/ej2-react-dropdowns';
import { FloatLabelType } from '@syncfusion/ej2-react-inputs';
import { SampleBase } from './sample-base';
import { PropertyPane } from './property-pane';

let startValue: Date = new Date(new Date().setDate(1));
let endValue: Date = new Date(new Date().setDate(20));

export class Format extends SampleBase<{}, {}> {
  private daterangepickerInstance: DateRangePickerComponent;
  private listObj: DropDownListComponent;
  private inputFormatInstance: MultiSelectComponent;
  private inputFormats: string[] = ['dd/MM/yyyy', 'yyyyMMdd'];
  
  private dataTypes: { [key: string]: Object }[] = [
    { value: 'dd-MMM-yy' },
    { value: 'yyyy-MM-dd' },
    { value: 'dd-MMMM' },
    { value: 'dd/MMM/yy hh:mm a' },
  ];
  
  private inputFormatData: { text: string; value: string }[] = [
    { text: 'dd/MM/yyyy', value: 'dd/MM/yyyy' },
    { text: 'ddMMMyy', value: 'ddMMMyy' },
    { text: 'yyyyMMdd', value: 'yyyyMMdd' },
    { text: 'dd.MM.yy', value: 'dd.MM.yy' },
    { text: 'MM/dd/yyyy', value: 'MM/dd/yyyy' },
    { text: 'yyyy/MMM/dd', value: 'yyyy/MMM/dd' },
    { text: 'dd-MM-yyyy', value: 'dd-MM-yyyy' },
  ];
  
  private fields: object = { value: 'value' };
  private checkFields: Object = { text: 'text', value: 'value' };
  public waterMark: string = 'Format';
  public floatLabelType: FloatLabelType = 'Auto';
  public index: number = 3;

  /*Apply selected format to the component*/
  public onChange(): void { 
    let format: any = this.listObj.value;
    this.daterangepickerInstance.format = format;
    this.daterangepickerInstance.separator =
      this.listObj.text === 'yyyy/MM/dd HH:mm' ? 'to' : '-';
  }

  public onChangeInputFormat = (args: any) => {
    // Update the class property
    this.inputFormats = args.value || [];
    
    // Directly update the DateRangePicker instance
    if (this.daterangepickerInstance) {
      this.daterangepickerInstance.inputFormats = this.inputFormats;
    }
  }

  render() {
    return (
      <div className='control-pane'>
        <div className='control-section row'>
          <div className='col-lg-7'>
            <div className='daterangepicker-control-section format'>
              <DateRangePickerComponent 
                format='dd/MMM/yy hh:mm a' 
                ref={calendar => this.daterangepickerInstance = calendar} 
                startDate={startValue} 
                endDate={endValue} 
                inputFormats={this.inputFormats}
              />
            </div>
          </div>
          <div id="format" className='col-lg-4 property-section'>
            <div className="property-panel-header">Properties</div>
            <div>
              <label className='example-label'>Choose a display format</label>
              <DropDownListComponent 
                id="dateFormats" 
                dataSource={this.dataTypes} 
                fields={this.fields} 
                index={this.index} 
                ref={(dropdownlist) => { this.listObj = dropdownlist }} 
                placeholder={this.waterMark} 
                change={this.onChange.bind(this)}
              />
            </div>
          </div>
          <div id="format" className='col-lg-4 property-section'>
            <div>
              <label className='example-label' style={{ marginTop: '40px' }}>Choose input formats</label>
              <MultiSelectComponent 
                id="inputFormatsDatePicker" 
                ref={multiselect => this.inputFormatInstance = multiselect} 
                dataSource={this.inputFormatData}
                fields={this.checkFields} 
                allowFiltering={false} 
                placeholder="e.g. MM/dd/yyyy" 
                value={this.inputFormats} 
                mode="CheckBox" 
                showSelectAll={true} 
                showDropDownIcon={true}
                enableSelectionOrder={false} 
                change={this.onChangeInputFormat}
              >
                <Inject services={[CheckBoxSelection]} />
              </MultiSelectComponent>
            </div>
          </div>
        </div>
      </div>
    )
  }
}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<Format />);
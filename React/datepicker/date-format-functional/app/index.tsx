import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect, useState } from 'react';
import { updateSampleSection } from './sample-base';

import { DatePickerComponent, FormatObject } from '@syncfusion/ej2-react-calendars';
import { DropDownListComponent, ChangeEventArgs, MultiSelectComponent, CheckBoxSelection, Inject } from '@syncfusion/ej2-react-dropdowns';
import { FloatLabelType } from '@syncfusion/ej2-react-inputs';

const dateValue: Date = new Date();
const Dateformat = () => {
    useEffect(() => {
        updateSampleSection();
    }, [])

    const dataTypes: { [key: string]: Object }[] = [
        { value: 'dd-MMM-yy' },
        { value: 'yyyy-MM-dd' },
        { value: 'dd-MMMM' },
    ];
    const inputFormatData: { text: string; value: string }[] = [
        { text: 'dd/MM/yyyy', value: 'dd/MM/yyyy' },
        { text: 'ddMMMyy', value: 'ddMMMyy' },
        { text: 'yyyyMMdd', value: 'yyyyMMdd' },
        { text: 'dd.MM.yy', value: 'dd.MM.yy' },
        { text: 'MM/dd/yyyy', value: 'MM/dd/yyyy' },
        { text: 'yyyy/MMM/dd', value: 'yyyy/MMM/dd' },
        { text: 'dd-MM-yyyy', value: 'dd-MM-yyyy' },
    ];
    const checkFields: Object = { text: 'text', value: 'value' };
    const fields: object = { value: 'value' };
    const waterMark: string = 'Format';
    const index: number = 0;
    const [format, setFormat] = useState<string | FormatObject>('dd-MMM-yy');
    const [inputFormats, setinputFormats] = useState<string[]>(['dd/MM/yyyy', 'yyyyMMdd']);
    /*Apply selected format to the component*/
    const onChange = (args: ChangeEventArgs): void => {
        setFormat(args.value as FormatObject);
    }
    const onChangeInputFormat = (args: any): void => {
        setinputFormats(args.value as any);
    }
    return (
        <div className='control-pane'>
            <div className='control-section row'>
                <div className='col-lg-8'>
                    <div className='datepicker-control-section'>
                        <DatePickerComponent format={format} value={dateValue} inputFormats={inputFormats}></DatePickerComponent>
                    </div>
                </div>
                <div id="format" className='col-lg-4 property-section'>
                    <div className="property-panel-header">Properties</div>
                    <div>
                        <label className='example-label'>Choose a display format</label>
                        <DropDownListComponent id="dateFormats" dataSource={dataTypes} fields={fields} index={index} placeholder={waterMark} change={onChange.bind(this)}>
                        </DropDownListComponent>
                    </div>
                </div>
                <div id="format" className='col-lg-4 property-section'>
                    <div>
                        <label className="example-label" style={{ marginTop: '40px' }}>Choose input formats</label>
                        <MultiSelectComponent id="inputFormatsDatePicker" dataSource={inputFormatData}
                            fields={checkFields} placeholder="e.g. MM/dd/yyyy" value={inputFormats} mode="CheckBox" showSelectAll={true} showDropDownIcon={true}
                            enableSelectionOrder={false} change={onChangeInputFormat}>
                            <Inject services={[CheckBoxSelection]} />
                        </MultiSelectComponent>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Dateformat;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<Dateformat />);
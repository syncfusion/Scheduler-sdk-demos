import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect, useState, useRef } from 'react';
import { updateSampleSection } from './sample-base';

import { DateRangePickerComponent, FormatObject, RenderDayCellEventArgs } from '@syncfusion/ej2-react-calendars';
import { DropDownListComponent, ChangeEventArgs, MultiSelectComponent, CheckBoxSelection, Inject } from '@syncfusion/ej2-react-dropdowns';
import { FloatLabelType } from '@syncfusion/ej2-react-inputs';

const startValue: Date = new Date(new Date().setDate(1));
const endValue: Date = new Date(new Date().setDate(20));

const Format = () => {
    useEffect(() => {
        updateSampleSection();
    }, []);

    const dateRangePickerRef = useRef<DateRangePickerComponent>(null);

    const dataTypes: { [key: string]: Object }[] = [
        { value: 'dd-MMM-yy' },
        { value: 'yyyy-MM-dd' },
        { value: 'dd-MMMM' },
        { value: 'dd/MMM/yy hh:mm a' },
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

    const fields: any = { value: 'value' };
    const checkFields: Object = { text: 'text', value: 'value' };
    const waterMark: string = 'Format';
    const floatLabelType: FloatLabelType = 'Auto';
    const index: number = 3;

    const [format, setFormat] = useState<string | FormatObject>('dd/MMM/yy hh:mm a');
    const [inputFormats, setInputFormats] = useState<string[]>(['dd/MM/yyyy', 'yyyyMMdd']);
    const [separator, setSeparator] = useState<string>('-');

    /*Apply selected format to the component*/
    const onChange = (args: ChangeEventArgs): void => {
        const selectedFormat = args.value as string;
        setFormat(selectedFormat);
        setSeparator(args.value.toString() === 'yyyy/MM/dd HH:mm' ? 'to' : '-');
    };

    const onChangeInputFormat = (args: any): void => {
        const selectedValues = args.value || [];
        setInputFormats(selectedValues);
        
        // Directly update the DateRangePicker instance
        if (dateRangePickerRef.current) {
            dateRangePickerRef.current.inputFormats = selectedValues;
        }
    };

    // Use effect to update inputFormats when state changes
    useEffect(() => {
        if (dateRangePickerRef.current) {
            dateRangePickerRef.current.inputFormats = inputFormats;
        }
    }, [inputFormats]);

    return (
        <div className='control-pane'>
            <div className='control-section row'>
                <div className='col-lg-7'>
                    <div className='daterangepicker-control-section format'>
                        <DateRangePickerComponent 
                            ref={dateRangePickerRef}
                            format={format} 
                            separator={separator} 
                            startDate={startValue} 
                            endDate={endValue} 
                            inputFormats={inputFormats}
                        />
                    </div>
                </div>
                <div id="format" className='col-lg-4 property-section'>
                    <div className="property-panel-header">Properties</div>
                    <div>
                        <label className='example-label'>Choose a display format</label>
                        <DropDownListComponent 
                            id="dateFormats" 
                            dataSource={dataTypes} 
                            fields={fields} 
                            index={index} 
                            placeholder={waterMark} 
                            change={onChange}
                        />
                    </div>
                </div>
                <div id="format" className='col-lg-4 property-section'>
                    <div>
                        <label className="example-label" style={{ marginTop: '40px' }}>Choose input formats</label>
                        <MultiSelectComponent 
                            id="inputFormatsDatePicker" 
                            dataSource={inputFormatData} 
                            allowFiltering={false}
                            fields={checkFields} 
                            placeholder="e.g. MM/dd/yyyy" 
                            value={inputFormats} 
                            mode="CheckBox" 
                            showSelectAll={true} 
                            showDropDownIcon={true}
                            enableSelectionOrder={false} 
                            change={onChangeInputFormat}
                        >
                            <Inject services={[CheckBoxSelection]} />
                        </MultiSelectComponent>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Format;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<Format />);
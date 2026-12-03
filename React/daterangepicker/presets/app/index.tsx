import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { DateRangePickerComponent, PresetsDirective, PresetDirective } from '@syncfusion/ej2-react-calendars';
import { SampleBase } from './sample-base';


export class Presets extends SampleBase<{}, {}> {
    public today: Date = new Date();
    public weekStart: Date = new Date(this.today);
    public weekEnd: Date = new Date(this.today);
    public monthStart: Date = new Date(this.today.getFullYear(), this.today.getMonth(), 1);
    public monthEnd: Date = new Date(this.today.getFullYear(), this.today.getMonth() + 1, 0);
    public lastStart: Date = new Date(this.today.getFullYear(), this.today.getMonth() - 1, 1);
    public lastEnd: Date = new Date(this.today.getFullYear(), this.today.getMonth(), 0);
    public yearStart: Date = new Date(this.today.getFullYear() - 1, 0, 1);
    public yearEnd: Date = new Date(this.today.getFullYear() - 1, 11, 31);

    constructor(props: {}) {
        super(props);
        this.weekStart.setDate(this.today.getDate() - ((this.today.getDay() + 7) % 7));
        this.weekEnd = new Date(this.weekStart);
        this.weekEnd.setDate(this.weekStart.getDate() + 6);
    }

    render() {
        return (
            <div className='control-pane'>
                <div className='control-section'>
                    <div className='datepicker-control-section'>
                        <DateRangePickerComponent placeholder='Select a range'>
                            <PresetsDirective >
                                <PresetDirective label="This Week" start={this.weekStart} end={this.weekEnd}></PresetDirective>
                                <PresetDirective label="This Month" start={this.monthStart} end={this.monthEnd}></PresetDirective>
                                <PresetDirective label="Last Month" start={this.lastStart} end={this.lastEnd}></PresetDirective>
                                <PresetDirective label="Last Year" start={this.yearStart} end={this.yearEnd}></PresetDirective>
                            </PresetsDirective>
                        </DateRangePickerComponent>
                    </div>
                </div>
            </div>
        )
    }
}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<Presets />);
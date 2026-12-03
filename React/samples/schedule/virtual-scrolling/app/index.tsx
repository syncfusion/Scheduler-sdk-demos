import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import {
    ScheduleComponent, ViewsDirective, ViewDirective, Inject, ResourcesDirective, ResourceDirective, Resize, DragAndDrop, TimelineMonth, Month
} from '@syncfusion/ej2-react-schedule';

import { SampleBase } from './sample-base';
import { generateResourceData } from '../helper';

/**
 * schedule virtual scrolling sample
 */

export class VirtualScrolling extends SampleBase<{}, {}> {

    private timelineEventTemplate(props): JSX.Element {
        return (<div className="template-wrap" style={{ background: props.PrimaryColor }}>
            <div className="subject" style={{ background: props.SecondaryColor }}>{props.Subject}</div>
        </div>
        );
    }

    private generateStaticEvents(start: Date, resCount: number, overlapCount: number): Record<string, any>[] {
        let data: Record<string, any>[] = [];
        let id: number = 1;
        for (let i: number = 0; i < resCount; i++) {
            let randomCollection: number[] = [];
            let random: number = 0;
            for (let j: number = 0; j < overlapCount; j++) {
                random = Math.floor(Math.random() * (30));
                random = (random === 0) ? 1 : random;
                if (randomCollection.indexOf(random) !== -1 || randomCollection.indexOf(random + 2) !== -1 ||
                    randomCollection.indexOf(random - 2) !== -1) {
                    random += (Math.max.apply(null, randomCollection) + 10);
                }
                for (let k: number = 1; k <= 2; k++) {
                    randomCollection.push(random + k);
                }
                let startDate: Date = new Date(start.getFullYear(), start.getMonth(), random);
                startDate = new Date(startDate.getTime() + (((random % 10) * 10) * (1000 * 60)));
                let endDate: Date = new Date(startDate.getTime() + ((1440 + 30) * (1000 * 60)));
                data.push({
                    Id: id,
                    Subject: 'Event #' + id,
                    StartTime: startDate,
                    EndTime: endDate,
                    IsAllDay: (id % 10) ? false : true,
                    ResourceId: i + 1
                });
                id++;
            }
        }
        return data;
    }

    render() {
        return (
            <div className='schedule-control-section'>
                <div className='col-lg-12 control-section'>
                    <div className='control-wrapper'>
                        <ScheduleComponent cssClass='virtual-scrolling' width='100%'
                            height='650px' selectedDate={new Date(2021, 4, 1)} group={{ resources: ['Resources'] }}
                            eventSettings={{ dataSource: this.generateStaticEvents(new Date(2021, 4, 1), 300, 12) }}>
                            <ResourcesDirective>
                                <ResourceDirective field='ResourceId' title='Resource' name='Resources' allowMultiple={true}
                                    dataSource={generateResourceData(1, 300, 'Resource')} textField='Text' idField='Id' colorField='Color'>
                                </ResourceDirective>
                            </ResourcesDirective>
                            < ViewsDirective >
                                <ViewDirective option='TimelineMonth' isSelected={true} overscanCount={20} eventTemplate={this.timelineEventTemplate.bind(this)} allowVirtualScrolling={true} />
                                <ViewDirective option='Month' overscanCount={20} eventTemplate={this.timelineEventTemplate.bind(this)} allowVirtualScrolling={true} />
                            </ViewsDirective>
                            < Inject services={[TimelineMonth, Month, Resize, DragAndDrop]} />
                        </ScheduleComponent>
                    </div>
                </div>
            </div>
        );
    }
}

const root = createRoot(document.getElementById('sample') as Element);
root.render(<VirtualScrolling />);
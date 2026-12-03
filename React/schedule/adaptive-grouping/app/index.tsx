import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { extend } from '@syncfusion/ej2-base';
import { SampleBase } from './sample-base';
import {
    ScheduleComponent, Day, Week, Month, Year, Resize, DragAndDrop, Inject, ResourcesDirective, ResourceDirective, GroupModel, ViewsDirective, ViewDirective
} from '@syncfusion/ej2-react-schedule';

import * as dataSource from './datasource.json';

/**
 *  Schedule adaptive grouping sample
 */
export class AdaptiveGrouping extends SampleBase<{}, {}> {
    private data: Record<string, any>[] =
        extend([], (dataSource as Record<string, any>).resourceData.concat((dataSource as Record<string, any>).timelineResourceData), null, true) as Record<string, any>[]
    private projectData: Record<string, any>[] = [
        { text: 'PROJECT 1', id: 1, color: '#cb6bb2' },
        { text: 'PROJECT 2', id: 2, color: '#56ca85' },
        { text: 'PROJECT 3', id: 3, color: '#df5286' }
    ];
    private categoryData: Record<string, any>[] = [
        { text: 'Nancy', id: 1, groupId: 1, color: '#df5286' },
        { text: 'Steven', id: 2, groupId: 1, color: '#7fa900' },
        { text: 'Robert', id: 3, groupId: 2, color: '#ea7a57' },
        { text: 'Smith', id: 4, groupId: 2, color: '#5978ee' },
        { text: 'Michael', id: 5, groupId: 3, color: '#df5286' },
        { text: 'Root', id: 6, groupId: 3, color: '#00bdae' }
    ];
    private group: GroupModel = { resources: ['Projects', 'Categories'] };

    render() {
        return (
            <div className='schedule-control-section'>
                <div className='col-lg-12 control-section'>
                    <div className='control-wrapper schedule-wrapper'>
                        <ScheduleComponent width='100%' height='650px' id='schedule'
                            selectedDate={new Date(2023, 0, 4)} group={this.group} enableAdaptiveUI={true} currentView='Month' eventSettings={{ dataSource: this.data }}>
                            <ViewsDirective>
                                <ViewDirective option='Day' />
                                <ViewDirective option='Week' />
                                <ViewDirective option='Month' />
                            </ViewsDirective>
                            <ResourcesDirective>
                                <ResourceDirective field='ProjectId' title='Choose Project' name='Projects' allowMultiple={false}
                                    dataSource={this.projectData} textField='text' idField='id' colorField='color'>
                                </ResourceDirective>
                                <ResourceDirective field='TaskId' title='Category' name='Categories' allowMultiple={true}
                                    dataSource={this.categoryData} textField='text' idField='id' groupIDField='groupId' colorField='color'>
                                </ResourceDirective>
                            </ResourcesDirective>
                            <Inject services={[Day, Week, Month, Year, Resize, DragAndDrop]} />
                        </ScheduleComponent>
                    </div>
                </div>

            </div>
        );
    }
}
const root = createRoot(document.getElementById('sample') as Element);
root.render(<AdaptiveGrouping />);
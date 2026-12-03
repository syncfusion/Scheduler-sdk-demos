import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect } from 'react';
import { ScheduleComponent, ViewsDirective, ViewDirective, Inject, ResourcesDirective, ResourceDirective, TimelineMonth, Month } from '@syncfusion/ej2-react-schedule';

import { updateSampleSection } from './sample-base';
import { DataManager, WebApiAdaptor } from '@syncfusion/ej2-data';
import { generateResourceData } from '../helper';


/**
 * schedule virtual scrolling sample
 */

const DataVirtualization = () => {
    useEffect(() => {
        updateSampleSection();
    }, [])

    const dataManager: DataManager = new DataManager({
        url: 'https://services.syncfusion.com/react/production/api/VirtualEventData',
        adaptor: new WebApiAdaptor,
        crossDomain: true
    });

    return (
        <div className='schedule-control-section'>
            <div className='col-lg-12 control-section'>
                <div className='control-wrapper'>
                    <ScheduleComponent width='100%' height='650px' selectedDate={new Date(2023, 3, 1)} readonly={true} group={{ resources: ['Resources'] }} eventSettings={{ dataSource: dataManager }}>
                        <ResourcesDirective>
                            <ResourceDirective field='ResourceId' title='Resource' name='Resources' dataSource={generateResourceData(1, 1000, 'Resource')} textField='Text' idField='Id' colorField='Color' />
                        </ResourcesDirective>
                        < ViewsDirective >
                            <ViewDirective option='TimelineMonth' isSelected={true} overscanCount={20} enableLazyLoading={true} />
                            <ViewDirective option='Month' overscanCount={20} enableLazyLoading={true} />
                        </ViewsDirective>
                        < Inject services={[TimelineMonth, Month]} />
                    </ScheduleComponent>
                </div>
            </div>
        </div>
    );
}
export default DataVirtualization;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<DataVirtualization />);
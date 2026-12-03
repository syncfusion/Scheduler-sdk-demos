import { createRoot } from 'react-dom/client';
import * as ReactDOM from 'react-dom';
import * as React from 'react';
import { useEffect, useRef } from 'react';
import { Month, TimelineViews, TimelineMonth, ScheduleComponent, ViewsDirective, ViewDirective, ResourcesDirective, ResourceDirective, Inject, Resize, DragAndDrop } from '@syncfusion/ej2-react-schedule';

import { CheckBoxComponent, ChangeEventArgs } from '@syncfusion/ej2-react-buttons';
import { updateSampleSection } from './sample-base';
import { PropertyPane } from './property-pane';
import * as dataSource from './datasource.json';

/**
 * schedule add and remove resources dynamically
 */

const AddRemoveResources = () => {
    useEffect(() => {
        updateSampleSection();
    }, [])
    let scheduleObj = useRef<ScheduleComponent>(null);
    const calendarCollections: Record<string, any>[] = [
        { CalendarText: 'My Calendar', CalendarId: 1, CalendarColor: '#c43081' },
        { CalendarText: 'Company', CalendarId: 2, CalendarColor: '#ff7f50' },
        { CalendarText: 'Birthday', CalendarId: 3, CalendarColor: '#AF27CD' },
        { CalendarText: 'Holiday', CalendarId: 4, CalendarColor: '#808000' }
    ];

    const generateCalendarData = (): Record<string, any>[] => {
        return [...(dataSource as Record<string, any>).personalData, ...(dataSource as Record<string, any>).companyData, ...(dataSource as Record<string, any>).birthdayData, ...(dataSource as Record<string, any>).holidayData];
    }

    const onChange = (args: ChangeEventArgs): void => {
        let value: number = parseInt((args.event.currentTarget as Element).querySelector('input').getAttribute('value'), 10);
        let resourceData: Record<string, any>[] = calendarCollections.filter((calendar: Record<string, any>) => calendar.CalendarId === value);
        if (args.checked) {
            scheduleObj.current.addResource(resourceData[0], 'Calendars', value - 1);
        } else {
            scheduleObj.current.removeResource(value, 'Calendars');
        }
    }

    return (
        <div className='schedule-control-section'>
            <div className='col-lg-9 control-section'>
                <div className='control-wrapper'>
                    <ScheduleComponent cssClass='dynamic-resource' ref={scheduleObj} width='100%' height='650px' selectedDate={new Date(2021, 3, 1)} group={{ resources: ['Calendars'] }} eventSettings={{ dataSource: generateCalendarData() }} >
                        <ResourcesDirective>
                            <ResourceDirective field='CalendarId' title='Calendars' name='Calendars' allowMultiple={true} dataSource={[calendarCollections[0]]} textField='CalendarText' idField='CalendarId' colorField='CalendarColor' />
                        </ResourcesDirective>
                        <ViewsDirective>
                            <ViewDirective option='Month' />
                            <ViewDirective option='TimelineWeek' />
                            <ViewDirective option='TimelineMonth' />
                        </ViewsDirective>
                        <Inject services={[Month, TimelineViews, TimelineMonth, Resize, DragAndDrop]} />
                    </ScheduleComponent>
                </div>
            </div>
            <div className='col-lg-3 property-section'>
                <PropertyPane title='Show / Hide Resource'>
                    <table id='property' title='Show / Hide Resource' className='property-panel-table' style={{ width: '100%' }}>
                        <tbody>
                            <tr style={{ height: '50px' }}>
                                <td style={{ width: '100%' }}>
                                    <CheckBoxComponent value='1' id='personal' cssClass='personal' checked={true} label='My Calendar' disabled={true} change={onChange} ></CheckBoxComponent>
                                </td>
                            </tr>
                            <tr style={{ height: '50px' }}>
                                <td style={{ width: '100%' }}>
                                    <CheckBoxComponent value='2' id='company' cssClass='company' checked={false} label='Company' change={onChange} ></CheckBoxComponent>
                                </td>
                            </tr>
                            <tr style={{ height: '50px' }}>
                                <td style={{ width: '100%' }}>
                                    <CheckBoxComponent value='3' id='birthdays' cssClass='birthday' checked={false} label='Birthday' change={onChange} ></CheckBoxComponent>
                                </td>
                            </tr>
                            <tr style={{ height: '50px' }}>
                                <td style={{ width: '100%' }}>
                                    <CheckBoxComponent value='4' id='holidays' cssClass='holiday' checked={false} label='Holiday' change={onChange} ></CheckBoxComponent>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </PropertyPane>
            </div>

        </div>
    );
}
export default AddRemoveResources;
const root = createRoot(document.getElementById('sample') as Element);
root.render(<AddRemoveResources />);
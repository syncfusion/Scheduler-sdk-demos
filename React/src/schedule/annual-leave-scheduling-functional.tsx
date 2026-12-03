import * as React from 'react';
import { useRef, useState, useMemo, useEffect } from 'react';
import { ScheduleComponent, TimelineMonth, Inject, ViewsDirective, ViewDirective, EventRenderedArgs, ResourcesDirective, ResourceDirective } from '@syncfusion/ej2-react-schedule';
import { ContextMenuComponent, MenuEventArgs } from '@syncfusion/ej2-react-navigations';
import { updateSampleSection } from '../common/sample-base';
import './annual-leave-scheduling.css';
import { PopupOpenEventArgs } from '@syncfusion/ej2-react-schedule';

const AnnualLeaveScheduling = () => {
    useEffect(() => {
        updateSampleSection();
    }, [])
    const scheduleObj = useRef<ScheduleComponent | null>(null);
    const contextMenuObj = useRef<ContextMenuComponent | null>(null);
    const openedFromButton = useRef(false);
    const allEmployees = ['Ava Johnson', 'Daniel Martin', 'Sofia Patel', 'Sophia Williams', 'Sarah Anderson', 'Lisa Thompson'];
    const selectedLeaveRecord =
        useRef<Record<string, any> | null>(null);
    const statusMetaMap = {
        pending: {
            label: 'Pending',
            eventClass: 'annual-leave-status-pending',
            badgeClass: 'annual-leave-badge-pending'
        },
        approved: {
            label: 'Approved',
            eventClass: 'annual-leave-status-approved',
            badgeClass: 'annual-leave-badge-approved'
        }
    };
    const getStatusMeta = (status: string): any => {
        return statusMetaMap[(status || 'pending').toLowerCase()];
    };
    const parseDate = (value: any): Date => {
        if (value instanceof Date) {
            return value;
        }
        const parsedDate = new Date(value);
        return isNaN(parsedDate.getTime())
            ? new Date()
            : parsedDate;
    };

    useEffect(() => {
        const contentWrap = scheduleObj.current?.element.querySelector(
            '.e-content-wrap'
        );

        const handleScroll = () => {
            contextMenuObj.current?.close();
        };

        contentWrap?.addEventListener('scroll', handleScroll);

        return () => {
            contentWrap?.removeEventListener('scroll', handleScroll);
        };
    }, []);

    const onPopupOpen = (args: PopupOpenEventArgs): void => {
        if (
            args.type === 'QuickInfo' ||
            args.type === 'ViewEventInfo' ||
            args.type === 'Editor' ||
            args.type === 'EditEventInfo'
        ) {
            args.cancel = true;
        }
    };

    const getLeaveDayCount = (start: Date, end: Date): number => {
        const diff = Math.round(
            (
                new Date(
                    end.getFullYear(),
                    end.getMonth(),
                    end.getDate()
                ).getTime()
                -
                new Date(
                    start.getFullYear(),
                    start.getMonth(),
                    start.getDate()
                ).getTime()
            ) / 86400000
        );
        return diff + 1;
    };

    const getDateRangeText = (start: Date, end: Date): string => {
        const s = start.toLocaleDateString(
            'en-US',
            {
                day: '2-digit',
                month: 'short'
            }
        );
        const e = end.toLocaleDateString(
            'en-US',
            {
                day: '2-digit',
                month: 'short'
            }
        );
        return `${s} - ${e}`;
    };

    const normalizeLeaveRecord = (record: Record<string, any>): Record<string, any> => {
        const meta = getStatusMeta(record.Status);
        record.StatusLabel = meta.label;
        record.StatusBadgeClass = meta.badgeClass;
        record.StartTime = parseDate(record.StartTime);
        record.EndTime = parseDate(record.EndTime);
        record.LeaveDaysCount = getLeaveDayCount(
            record.StartTime,
            record.EndTime
        );

        record.LeaveDaysText =
            `${record.LeaveDaysCount} day${record.LeaveDaysCount > 1 ? 's' : ''}`;
        record.DateRangeText = getDateRangeText(
            record.StartTime,
            record.EndTime
        );

        return record;
    };

    const currentYear = new Date().getFullYear();
    const currentMonth = new Date().getMonth();

    const [leaveData, setLeaveData] = useState(() => [
        normalizeLeaveRecord({
            Id: 1,
            Subject: 'Ava Johnson - Leave 1',
            EmployeeName: 'Ava Johnson',
            LeaveType: 'Casual Leave',
            StartTime: new Date(currentYear, currentMonth, 5),
            EndTime: new Date(currentYear, currentMonth, 6, 23, 59),
            IsAllDay: true,
            DurationText: '2 working days',
            Status: 'approved'
        }),

        normalizeLeaveRecord({
            Id: 2,
            Subject: 'Ava Johnson - Leave 2',
            EmployeeName: 'Ava Johnson',
            LeaveType: 'Earned Leave',
            StartTime: new Date(currentYear, currentMonth, 12),
            EndTime: new Date(currentYear, currentMonth, 13, 23, 59),
            IsAllDay: true,
            DurationText: '2 working days',
            Status: 'pending'
        }),

        normalizeLeaveRecord({
            Id: 3,
            Subject: 'Daniel Martin - Leave',
            EmployeeName: 'Daniel Martin',
            LeaveType: 'Casual Leave',
            StartTime: new Date(currentYear, currentMonth, 18),
            EndTime: new Date(currentYear, currentMonth, 19, 23, 59),
            IsAllDay: true,
            DurationText: '2 working days',
            Status: 'approved'
        }),

        normalizeLeaveRecord({
            Id: 4,
            Subject: 'Sofia Patel - Leave 1',
            EmployeeName: 'Sofia Patel',
            LeaveType: 'Casual Leave',
            StartTime: new Date(currentYear, currentMonth, 10),
            EndTime: new Date(currentYear, currentMonth, 12, 23, 59),
            IsAllDay: true,
            DurationText: '3 working days',
            Status: 'pending'
        }),

        normalizeLeaveRecord({
            Id: 5,
            Subject: 'Sofia Patel - Leave 2',
            EmployeeName: 'Sofia Patel',
            LeaveType: 'Earned Leave',
            StartTime: new Date(currentYear, currentMonth, 21),
            EndTime: new Date(currentYear, currentMonth, 23, 23, 59),
            IsAllDay: true,
            DurationText: '3 working days',
            Status: 'approved'
        }),

        normalizeLeaveRecord({
            Id: 6,
            Subject: 'Sophia Williams - Leave',
            EmployeeName: 'Sophia Williams',
            LeaveType: 'Casual Leave',
            StartTime: new Date(currentYear, currentMonth, 14),
            EndTime: new Date(currentYear, currentMonth, 15, 23, 59),
            IsAllDay: true,
            DurationText: '2 working days',
            Status: 'pending'
        }),

        normalizeLeaveRecord({
            Id: 7,
            Subject: 'Daniel Martin - Leave',
            EmployeeName: 'Daniel Martin',
            LeaveType: 'Casual Leave',
            StartTime: new Date(currentYear, currentMonth, 8),
            EndTime: new Date(currentYear, currentMonth, 10, 23, 59),
            IsAllDay: true,
            DurationText: '3 working days',
            Status: 'approved'
        }),

        normalizeLeaveRecord({
            Id: 8,
            Subject: 'Daniel Martin - Leave',
            EmployeeName: 'Daniel Martin',
            LeaveType: 'Earned Leave',
            StartTime: new Date(currentYear, currentMonth + 1, 14),
            EndTime: new Date(currentYear, currentMonth + 1, 15, 23, 59),
            IsAllDay: true,
            DurationText: '2 working days',
            Status: 'approved'
        }),

        normalizeLeaveRecord({
            Id: 9,
            Subject: 'Sophia Williams - Leave',
            EmployeeName: 'Sophia Williams',
            LeaveType: 'Earned Leave',
            StartTime: new Date(currentYear, currentMonth, 4),
            EndTime: new Date(currentYear, currentMonth, 5, 23, 59),
            IsAllDay: true,
            DurationText: '2 working days',
            Status: 'pending'
        }),

        normalizeLeaveRecord({
            Id: 10,
            Subject: 'Sophia Williams - Leave',
            EmployeeName: 'Sophia Williams',
            LeaveType: 'Earned Leave',
            StartTime: new Date(currentYear, currentMonth, 22),
            EndTime: new Date(currentYear, currentMonth, 23, 23, 59),
            IsAllDay: true,
            DurationText: '2 working days',
            Status: 'pending'
        }),

        normalizeLeaveRecord({
            Id: 11,
            Subject: 'Ava Johnson - Leave 2',
            EmployeeName: 'Ava Johnson',
            LeaveType: 'Casual Leave',
            StartTime: new Date(currentYear, currentMonth + 1, 18),
            EndTime: new Date(currentYear, currentMonth + 1, 20, 23, 59),
            IsAllDay: true,
            DurationText: '3 working days',
            Status: 'pending'
        }),

        normalizeLeaveRecord({
            Id: 12,
            Subject: 'Sarah Anderson - Leave',
            EmployeeName: 'Sarah Anderson',
            LeaveType: 'Earned Leave',
            StartTime: new Date(currentYear, currentMonth, 9),
            EndTime: new Date(currentYear, currentMonth, 10, 23, 59),
            IsAllDay: true,
            DurationText: '2 working days',
            Status: 'pending'
        }),

        normalizeLeaveRecord({
            Id: 13,
            Subject: 'Sarah Anderson - Leave',
            EmployeeName: 'Sarah Anderson',
            LeaveType: 'Casual Leave',
            StartTime: new Date(currentYear, currentMonth, 17),
            EndTime: new Date(currentYear, currentMonth, 18, 23, 59),
            IsAllDay: true,
            DurationText: '2 working days',
            Status: 'pending'
        }),

        normalizeLeaveRecord({
            Id: 14,
            Subject: 'Sarah Anderson - Leave',
            EmployeeName: 'Sarah Anderson',
            LeaveType: 'Casual Leave',
            StartTime: new Date(currentYear, currentMonth + 1, 17),
            EndTime: new Date(currentYear, currentMonth + 1, 17, 23, 59),
            IsAllDay: true,
            DurationText: '1 working day',
            Status: 'pending'
        }),

        normalizeLeaveRecord({
            Id: 15,
            Subject: 'Lisa Thompson - Leave',
            EmployeeName: 'Lisa Thompson',
            LeaveType: 'Casual Leave',
            StartTime: new Date(currentYear, currentMonth, 10),
            EndTime: new Date(currentYear, currentMonth, 12, 23, 59),
            IsAllDay: true,
            DurationText: '2 working days',
            Status: 'pending'
        }),

        normalizeLeaveRecord({
            Id: 16,
            Subject: 'Lisa Thompson - Leave',
            EmployeeName: 'Lisa Thompson',
            LeaveType: 'Casual Leave',
            StartTime: new Date(currentYear, currentMonth + 1, 15),
            EndTime: new Date(currentYear, currentMonth + 1, 16, 23, 59),
            IsAllDay: true,
            DurationText: '2 working days',
            Status: 'pending'
        })
    ]);

    const employeeResources = useMemo(() => {
        const totals: Record<string, number> = {};
        leaveData.forEach((e) => {
            totals[e.EmployeeName] =
                (totals[e.EmployeeName] || 0)
                + e.LeaveDaysCount;
        });

        return allEmployees.map((empName) => ({
            Id: empName,
            EmployeeName: empName,
            LeaveTotalDisplay: totals[empName] || 0
        }));

    }, [leaveData, allEmployees]);
    const getTotalLeaveDaysForEmployee = (employeeName: string) => {
        return leaveData
            .filter(
                x =>
                    x.EmployeeName === employeeName
            )
            .reduce(
                (total, item) =>
                    total +
                    (item.LeaveDaysCount || 0),
                0
            );
    };

    const onEventRendered = (args: EventRenderedArgs) => {
        const data: any = args.data;
        const meta = getStatusMeta(data.Status);

        args.element?.classList.add('annual-leave-event');
        args.element?.classList.add(meta.eventClass);
    };

    const updateLeaveStatus = (record: any, status: string) => {
        const updatedData =
            leaveData.map(item => {
                if (item.Id === record.Id) {
                    return normalizeLeaveRecord({
                        ...item,
                        Status: status
                    });
                }
                return item;
            });
        setLeaveData(updatedData);
    };

    const deleteLeaveRecord = (record: any) => {
        setLeaveData(prev =>
            prev.filter(
                item =>
                    item.Id !== record.Id
            )
        );
    };

    const onContextMenuBeforeOpen = (args: any) => {

        if (!openedFromButton.current) {
            args.cancel = true;
            return;
        }

        openedFromButton.current = false;

        if (!selectedLeaveRecord.current) {
            args.cancel = true;
            return;
        }

        const status =
            selectedLeaveRecord.current.Status?.toLowerCase();

        if (status === 'pending') {
            contextMenuObj.current?.showItems(
                ['ApproveLeave'],
                true
            );
        } else {
            contextMenuObj.current?.hideItems(
                ['ApproveLeave'],
                true
            );
        }
    };

    const onContextMenuSelect = (args: MenuEventArgs): void => {
        if (!selectedLeaveRecord.current) {
            return;
        }

        const menuId = (args.item as any).id;

        switch (menuId) {
            case 'ApproveLeave':
                updateLeaveStatus(
                    selectedLeaveRecord.current,
                    'approved'
                );
                break;

            case 'DeleteLeave':
                deleteLeaveRecord(
                    selectedLeaveRecord.current
                );
                break;
        }

        selectedLeaveRecord.current = null;
        openedFromButton.current = false;
        contextMenuObj.current?.close();
    };


    const eventTemplate = (props: any): JSX.Element => {
        const isSingleDay = props.LeaveDaysCount === 1;

        return (
            <div className="annual-leave-card">
                <button
                    type="button"
                    className="leave-menu-btn"
                    onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
                        e.preventDefault();
                        e.stopPropagation();
                        selectedLeaveRecord.current = props;
                        openedFromButton.current = true;
                        contextMenuObj.current?.open(
                            e.pageY,
                            e.pageX
                        );

                    }}
                >
                    ⋮
                </button>

                <span
                    className={`annual-leave-badge ${props.StatusBadgeClass}`}
                >
                    <span
                        className={`e-icons ${props.Status === 'approved'
                            ? 'e-check'
                            : 'e-clock'
                            }`}
                    />

                    {!isSingleDay && (
                        <span className="status-label">
                            {props.StatusLabel}
                        </span>
                    )}
                </span>

                <div className="annual-leave-duration">
                    {isSingleDay
                        ? '1 day'
                        : `${props.LeaveDaysCount} days`}
                </div>
            </div>
        );
    };

    const resourceHeaderTemplate = (props: any): JSX.Element => {
        const totalLeaveDays =
            getTotalLeaveDaysForEmployee(props.resourceData.EmployeeName);

        const isMobile = window.innerWidth <= 768;

        return (
            <div className="template-wrap">
                <div>{props.resourceData.EmployeeName}</div>

                {isMobile ? (
                    <div className="leave-total-mobile">
                        {totalLeaveDays} day{totalLeaveDays !== 1 ? 's' : ''}
                    </div>
                ) : (
                    <div>
                        {totalLeaveDays} day{totalLeaveDays !== 1 ? 's' : ''}
                    </div>
                )}
            </div>
        );
    };

    const headerIndentTemplate = (): JSX.Element => {
        const isMobile = window.innerWidth <= 768;

        return (
            <div className="template-wrap header-indent">
                <div>Employee</div>
                {!isMobile && <div>Total Leave</div>}
            </div>
        );
    };


    return (

        <div className='schedule-control-section'>
            <div className='col-lg-12 control-section'>
                <div className='control-wrapper'>
                    <ScheduleComponent
                        ref={scheduleObj}
                        width="100%"
                        height="650px"
                        currentView="TimelineMonth"
                        cssClass='annual-leave-scheduler'
                        popupOpen={onPopupOpen}
                        selectedDate={
                            new Date(
                                currentYear,
                                currentMonth,
                                8
                            )
                        }
                        timeScale={{ enable: false }}
                        readonly={true}
                        allowDragAndDrop={false}
                        allowResizing={false}
                        eventRendered={onEventRendered}
                        headerIndentTemplate={
                            headerIndentTemplate
                        }
                        resourceHeaderTemplate={
                            resourceHeaderTemplate
                        }
                        group={{
                            resources: ['Employees']
                        }}
                        eventSettings={{
                            dataSource: leaveData,
                            fields: {
                                subject: {
                                    name: 'Subject'
                                },
                                startTime: {
                                    name: 'StartTime'
                                },
                                endTime: {
                                    name: 'EndTime'
                                },
                                isAllDay: {
                                    name: 'IsAllDay'
                                },
                                resourceFields: 'EmployeeName'
                            }
                        }}
                    >
                        <ResourcesDirective>
                            <ResourceDirective
                                field="EmployeeName"
                                name="Employees"
                                dataSource={
                                    employeeResources
                                }
                                textField="EmployeeName"
                                idField="Id"
                                allowMultiple={false}
                            />
                        </ResourcesDirective>

                        <ViewsDirective>
                            <ViewDirective
                                option="TimelineMonth"
                                eventTemplate={
                                    eventTemplate
                                }
                            />
                        </ViewsDirective>

                        <Inject
                            services={[
                                TimelineMonth
                            ]}
                        />

                    </ScheduleComponent>

                    <ContextMenuComponent
                        ref={contextMenuObj}
                        target="body"
                        cssClass="annual-leave-context-menu"
                        beforeOpen={
                            onContextMenuBeforeOpen
                        }
                        select={
                            onContextMenuSelect
                        }
                        items={[
                            {
                                text: 'Approve Leave',
                                id: 'ApproveLeave',
                                iconCss: 'e-icons e-check'
                            },
                            {
                                text: 'Delete Leave',
                                id: 'DeleteLeave',
                                iconCss: 'e-icons e-trash'
                            }
                        ]}
                    />

                </div>
            </div>

            <div id="action-description">
                <p>
                    This demo showcases an Annual Leave Scheduling in the React Scheduler component with visual leave status tracking, employee leave summaries, timeline-based planning, and interactive leave management. Review employee availability and manage leave requests directly from the Scheduler.
                </p>
            </div>

            <div id="description">
                <p>
                    The Annual Leave Scheduling displays employee leave requests in a timeline month view with a refined visual design. Each leave event shows the leave status and duration, while color-coded indicators help quickly distinguish between pending and approved leave requests.
                </p>

                <p><b>Leave Status Tracking</b></p>
                <p>
                    Leave requests are displayed with visual status indicators. Pending leave requests are shown in orange, while approved leave requests are displayed in green, enabling quick identification of approval status across the organization.
                </p>

                <p><b>Employee Leave Summary</b></p>
                <p>
                    Employees are organized as resources with their total leave days displayed alongside their names. This summary provides quick visibility into leave utilization and helps managers plan team availability more effectively.
                </p>

                <p><b>Timeline Planning View</b></p>
                <p>
                    The Scheduler presents leave requests in a month-long timeline view, making it easy to identify overlapping absences, review employee availability, and plan workforce coverage across teams.
                </p>

                <p><b>Interactive Leave Management</b></p>
                <p>
                    Manage leave requests directly from the Scheduler using the context menu. Pending requests can be approved through the <b>Approve Leave</b> action, while existing leave requests can be removed using the <b>Delete Leave</b> option.
                </p>

                <p><b>Leave Duration Display</b></p>
                <p>
                    Each leave event displays the total duration in days, providing immediate visibility into the length of employee absences without requiring additional calculations.
                </p>

                <p>
                    Looking for the full React Scheduler component overview, features, pricing, and documentation? Visit our
                    <a href="https://www.syncfusion.com/scheduler-sdk/react-scheduler" target="_blank">React Scheduler</a> page.
                </p>
            </div>
        </div>
    );
};

export default AnnualLeaveScheduling;
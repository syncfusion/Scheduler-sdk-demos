import * as React from 'react';
import {
    ScheduleComponent,
    TimelineMonth,
    Inject,
    ViewsDirective,
    ViewDirective,
    EventRenderedArgs,
    ResourcesDirective,
    ResourceDirective
} from '@syncfusion/ej2-react-schedule';
import { ContextMenuComponent, MenuEventArgs } from '@syncfusion/ej2-react-navigations';
import { SampleBase } from '../common/sample-base';
import './annual-leave-scheduling.css';
import { PopupOpenEventArgs } from '@syncfusion/ej2-react-schedule';

export class AnnualLeaveScheduling extends SampleBase<{}, {}> {

    private scheduleObj: ScheduleComponent | null = null;
    private openedFromButton: boolean = false;
    private contextMenuObj: ContextMenuComponent | null = null;
    private selectedLeaveRecord: Record<string, any> | null = null;

    private statusMetaMap: Record<string, any> = {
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

    private leaveData: Record<string, any>[] = [];
    private employeeResources: Record<string, any>[] = [];
    private contentWrap: HTMLElement | null = null;

    constructor(props: {}) {
        super(props);

        const currentYear: number = new Date().getFullYear();
        const currentMonth: number = new Date().getMonth();

        const allEmployees = ['Ava Johnson', 'Daniel Martin', 'Sofia Patel', 'Sofi'];

        this.leaveData = [
            this.normalizeLeaveRecord({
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

            this.normalizeLeaveRecord({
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

            this.normalizeLeaveRecord({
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

            this.normalizeLeaveRecord({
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

            this.normalizeLeaveRecord({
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

            this.normalizeLeaveRecord({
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

            this.normalizeLeaveRecord({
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

            this.normalizeLeaveRecord({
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

            this.normalizeLeaveRecord({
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

            this.normalizeLeaveRecord({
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

            this.normalizeLeaveRecord({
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

            this.normalizeLeaveRecord({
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

            this.normalizeLeaveRecord({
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

            this.normalizeLeaveRecord({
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

            this.normalizeLeaveRecord({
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

            this.normalizeLeaveRecord({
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
        ];

        const totals: Record<string, number> = {};

        this.leaveData.forEach((e) => {
            totals[e.EmployeeName] =
                (totals[e.EmployeeName] || 0) + e.LeaveDaysCount;
        });

        this.employeeResources = allEmployees.map((empName) => ({
            Id: empName,
            EmployeeName: empName,
            LeaveTotalDisplay: totals[empName] || 0
        }));
    }

    private getStatusMeta(status: string): any {
        return this.statusMetaMap[(status || 'pending').toLowerCase()];
    }

    private getLeaveDayCount(start: Date, end: Date): number {
        const diff = Math.round(
            (new Date(end.getFullYear(), end.getMonth(), end.getDate()).getTime() -
                new Date(start.getFullYear(), start.getMonth(), start.getDate()).getTime()) /
            86400000
        );

        return diff + 1;
    }

    private getDateRangeText(start: Date, end: Date): string {
        const s = start.toLocaleDateString('en-US', {
            day: '2-digit',
            month: 'short'
        });

        const e = end.toLocaleDateString('en-US', {
            day: '2-digit',
            month: 'short'
        });

        return `${s} - ${e}`;
    }

    private normalizeLeaveRecord(record: Record<string, any>): Record<string, any> {

        const meta = this.getStatusMeta(record.Status);

        record.StatusLabel = meta.label;
        record.StatusBadgeClass = meta.badgeClass;

        // Ensure dates are parsed first
        record.StartTime = this.parseDate(record.StartTime);
        record.EndTime = this.parseDate(record.EndTime);

        record.LeaveDaysCount = this.getLeaveDayCount(
            record.StartTime,
            record.EndTime
        );
        record.LeaveDaysText =
            `${record.LeaveDaysCount} day${record.LeaveDaysCount > 1 ? 's' : ''}`;

        record.DateRangeText = this.getDateRangeText(
            record.StartTime,
            record.EndTime
        );

        return record;
    }

    private parseDate(value: any): Date {
        if (value instanceof Date) {
            return value;
        }
        const parsedDate = new Date(value);
        return isNaN(parsedDate.getTime()) ? new Date() : parsedDate;
    }

    private getTotalLeaveDaysForEmployee(employeeName: string): number {
        return this.leaveData
            .filter(record => record.EmployeeName === employeeName)
            .reduce((total, record) => total + (record.LeaveDaysCount || 0), 0);
    }

    private refreshSchedule(): void {
        this.scheduleObj?.refreshEvents();
    }

    private onEventRendered(args: EventRenderedArgs): void {

        const data: any = args.data;
        const meta = this.getStatusMeta(data.Status);

        args.element?.classList.add('annual-leave-event');
        args.element?.classList.add(meta.eventClass);
    }

    private updateLeaveStatus(record: any, status: string): void {

        const target = this.leaveData.find((e) => e.Id === record.Id);

        if (!target) {
            return;
        }

        target.Status = status;

        this.normalizeLeaveRecord(target);

        this.scheduleObj!.eventSettings.dataSource = [
            ...this.leaveData
        ];

        this.refreshSchedule();
    }

    private deleteLeaveRecord(record: any): void {

        this.leaveData = this.leaveData.filter(
            (e) => e.Id !== record.Id
        );

        this.scheduleObj!.eventSettings.dataSource = this.leaveData;
        this.refreshSchedule();
    }

    private handleScheduleScroll = (): void => {
        this.contextMenuObj?.close();
    };

    public componentDidMount(): void {
        this.contentWrap = this.scheduleObj?.element.querySelector(
            '.e-content-wrap'
        ) as HTMLElement;

        this.contentWrap?.addEventListener(
            'scroll',
            this.handleScheduleScroll
        );
    }

    public componentWillUnmount(): void {
        this.contentWrap?.removeEventListener(
            'scroll',
            this.handleScheduleScroll
        );
    }

    private onPopupOpen = (args: PopupOpenEventArgs): void => {
        if (
            args.type === 'QuickInfo' ||
            args.type === 'ViewEventInfo' ||
            args.type === 'Editor' ||
            args.type === 'EditEventInfo'
        ) {
            args.cancel = true;
        }
    };

    private onContextMenuBeforeOpen(args: any): void {

        if (!this.openedFromButton) {
            args.cancel = true;
            return;
        }

        this.openedFromButton = false;

        if (!this.selectedLeaveRecord) {
            args.cancel = true;
            return;
        }

        const status =
            this.selectedLeaveRecord.Status?.toLowerCase();

        if (status === 'pending') {

            this.contextMenuObj?.showItems(
                ['ApproveLeave'],
                true
            );

        } else {

            this.contextMenuObj?.hideItems(
                ['ApproveLeave'],
                true
            );
        }
    }

    private onContextMenuSelect(args: MenuEventArgs): void {

        if (!this.selectedLeaveRecord) {
            return;
        }

        const id = (args.item as any).id;

        switch (id) {

            case 'ApproveLeave':
                this.updateLeaveStatus(
                    this.selectedLeaveRecord,
                    'approved'
                );
                break;

            case 'DeleteLeave':
                this.deleteLeaveRecord(
                    this.selectedLeaveRecord
                );
                break;
        }

        this.selectedLeaveRecord = null;
        this.openedFromButton = false;
        this.contextMenuObj?.close();
    }

    private eventTemplate = (props: any): JSX.Element => {

        const isSingleDay = props.LeaveDaysCount === 1;

        return (
            <div className="annual-leave-card">

                <button
                    type="button"
                    className="leave-menu-btn"
                    onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();

                        this.selectedLeaveRecord = props;
                        this.openedFromButton = true;

                        (this.contextMenuObj as any)?.open(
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

    private resourceHeaderTemplate = (props: any): JSX.Element => {
        const totalLeaveDays =
            this.getTotalLeaveDaysForEmployee(props.resourceData.EmployeeName);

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
    private headerIndentTemplate = (): JSX.Element => {
        const isMobile = window.innerWidth <= 768;

        return (
            <div className="template-wrap header-indent">
                <div>Employee</div>
                {!isMobile && <div>Total Leave</div>}
            </div>
        );
    };


    public render() {
        return (

            <div className='schedule-control-section'>
                <div className='col-lg-12 control-section'>
                    <div className='control-wrapper'>

                        <ScheduleComponent
                            ref={(s) => (this.scheduleObj = s)}
                            width="100%"
                            height="650px"
                            cssClass='annual-leave-scheduler'
                            selectedDate={
                                new Date(
                                    new Date().getFullYear(),
                                    new Date().getMonth(),
                                    8
                                )
                            }
                            currentView="TimelineMonth"
                            timeScale={{ enable: false }}
                            readonly={true}
                            popupOpen={this.onPopupOpen}
                            allowDragAndDrop={false}
                            allowResizing={false}
                            headerIndentTemplate={this.headerIndentTemplate}
                            resourceHeaderTemplate={this.resourceHeaderTemplate}
                            eventRendered={this.onEventRendered.bind(this)}
                            group={{ resources: ['Employees'] }}
                            eventSettings={{
                                dataSource: this.leaveData,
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
                                }
                            }}
                        >

                            <ResourcesDirective>
                                <ResourceDirective
                                    field="EmployeeName"
                                    name="Employees"
                                    dataSource={this.employeeResources}
                                    textField="EmployeeName"
                                    idField="Id"
                                    allowMultiple={false}
                                />
                            </ResourcesDirective>

                            <ViewsDirective>
                                <ViewDirective
                                    option="TimelineMonth"
                                    eventTemplate={this.eventTemplate}
                                />
                            </ViewsDirective>

                            <Inject services={[TimelineMonth]} />
                        </ScheduleComponent>

                        <ContextMenuComponent
                            ref={(menu) => (this.contextMenuObj = menu)}
                            target="body"
                            cssClass="annual-leave-context-menu"
                            beforeOpen={this.onContextMenuBeforeOpen.bind(this)}
                            select={this.onContextMenuSelect.bind(this)}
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
    }
}
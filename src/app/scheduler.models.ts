export interface SchedulerEvent {
  id: string;
  title: string;
  start: Date;
  end: Date;
  color?: string;
}

export interface ResourceRow {
  id: string;
  name: string;
  events: SchedulerEvent[];
}

export interface DayCell {
  date: Date;
  label: string;
  key: string;
}

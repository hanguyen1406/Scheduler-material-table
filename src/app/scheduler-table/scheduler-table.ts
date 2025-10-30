import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { DragDropModule, CdkDragEnd } from '@angular/cdk/drag-drop';

import { SchedulerEvent, ResourceRow, DayCell } from '../scheduler.models';
import { addDays, fmtKey, fmtLabel, startOfDay, daysBetweenInclusive } from '../scheduler-date.utils';

@Component({
  selector: 'app-scheduler-table',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatMenuModule, MatButtonModule, DragDropModule],
  templateUrl: './scheduler-table.html',
  styleUrls: ['./scheduler-table.scss']
})
export class SchedulerTableComponent {
  firstDay = signal(startOfDay(new Date()));
  visibleDays = signal(7);

  rows = signal<ResourceRow[]>([
    {
      id: 'r1', name: 'Lớp A',
      events: [
        { id: 'e1', title: 'Haiku 1', start: addDays(new Date(), 0), end: addDays(new Date(), 1), color: '#C8E6C9' },
        { id: 'e2', title: 'Haiku 2', start: addDays(new Date(), 3), end: addDays(new Date(), 4), color: '#BBDEFB' },
      ]
    },
    {
      id: 'r2', name: 'Lớp B',
      events: [
        { id: 'e3', title: 'Workshop', start: addDays(new Date(), 2), end: addDays(new Date(), 2), color: '#FFE0B2' },
      ]
    }
  ]);

  days = computed<DayCell[]>(() => {
    const a: DayCell[] = [];
    for (let i = 0; i < this.visibleDays(); i++) {
      const date = addDays(this.firstDay(), i);
      a.push({ date, label: fmtLabel(date), key: fmtKey(date) });
    }
    return a;
  });

  displayedColumns = computed(() => ['resource', ...this.days().map(d => d.key)]);

  shiftDays(by: number) {
    this.firstDay.set(addDays(this.firstDay(), by));
  }

  growDays(by: number) {
    this.visibleDays.set(Math.max(1, Math.min(31, this.visibleDays() + by)));
  }

  eventsForCell(row: ResourceRow, day: DayCell) {
    return row.events.filter(e => fmtKey(startOfDay(e.start)) === day.key);
  }

  colSpanFor(ev: SchedulerEvent, day: DayCell): number {
    const lastVisible = addDays(this.firstDay(), this.visibleDays() - 1);
    const clampStart = ev.start < this.firstDay() ? this.firstDay() : ev.start;
    const clampEnd = ev.end > lastVisible ? lastVisible : ev.end;
    return daysBetweenInclusive(clampStart, clampEnd);
  }

  onDragEnded(row: ResourceRow, ev: SchedulerEvent, _: number, e: CdkDragEnd) {
    const el = e.source.element.nativeElement as HTMLElement;
    const dayWidth = el.parentElement?.getBoundingClientRect().width || 1;
    const shift = Math.round(e.distance.x / dayWidth);
    if (!shift) return;

    const span = daysBetweenInclusive(ev.start, ev.end) - 1;
    const newStart = addDays(startOfDay(ev.start), shift);
    const newEnd = addDays(newStart, span);
    this.update(row.id, ev.id, { start: newStart, end: newEnd });
  }

  update(rowId: string, evId: string, patch: Partial<SchedulerEvent>) {
    this.rows.update(list => list.map(r =>
      r.id !== rowId ? r : ({ ...r, events: r.events.map(e => e.id === evId ? { ...e, ...patch } : e) })
    ));
  }
}

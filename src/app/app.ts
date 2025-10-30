import { Component } from '@angular/core';
import { SchedulerTableComponent } from './scheduler-table/scheduler-table';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [SchedulerTableComponent],
  template: `
    <div style="padding:16px">
      <h2>Angular Scheduler Demo</h2>
      <app-scheduler-table></app-scheduler-table>
    </div>
  `
})
export class App {}

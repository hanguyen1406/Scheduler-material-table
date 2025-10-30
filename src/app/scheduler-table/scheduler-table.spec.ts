import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SchedulerTable } from './scheduler-table';

describe('SchedulerTable', () => {
  let component: SchedulerTable;
  let fixture: ComponentFixture<SchedulerTable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SchedulerTable]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SchedulerTable);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

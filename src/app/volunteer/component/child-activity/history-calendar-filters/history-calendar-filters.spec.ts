import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HistoryCalendarFilters } from './history-calendar-filters';

describe('HistoryCalendarFilters', () => {
  let component: HistoryCalendarFilters;
  let fixture: ComponentFixture<HistoryCalendarFilters>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HistoryCalendarFilters],
    }).compileComponents();

    fixture = TestBed.createComponent(HistoryCalendarFilters);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('assignedChildren', []);
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

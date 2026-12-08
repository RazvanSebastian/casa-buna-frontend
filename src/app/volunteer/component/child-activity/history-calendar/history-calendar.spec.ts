import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HistoryCalendar } from './history-calendar';

describe('HistoryCalendar', () => {
  let component: HistoryCalendar;
  let fixture: ComponentFixture<HistoryCalendar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HistoryCalendar],
    }).compileComponents();

    fixture = TestBed.createComponent(HistoryCalendar);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('history', { activities: [], totalAccumulatedPoints: 0 });
    fixture.componentRef.setInput('month', 1);
    fixture.componentRef.setInput('year', 2025);
    fixture.componentRef.setInput('availableActivities', []);
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

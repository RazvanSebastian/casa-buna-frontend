import { Component, input, output } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { UserDetailsModel } from '../../../../global/model/user.model';

export interface HistoryCalendarFiltersChange {
  childId: number;
  month: number;
  year: number;
}

@Component({
  imports: [MatFormFieldModule, MatSelectModule],
  selector: 'app-history-calendar-filters',
  styleUrl: './history-calendar-filters.scss',
  templateUrl: './history-calendar-filters.html',
})
export class HistoryCalendarFilters {
  readonly assignedChildren = input.required<UserDetailsModel[] | null>();

  protected readonly filtersChange = output<HistoryCalendarFiltersChange>();

  protected readonly months = [
    { value: 1, label: 'Ianuarie' },
    { value: 2, label: 'Februarie' },
    { value: 3, label: 'Martie' },
    { value: 4, label: 'Aprilie' },
    { value: 5, label: 'Mai' },
    { value: 6, label: 'Iunie' },
    { value: 7, label: 'Iulie' },
    { value: 8, label: 'August' },
    { value: 9, label: 'Septembrie' },
    { value: 10, label: 'Octombrie' },
    { value: 11, label: 'Noiembrie' },
    { value: 12, label: 'Decembrie' },
  ];

  private readonly currentYear = new Date().getFullYear();
  protected readonly years = Array.from({ length: 11 }, (_, index) => this.currentYear - index);

  protected selectedChildId: number | null = null;
  protected selectedMonth = new Date().getMonth() + 1;
  protected selectedYear = this.currentYear;

  protected onChildSelectionChange(childId: number): void {
    this.selectedChildId = childId;
    this.emitFilters();
  }

  protected onMonthSelectionChange(month: number): void {
    this.selectedMonth = month;
    this.emitFilters();
  }

  protected onYearSelectionChange(year: number): void {
    this.selectedYear = year;
    this.emitFilters();
  }

  private emitFilters(): void {
    if (this.selectedChildId === null) {
      return;
    }

    this.filtersChange.emit({
      childId: this.selectedChildId,
      month: this.selectedMonth,
      year: this.selectedYear,
    });
  }
}

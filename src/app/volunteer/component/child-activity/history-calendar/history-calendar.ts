import { DatePipe } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { ActivityTypeResponse } from '../../../../global/model/volunteer-activitiy-tpe.model';
import {
  ChildActivityHistoryResponse,
  ChildActivityResponse,
} from '../../../../global/model/volunteer-child-activity.model';

interface CalendarDay {
  key: string;
  date: Date;
  dayNumber: number;
  isInSelectedMonth: boolean;
  activities: ChildActivityResponse[];
}

@Component({
  imports: [DatePipe, MatButtonModule, MatIconModule, MatTableModule],
  selector: 'app-history-calendar',
  styleUrl: './history-calendar.scss',
  templateUrl: './history-calendar.html',
})
export class HistoryCalendar {
  readonly history = input.required<ChildActivityHistoryResponse>();
  readonly month = input.required<number>();
  readonly year = input.required<number>();
  readonly availableActivities = input.required<ActivityTypeResponse[] | null>();
  protected readonly createActivity = output<Date>();
  protected readonly cancelActivity = output<number>();

  protected readonly weekdays = [
    { key: 'monday', label: 'Luni', index: 0 },
    { key: 'tuesday', label: 'Marti', index: 1 },
    { key: 'wednesday', label: 'Miercuri', index: 2 },
    { key: 'thursday', label: 'Joi', index: 3 },
    { key: 'friday', label: 'Vineri', index: 4 },
    { key: 'saturday', label: 'Sambata', index: 5 },
    { key: 'sunday', label: 'Duminica', index: 6 },
  ] as const;
  protected readonly displayedColumns = this.weekdays.map(({ key }) => key);

  protected get calendarWeeks(): CalendarDay[][] {
    const firstDayOfMonth = new Date(this.year(), this.month() - 1, 1);
    const firstWeekdayOffset = (firstDayOfMonth.getDay() + 6) % 7;
    const daysInMonth = new Date(this.year(), this.month(), 0).getDate();
    const weekCount = Math.ceil((firstWeekdayOffset + daysInMonth) / 7);
    const activitiesByDate = new Map<string, ChildActivityResponse[]>();

    for (const activity of this.history().activities) {
      const completedAt = new Date(activity.completedAt);
      if (Number.isNaN(completedAt.getTime())) {
        continue;
      }

      const key = this.dateKey(completedAt);
      const activities = activitiesByDate.get(key) ?? [];
      activities.push(activity);
      activitiesByDate.set(key, activities);
    }

    return Array.from({ length: weekCount }, (_, weekIndex) =>
      Array.from({ length: 7 }, (_, weekdayIndex) => {
        const date = new Date(
          this.year(),
          this.month() - 1,
          1 - firstWeekdayOffset + weekIndex * 7 + weekdayIndex,
        );
        const key = this.dateKey(date);

        return {
          key,
          date,
          dayNumber: date.getDate(),
          isInSelectedMonth: date.getMonth() === this.month() - 1,
          activities: activitiesByDate.get(key) ?? [],
        };
      }),
    );
  }

  private dateKey(date: Date): string {
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    return `${date.getFullYear()}-${month}-${day}`;
  }
}

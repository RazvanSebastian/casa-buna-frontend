import { DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { ActivityTypeResponse } from '../../../../global/model/volunteer-activitiy-tpe.model';

export interface CreateChildActivityDialogResult {
  activityTypeId: number;
  notes: string;
}

export interface CreateChildActivityDialogData {
  completedAt: Date;
  availableActivities: ActivityTypeResponse[];
}

@Component({
  imports: [
    DatePipe,
    MatButtonModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    ReactiveFormsModule,
  ],
  selector: 'app-create-child-activity-dialog',
  templateUrl: './create-child-activity-dialog.html',
})
export class CreateChildActivityDialog {
  private readonly dialogRef = inject(
    MatDialogRef<CreateChildActivityDialog, CreateChildActivityDialogResult>,
  );
  protected readonly data = inject<CreateChildActivityDialogData>(MAT_DIALOG_DATA);

  protected readonly form = new FormGroup({
    activityTypeId: new FormControl<number | null>(null, Validators.required),
    notes: new FormControl('', { nonNullable: true }),
  });

  protected onSubmit(): void {
    const activityTypeId = this.form.controls.activityTypeId.value;
    if (activityTypeId === null) {
      return;
    }

    this.dialogRef.close({
      activityTypeId,
      notes: this.form.controls.notes.value.trim(),
    });
  }

  protected onCancel(): void {
    this.dialogRef.close();
  }
}

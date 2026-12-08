import { ComponentFixture, TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Store } from '@ngxs/store';
import { of } from 'rxjs';
import { ChildActivity } from './child-activity';

describe('ChildActivity', () => {
  let component: ChildActivity;
  let fixture: ComponentFixture<ChildActivity>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChildActivity],
      providers: [
        {
          provide: Store,
          useValue: {
            selectSignal: () => signal(null),
            dispatch: () => {},
          },
        },
        {
          provide: MatDialog,
          useValue: { open: () => ({ afterClosed: () => of(undefined) }) },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ChildActivity);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

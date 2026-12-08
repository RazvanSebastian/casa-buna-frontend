import { ComponentFixture, TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { Store } from '@ngxs/store';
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

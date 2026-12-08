import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ChildActivity } from './child-activity';

describe('ChildActivity', () => {
  let component: ChildActivity;
  let fixture: ComponentFixture<ChildActivity>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChildActivity],
    }).compileComponents();

    fixture = TestBed.createComponent(ChildActivity);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

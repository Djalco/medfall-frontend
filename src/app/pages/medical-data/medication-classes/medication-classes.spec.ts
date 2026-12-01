import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MedicationClasses } from './medication-classes';

describe('MedicationClasses', () => {
  let component: MedicationClasses;
  let fixture: ComponentFixture<MedicationClasses>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MedicationClasses],
    }).compileComponents();

    fixture = TestBed.createComponent(MedicationClasses);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

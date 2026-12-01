import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RiskEffects } from './risk-effects';

describe('RiskEffects', () => {
  let component: RiskEffects;
  let fixture: ComponentFixture<RiskEffects>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RiskEffects],
    }).compileComponents();

    fixture = TestBed.createComponent(RiskEffects);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Pathologies } from './pathologies';

describe('Pathologies', () => {
  let component: Pathologies;
  let fixture: ComponentFixture<Pathologies>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Pathologies],
    }).compileComponents();

    fixture = TestBed.createComponent(Pathologies);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

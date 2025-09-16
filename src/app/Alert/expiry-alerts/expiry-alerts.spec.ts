import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExpiryAlerts } from './expiry-alerts';

describe('ExpiryAlerts', () => {
  let component: ExpiryAlerts;
  let fixture: ComponentFixture<ExpiryAlerts>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExpiryAlerts]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExpiryAlerts);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

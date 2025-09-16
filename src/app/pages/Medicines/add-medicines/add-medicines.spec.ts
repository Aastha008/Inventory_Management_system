import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddMedicines } from './add-medicines';

describe('AddMedicines', () => {
  let component: AddMedicines;
  let fixture: ComponentFixture<AddMedicines>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddMedicines]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddMedicines);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

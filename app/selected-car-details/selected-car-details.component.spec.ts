import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SelectedCarDetailsComponent } from './selected-car-details.component';

describe('SelectedCarDetailsComponent', () => {
  let component: SelectedCarDetailsComponent;
  let fixture: ComponentFixture<SelectedCarDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SelectedCarDetailsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SelectedCarDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

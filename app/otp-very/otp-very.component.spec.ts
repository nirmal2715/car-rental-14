import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OtpVeryComponent } from './otp-very.component';

describe('OtpVeryComponent', () => {
  let component: OtpVeryComponent;
  let fixture: ComponentFixture<OtpVeryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OtpVeryComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OtpVeryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

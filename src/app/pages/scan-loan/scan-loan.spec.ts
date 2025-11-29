import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ScanLoan } from './scan-loan';

describe('ScanLoan', () => {
  let component: ScanLoan;
  let fixture: ComponentFixture<ScanLoan>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ScanLoan]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ScanLoan);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

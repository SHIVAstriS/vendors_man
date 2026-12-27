import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HostelManagement } from './hostel-management';

describe('HostelManagement', () => {
  let component: HostelManagement;
  let fixture: ComponentFixture<HostelManagement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HostelManagement],
    }).compileComponents();

    fixture = TestBed.createComponent(HostelManagement);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

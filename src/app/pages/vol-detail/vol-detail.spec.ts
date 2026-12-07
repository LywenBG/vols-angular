import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VolDetail } from './vol-detail';

describe('VolDetail', () => {
  let component: VolDetail;
  let fixture: ComponentFixture<VolDetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VolDetail],
    }).compileComponents();

    fixture = TestBed.createComponent(VolDetail);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

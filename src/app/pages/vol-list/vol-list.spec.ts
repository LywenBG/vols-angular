import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VolList } from './vol-list';

describe('VolList', () => {
  let component: VolList;
  let fixture: ComponentFixture<VolList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VolList],
    }).compileComponents();

    fixture = TestBed.createComponent(VolList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

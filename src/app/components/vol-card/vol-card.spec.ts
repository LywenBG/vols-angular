import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VolCard } from './vol-card';

describe('VolCard', () => {
  let component: VolCard;
  let fixture: ComponentFixture<VolCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VolCard],
    }).compileComponents();

    fixture = TestBed.createComponent(VolCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

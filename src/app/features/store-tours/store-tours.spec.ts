import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StoreTours } from './store-tours';

describe('StoreTours', () => {
  let component: StoreTours;
  let fixture: ComponentFixture<StoreTours>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StoreTours]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StoreTours);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PestControl } from './pest-control';

describe('PestControl', () => {
  let component: PestControl;
  let fixture: ComponentFixture<PestControl>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PestControl]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PestControl);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

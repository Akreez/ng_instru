import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Instrument } from './instrument';

describe('Instrument', () => {
  let component: Instrument;
  let fixture: ComponentFixture<Instrument>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Instrument]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Instrument);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

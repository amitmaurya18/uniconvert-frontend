import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SplitPdf } from './split-pdf';

describe('SplitPdf', () => {
  let component: SplitPdf;
  let fixture: ComponentFixture<SplitPdf>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SplitPdf]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SplitPdf);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

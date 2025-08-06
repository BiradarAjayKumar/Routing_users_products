import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BckBtnComponent } from './bck-btn.component';

describe('BckBtnComponent', () => {
  let component: BckBtnComponent;
  let fixture: ComponentFixture<BckBtnComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BckBtnComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BckBtnComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

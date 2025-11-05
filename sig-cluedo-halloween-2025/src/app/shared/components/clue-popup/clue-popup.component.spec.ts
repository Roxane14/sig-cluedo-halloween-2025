import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CluePopupComponent } from './clue-popup.component';

describe('CluePopupComponent', () => {
  let component: CluePopupComponent;
  let fixture: ComponentFixture<CluePopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CluePopupComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CluePopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

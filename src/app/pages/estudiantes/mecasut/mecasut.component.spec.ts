import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MecasutComponent } from './mecasut.component';

describe('MecasutComponent', () => {
  let component: MecasutComponent;
  let fixture: ComponentFixture<MecasutComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MecasutComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MecasutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

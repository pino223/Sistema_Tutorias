import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AspectosPersonalesComponent } from './aspectos-personales.component';

describe('AspectosPersonalesComponent', () => {
  let component: AspectosPersonalesComponent;
  let fixture: ComponentFixture<AspectosPersonalesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AspectosPersonalesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AspectosPersonalesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

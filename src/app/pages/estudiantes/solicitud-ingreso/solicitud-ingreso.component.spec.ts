import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SolicitudIngresoComponent } from './solicitud-ingreso.component';

describe('SolicitudIngresoComponent', () => {
  let component: SolicitudIngresoComponent;
  let fixture: ComponentFixture<SolicitudIngresoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SolicitudIngresoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SolicitudIngresoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

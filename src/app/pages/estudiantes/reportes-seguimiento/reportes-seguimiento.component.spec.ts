import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportesSeguimientoComponent } from './reportes-seguimiento.component';

describe('ReportesSeguimientoComponent', () => {
  let component: ReportesSeguimientoComponent;
  let fixture: ComponentFixture<ReportesSeguimientoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReportesSeguimientoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReportesSeguimientoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

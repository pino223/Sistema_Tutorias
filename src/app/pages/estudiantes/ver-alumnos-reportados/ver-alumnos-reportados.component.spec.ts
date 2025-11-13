import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VerAlumnosReportadosComponent } from './ver-alumnos-reportados.component';

describe('VerAlumnosReportadosComponent', () => {
  let component: VerAlumnosReportadosComponent;
  let fixture: ComponentFixture<VerAlumnosReportadosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VerAlumnosReportadosComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VerAlumnosReportadosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InformeTutoriasGrupoComponent } from './informe-tutorias-grupo.component';

describe('InformeTutoriasGrupoComponent', () => {
  let component: InformeTutoriasGrupoComponent;
  let fixture: ComponentFixture<InformeTutoriasGrupoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InformeTutoriasGrupoComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InformeTutoriasGrupoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

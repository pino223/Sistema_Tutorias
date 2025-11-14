import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegistroTutoriasComponent } from './tutorias-individuales.component';

describe('RegistroTutoriasComponent', () => {
  let component: RegistroTutoriasComponent;
  let fixture: ComponentFixture<RegistroTutoriasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistroTutoriasComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegistroTutoriasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

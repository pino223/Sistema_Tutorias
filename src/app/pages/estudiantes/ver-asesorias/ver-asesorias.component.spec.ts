import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VerAsesoriasComponent } from './ver-asesorias.component';

describe('VerAsesoriasComponent', () => {
  let component: VerAsesoriasComponent;
  let fixture: ComponentFixture<VerAsesoriasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VerAsesoriasComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VerAsesoriasComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

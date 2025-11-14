import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EvaluacionTutorComponent } from './evaluacion-tutor.component';

describe('EvaluacionTutorComponent', () => {
  let component: EvaluacionTutorComponent;
  let fixture: ComponentFixture<EvaluacionTutorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EvaluacionTutorComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EvaluacionTutorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

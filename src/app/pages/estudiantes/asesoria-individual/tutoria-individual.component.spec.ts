import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TutoriaIndividualComponent } from './tutoria-individual.component';

describe('TutoriaIndividualComponent', () => {
  let component: TutoriaIndividualComponent;
  let fixture: ComponentFixture<TutoriaIndividualComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TutoriaIndividualComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TutoriaIndividualComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

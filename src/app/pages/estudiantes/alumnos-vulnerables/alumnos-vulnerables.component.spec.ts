import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AlumnosVulnerablesComponent } from './alumnos-vulnerables.component';

describe('AlumnosVulnerablesComponent', () => {
  let component: AlumnosVulnerablesComponent;
  let fixture: ComponentFixture<AlumnosVulnerablesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AlumnosVulnerablesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AlumnosVulnerablesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

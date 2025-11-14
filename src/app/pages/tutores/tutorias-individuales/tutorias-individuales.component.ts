import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TutoriasService } from '../../../tutorias.service';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-registro-tutorias',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './tutorias-individuales.html',
  styleUrls: ['./tutorias-individuales.component.scss']
})
export class RegistroTutoriasIndividualesComponent implements OnInit, OnDestroy {
  tutoriaForm: FormGroup;
  isEditing = false;
  private subscription: Subscription = new Subscription();

  constructor(
    private fb: FormBuilder,
    private tutoriasService: TutoriasService,
    private router: Router
  ) {
    this.tutoriaForm = this.fb.group({
      nivel: ['tsu'],
      grupo: ['tidsm5a'],
      numAlumnos: ['', [Validators.required, Validators.min(1)]],
      tema: ['', Validators.required],
      actividades: ['', Validators.required]
    });
  }

  ngOnInit() {
    // Suscribirse a cambios en la tutoría que se está editando
    this.subscription.add(
      this.tutoriasService.tutoriaEditando$.subscribe(tutoria => {
        if (tutoria) {
          this.isEditing = true;
          this.cargarDatosFormulario(tutoria);
        } else {
          this.isEditing = false;
          this.limpiarFormulario();
        }
      })
    );
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
    // Cancelar edición al salir del componente
    this.tutoriasService.cancelarEdicion();
  }

  cargarDatosFormulario(tutoria: any) {
    this.tutoriaForm.patchValue({
      numAlumnos: tutoria.alumnos,
      tema: tutoria.tema,
      actividades: tutoria.actividades
    });
  }

  limpiarFormulario() {
    this.tutoriaForm.reset({
      nivel: 'tsu',
      grupo: 'tidsm5a'
    });
  }

  guardar() {
    if (this.tutoriaForm.valid) {
      if (this.isEditing) {
        this.actualizarTutoria();
      } else {
        this.crearNuevaTutoria();
      }
      
      // Redirigir a consultas después de guardar
      this.router.navigate(['/app/estudiantes/consultas']);
    }
  }

  crearNuevaTutoria() {
    const nuevaTutoria = {
      fecha: new Date().toLocaleDateString(),
      alumnos: this.tutoriaForm.value.numAlumnos,
      tema: this.tutoriaForm.value.tema,
      actividades: this.tutoriaForm.value.actividades
    };

    this.tutoriasService.agregarTutoria(nuevaTutoria);
    this.limpiarFormulario();
  }

  actualizarTutoria() {
    const tutoriaActualizada = {
      fecha: new Date().toLocaleDateString(),
      alumnos: this.tutoriaForm.value.numAlumnos,
      tema: this.tutoriaForm.value.tema,
      actividades: this.tutoriaForm.value.actividades
    };

    this.tutoriasService.actualizarTutoria(tutoriaActualizada);
    this.isEditing = false;
    this.limpiarFormulario();
  }

  cancelarEdicion() {
    this.tutoriasService.cancelarEdicion();
    this.isEditing = false;
    this.limpiarFormulario();
    this.router.navigate(['/app/maestros/consultas-tutorias']);
  }
}
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';


@Component({
  selector: 'app-lista-estudiantes',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lista-estudiantes.component.html',
  styleUrl: './lista-estudiantes.component.scss'
})
export class ListaEstudiantesComponent {
  constructor(private router: Router) {}

  redirigir(ruta: string) {
    this.router.navigate([ruta]); // Redirige a la ruta especificada
  }

  redirigirAEvaluacionTutor() {
    this.redirigir('/app/estudiantes/evaluacion-tutor');
  }

  redirigirASolicitudIngreso() {
    this.redirigir('/app/estudiantes/solicitud-ingreso');
  }

  redirigirAAspectosPersonales() {
    this.redirigir('/app/estudiantes/aspectos-personales');
  }

  redirigirAAlumnosVulnerables() {
    this.redirigir('/app/estudiantes/alumnos-vulnerables');
  }

  redirigirAMecasut() {
    this.redirigir('/app/estudiantes/mecasut');
  }
}

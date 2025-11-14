import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { TutoriasService } from '../../../tutorias.service';


@Component({
  selector: 'app-consultas',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ver-tutorias-grupales.html',
  styleUrls: ['./ver-tutorias-grupales.scss']
})
export class ConsultasComponent {
  tutorias: any[] = [];

  constructor(
    private router: Router,
    private tutoriaService: TutoriasService
  ) {}

  ngOnInit() {
    // Suscribirse a los cambios en las tutorías
    this.tutoriaService.tutorias$.subscribe(tutorias => {
      this.tutorias = [...tutorias]; // Crear nueva referencia para detección de cambios
    });

    // Cargar tutorías existentes
    this.tutorias = this.tutoriaService.obtenerTutorias();
  }

  actualizarTutoria(tutoria: any): void {
    console.log('Actualizando tutoría:', tutoria);
    this.router.navigate(['/app/tutores/tutorias-grupales'], { state: { tutoria } });
  }
}

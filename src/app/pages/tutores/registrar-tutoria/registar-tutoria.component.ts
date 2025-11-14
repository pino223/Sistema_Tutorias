import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { PageContentComponent } from '../../../layouts/main-layout/components/page-content/page-content.component';

@Component({
  selector: 'app-tutorias-individuales',
  standalone: true,
  imports: [CommonModule, FormsModule, PageContentComponent],
  templateUrl: './registar-tutoria.component.html',
  styleUrls: []
})
export class RegistarTutoriaComponent implements OnInit {

  idEstudiante!: number;
  nombreEstudiante: string = '';
  listaReportes: any[] = [];
  cargando: boolean = false;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.idEstudiante = +params['id'];  // Simula que llega un ID por URL
      this.obtenerNombreEstudianteMock();
      this.obtenerReportesMock();
    });
  }

  // 🔹 SIMULACIÓN: Obtener el nombre del estudiante SIN API
  obtenerNombreEstudianteMock(): void {
    const nombresMock: Record<number, string> = {
      1: "Juan Pérez",
      2: "María Gómez",
      3: "Carlos Ramírez",
      4: "Estudiante Prueba"
    };

    this.nombreEstudiante = nombresMock[this.idEstudiante] || "Estudiante Desconocido";
  }

  // 🔹 SIMULACIÓN: Obtener lista de reportes SIN API
  obtenerReportesMock(): void {
    this.cargando = true;

    setTimeout(() => { // para simular carga
      this.listaReportes = [
        {
          id: 1,
          fecha: "2025-11-01",
          descripcion: "Tutoria sobre hábitos de estudio.",
          estatus: "Completado"
        },
        {
          id: 2,
          fecha: "2025-11-05",
          descripcion: "Revisión de avance académico.",
          estatus: "Pendiente"
        }
      ];
      this.cargando = false;
    }, 700);
  }

  // 🔹 Método para modificar el nombre SOLO visualmente
  actualizarNombre(nuevoNombre: string): void {
    this.nombreEstudiante = nuevoNombre;
  }
}

// asesorias.service.ts
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AsesoriasService {
  // Para asesorías individuales
  private asesoriasIndividualesSource = new BehaviorSubject<any[]>([]);
  asesoriasIndividuales$ = this.asesoriasIndividualesSource.asObservable();

  // Para asesorías grupales
  private asesoriasGrupalesSource = new BehaviorSubject<any[]>([]);
  asesoriasGrupales$ = this.asesoriasGrupalesSource.asObservable();

  constructor() {
    // Inicializar con algunos datos de ejemplo si es necesario
    this.inicializarDatosEjemplo();
  }

  // Métodos para asesorías individuales
  agregarAsesoriaIndividual(asesoria: any) {
    const nuevaAsesoria = {
      ...asesoria,
      nCanalizacion: this.generarNumeroCanalizacion(),
      fecha: new Date().toLocaleDateString('es-MX'),
      resultado: 'En proceso'
    };
    
    const asesoriasActuales = this.asesoriasIndividualesSource.value;
    this.asesoriasIndividualesSource.next([...asesoriasActuales, nuevaAsesoria]);
  }

  obtenerAsesoriasIndividuales() {
    return this.asesoriasIndividualesSource.value;
  }

  // Métodos para asesorías grupales
  agregarAsesoriaGrupal(asesoria: any) {
    const nuevaAsesoria = {
      ...asesoria,
      nCanalizacion: this.generarNumeroCanalizacion(),
      fecha: new Date().toLocaleDateString('es-MX'),
      resultado: 'En proceso'
    };
    
    const asesoriasActuales = this.asesoriasGrupalesSource.value;
    this.asesoriasGrupalesSource.next([...asesoriasActuales, nuevaAsesoria]);
  }

  obtenerAsesoriasGrupales() {
    return this.asesoriasGrupalesSource.value;
  }

  // Método para generar número de canalización único
  private generarNumeroCanalizacion(): number {
    return Math.floor(Math.random() * 1000) + 1;
  }

  // Inicializar con datos de ejemplo
  private inicializarDatosEjemplo() {
    const asesoriasGrupalesEjemplo = [
      {
        nCanalizacion: 101,
        grupo: 'TIDSMA',
        fecha: '15/10/2023',
        asesoria: 'Programación Orientada a Objetos',
        profesor: 'Dra. Laura Amavizca',
        resultado: 'En proceso'
      },
      {
        nCanalizacion: 102,
        grupo: 'TIDSMB',
        fecha: '16/10/2023',
        asesoria: 'Bases de Datos',
        profesor: 'Mtra. Jose Luis Robles',
        resultado: 'Completado'
      }
    ];

    const asesoriasIndividualesEjemplo = [
      {
        nCanalizacion: 201,
        fecha: '17/10/2023',
        alumno: 'Lucia Gabriela Leyva Alvarez',
        asesoria: 'Redes',
        profesor: 'Mtro. Miguel',
        resultado: 'Pendiente'
      }
    ];

    this.asesoriasGrupalesSource.next(asesoriasGrupalesEjemplo);
    this.asesoriasIndividualesSource.next(asesoriasIndividualesEjemplo);
  }
}
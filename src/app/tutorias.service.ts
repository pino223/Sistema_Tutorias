import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TutoriasService {
  private tutoriasSource = new BehaviorSubject<any[]>([]);
  private tutoriaEditandoSource = new BehaviorSubject<any>(null);
  
  tutorias$ = this.tutoriasSource.asObservable();
  tutoriaEditando$ = this.tutoriaEditandoSource.asObservable();

  constructor() { 
    // Inicializar con datos de ejemplo
    const datosIniciales = [
      {
        fecha: '24/8/2025',
        alumnos: 20,
        tema: 'Asesoría en Redes',
        actividades: 'Asesoría en tema de redes'
      }
    ];
    this.tutoriasSource.next(datosIniciales);
  }

  agregarTutoria(tutoria: any) {
    const tutoriasActuales = this.tutoriasSource.value;
    this.tutoriasSource.next([...tutoriasActuales, tutoria]);
  }

  actualizarTutoria(tutoriaActualizada: any) {
    const tutoriasActuales = this.tutoriasSource.value;
    const tutoriaEditando = this.tutoriaEditandoSource.value;
    
    const index = tutoriasActuales.findIndex(t => 
      t.fecha === tutoriaEditando.fecha && 
      t.tema === tutoriaEditando.tema
    );
    
    if (index !== -1) {
      tutoriasActuales[index] = { ...tutoriaActualizada };
      this.tutoriasSource.next([...tutoriasActuales]);
    }
    
    this.tutoriaEditandoSource.next(null);
  }

  setTutoriaEditando(tutoria: any) {
    this.tutoriaEditandoSource.next(tutoria);
  }

  cancelarEdicion() {
    this.tutoriaEditandoSource.next(null);
  }

  obtenerTutorias() {
    return this.tutoriasSource.value;
  }
}
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Alumno {
  nombre: string;
  causa: boolean;
  clave: string;
  notaBaja: string;
}

interface PeriodoReprobacion {
  numAlumnos: number;
  porcentaje: string;
  causas: string;
}

@Component({
  selector: 'app-informe-tutorias-grupo',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './informe-tutorias-grupo.component.html',
  styleUrl: './informe-tutorias-grupo.component.scss'
})
export class InformeTutoriasGrupoComponent {
  nivelEducativo = {
    licenciados: false,
    tecnicos: true
  };

  grupo = {
    licenciados: false,
    tecnicos: true
  };

  datosAlumnos = {
    inicio: 20,
    periodo1: 10,
    periodo2: 10,
    bajasMedio: '0%',
    bajasFinal: '0%'
  };

  reprobacion = {
    periodo1: {
      numAlumnos: 0,
      porcentaje: '0%',
      causas: 'PERSPECTIVA DEL ESTUDIANTE'
    },
    periodo2: {
      numAlumnos: 0,
      porcentaje: '0%',
      causas: 'PERSPECTIVA DEL ESTUDIANTE'
    }
  };

  alumnos: Alumno[] = [
    { nombre: 'NOBEBITO CARRILLO LEVVA', causa: false, clave: '', notaBaja: '' },
    { nombre: 'NOBEBITO CARRILLO LEVVA', causa: false, clave: '', notaBaja: '' },
    { nombre: 'NOBEBITO CARRILLO LEVVA', causa: false, clave: '', notaBaja: '' },
    { nombre: 'NOBEBITO CARRILLO LEVVA', causa: false, clave: '', notaBaja: '' },
    { nombre: 'NOBEBITO CARRILLO LEVVA', causa: false, clave: '', notaBaja: '' },
    { nombre: 'NOBEBITO CARRILLO LEVVA', causa: false, clave: '', notaBaja: '' }
  ];

  observaciones = '';

  // Función para calcular el porcentaje de reprobación
  calcularPorcentajeReprobacion(periodo: 'periodo1' | 'periodo2') {
    const totalAlumnos = this.datosAlumnos.inicio;
    const reprobados = this.reprobacion[periodo].numAlumnos;

    if (totalAlumnos > 0) {
      const porcentaje = (reprobados / totalAlumnos) * 100;
      this.reprobacion[periodo].porcentaje = `${porcentaje.toFixed(2)}%`;
    } else {
      this.reprobacion[periodo].porcentaje = '0%';
    }
  }

  // Función para calcular el porcentaje de bajas
  calcularPorcentajeBajas() {
    const totalAlumnos = this.datosAlumnos.inicio;

    if (totalAlumnos > 0) {
      const bajasMedio = ((this.datosAlumnos.inicio - this.datosAlumnos.periodo1) / totalAlumnos) * 100;
      const bajasFinal = ((this.datosAlumnos.inicio - this.datosAlumnos.periodo2) / totalAlumnos) * 100;

      this.datosAlumnos.bajasMedio = `${bajasMedio.toFixed(2)}%`;
      this.datosAlumnos.bajasFinal = `${bajasFinal.toFixed(2)}%`;
    } else {
      this.datosAlumnos.bajasMedio = '0%';
      this.datosAlumnos.bajasFinal = '0%';
    }
  }

  // Actualizar reprobación y porcentajes
  actualizarReprobacion(periodo: 'periodo1' | 'periodo2', event: Event) {
    const input = event.target as HTMLInputElement;
    const numAlumnos = parseInt(input.value, 10);
    this.reprobacion[periodo].numAlumnos = isNaN(numAlumnos) ? 0 : numAlumnos;
    this.calcularPorcentajeReprobacion(periodo);
  }

  // Actualizar datos de alumnos y porcentajes de bajas
  actualizarDatosAlumnos(campo: keyof typeof this.datosAlumnos, event: Event) {
    const input = event.target as HTMLInputElement;
    const valor = parseInt(input.value, 10);
    if (campo === 'inicio' || campo === 'periodo1' || campo === 'periodo2') {
      (this.datosAlumnos as any)[campo] = isNaN(valor) ? 0 : valor;
      this.calcularPorcentajeBajas();
    }
  }

  agregarAlumno() {
    this.alumnos.push({ nombre: '', causa: false, clave: '', notaBaja: '' });
  }

  eliminarAlumno(index: number) {
    if (confirm('¿Está seguro de eliminar este alumno?')) {
      this.alumnos.splice(index, 1);
    }
  }

  guardarInforme() {
    console.log('Informe guardado:', {
        nivelEducativo: this.nivelEducativo,
        grupo: this.grupo,
        datosAlumnos: this.datosAlumnos,
        reprobacion: this.reprobacion,
        alumnos: this.alumnos,
        observaciones: this.observaciones
    });

    // Mostrar mensaje de confirmación
    alert('El informe se ha guardado correctamente.');
}
}

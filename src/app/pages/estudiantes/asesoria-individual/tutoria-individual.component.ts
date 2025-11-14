// tutoria-individual.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AsesoriasService } from '../../../asesorias.service';

@Component({
  selector: 'app-tutoria-individual',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './tutoria-individual.component.html',
  styleUrl: './tutoria-individual.component.scss'
})
export class TutoriaIndividualComponent {
  formAsesoria: FormGroup;
  resumen: any = {};

  profesores = ['Dra. Laura Amavizca', 'Mtra. Jose Luis Robles', 'Mtro. Miguel'];
  asesorias = ['Programación Orientada a Objetos', 'Bases de Datos', 'Redes', 'Asesoria Psicológica'];
  grupos = ['TIDSMA', 'TIDSMB', 'TIDSMC'];
  nivelesEducativos = ['Tecnico Superior Universitario', 'Ingeniería'];
  alumnos = ['Lucia Gabriela Leyva Alvarez', 'María López', 'Carlos Sánchez'];

  constructor(
    private fb: FormBuilder,
    private asesoriasService: AsesoriasService
  ) {
    this.formAsesoria = this.fb.group({
      profesor: ['', Validators.required],
      asesoria: ['', Validators.required],
      alumno: ['', Validators.required],
      grupo: ['', Validators.required],
      nivelEducativo: ['', Validators.required],
      horaInicio: ['07:30', Validators.required],
      horaFin: ['08:20', Validators.required],
      dias: this.fb.group({
        lunes: [false],
        martes: [false],
        miercoles: [false],
        jueves: [false],
        viernes: [false],
        sabado: [false],
      })
    });

    this.formAsesoria.valueChanges.subscribe(() => {
      this.actualizarResumen();
    });

    this.actualizarResumen();
  }

  actualizarResumen() {
    const valores = this.formAsesoria.value;

    const diasSeleccionados = Object.entries(valores.dias)
      .filter(([_, v]) => v)
      .map(([k]) => k.charAt(0).toUpperCase() + k.slice(1));

    this.resumen = {
      profesor: valores.profesor || 'Ninguno seleccionado',
      alumno: valores.alumno || 'Ninguno seleccionado',
      nivelEducativo: valores.nivelEducativo || 'Ninguno seleccionado',
      asesoria: valores.asesoria || 'Ninguna seleccionada',
      grupo: valores.grupo || 'Ninguno seleccionado',
      horario: `${valores.horaInicio} - ${valores.horaFin}`,
      dias: diasSeleccionados.length ? diasSeleccionados.join(', ') : 'Ningún día seleccionado'
    };
  }

  guardarAsesoria() {
    if (this.formAsesoria.valid) {
      const asesoriaData = {
        profesor: this.formAsesoria.value.profesor,
        asesoria: this.formAsesoria.value.asesoria,
        alumno: this.formAsesoria.value.alumno,
        grupo: this.formAsesoria.value.grupo,
        nivelEducativo: this.formAsesoria.value.nivelEducativo,
        horaInicio: this.formAsesoria.value.horaInicio,
        horaFin: this.formAsesoria.value.horaFin,
        dias: this.resumen.dias
      };

      // Enviar al servicio
      this.asesoriasService.agregarAsesoriaIndividual(asesoriaData);
      
      console.log('Asesoría individual guardada:', asesoriaData);
      alert('Asesoría individual guardada con éxito ✅');
      this.limpiarFormulario();
    } else {
      alert('Por favor, complete todos los campos requeridos');
    }
  }

  limpiarFormulario() {
    this.formAsesoria.reset({
      profesor: '',
      alumno: '',
      nivelEducativo: '',
      asesoria: '',
      grupo: '',
      horaInicio: '07:30',
      horaFin: '08:20',
      dias: {
        lunes: false,
        martes: false,
        miercoles: false,
        jueves: false,
        viernes: false,
        sabado: false,
      }
    });
    this.actualizarResumen();
  }
}
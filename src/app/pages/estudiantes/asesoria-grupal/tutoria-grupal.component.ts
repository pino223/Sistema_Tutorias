// tutoriagrupal.component.ts
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AsesoriasService } from '../../../asesorias.service'; // Importa el servicio

@Component({
  selector: 'app-registro',
  templateUrl: './tutoria-grupal.component.html',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
})
export class tutoriagrupalComponent {
  formAsesoria: FormGroup;
  resumen: any = {};

  profesores = ['Dra. Laura Amavizca', 'Mtra. Jose Luis Robles', 'Mtro. Miguel'];
  asesorias = ['Programación Orientada a Objetos', 'Bases de Datos', 'Redes', 'Asesoria Psicológica'];
  grupos = ['TIDSMA', 'TIDSMB', 'TIDSMC'];

  constructor(private fb: FormBuilder, private asesoriasService: AsesoriasService) {
    this.formAsesoria = this.fb.group({
      profesor: [''],
      asesoria: [''],
      grupo: [''],
      horaInicio: ['07:30'],
      horaFin: ['08:20'],
      dias: this.fb.group({
        lunes: [false],
        martes: [false],
        miercoles: [false],
        jueves: [false],
        viernes: [false],
        sabado: [false],
      }),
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
      asesoria: valores.asesoria || 'Ninguna seleccionada',
      grupo: valores.grupo || 'Ninguno seleccionado',
      horario: `${valores.horaInicio} - ${valores.horaFin}`,
      dias: diasSeleccionados.length ? diasSeleccionados.join(', ') : 'Ningún día seleccionado',
    };
  }

  guardarAsesoria() {
    const asesoria = {
      ...this.formAsesoria.value,
      dias: this.resumen.dias,
      horario: this.resumen.horario,
    };

    // Guardar la asesoría en el servicio
    this.asesoriasService.agregarAsesoriaGrupal(asesoria);

    console.log('Asesoría guardada:', asesoria);
    alert('Asesoría guardada con éxito ✅');
    this.limpiarFormulario();
  }

  limpiarFormulario() {
    this.formAsesoria.reset({
      profesor: '',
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
      },
    });
    this.actualizarResumen();
  }
}

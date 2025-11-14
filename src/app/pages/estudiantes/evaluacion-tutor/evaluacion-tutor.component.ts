import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-evaluacion-tutor',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './evaluacion-tutor.component.html',
  styleUrl: './evaluacion-tutor.component.scss'
})
export class EvaluacionTutorComponent {
  opciones: string[] = ['N/A', '1', '2', '3', '4', '5'];
  comentarios: string = '';
  
  // Preguntas sobre el tutor
  preguntasTutor: string[] = [
    "Me enteré de los servicios académicos-administrativos y programas de apoyo al estudiante...",
    "El Tutor me informó y orientó sobre técnicas para mejorar mi aprendizaje.",
    "Las dudas sobre mi desarrollo humano expresadas en las sesiones de tutoría...",
    "El clima en el salón, propiciado por el Tutor, motivó la confianza...",
    "La información que proporcioné al Tutor durante las sesiones fue utilizada únicamente...",
    "El Tutor me canalizó a las instancias adecuadas cuando tuve algún problema...",
    "Mi Tutor asistió a las clases de Tutoría grupal marcadas en el horario.",
    "Considero que el desempeño de mi Tutor es satisfactorio.",
    "El Tutor promovió el auto-aprendizaje, la reflexión y discusión.",
    "El Tutor se mostró flexible, orientado a la negociación con el grupo."
  ];

  // Preguntas sobre el proceso tutorial
  preguntasProcesoTutorial: string[] = [
    "Asistí de manera regular y cumplí con la tutoría grupal.",
    "Aproveché el trabajo realizado en tutoría grupal, para encontrar nuevas perspectivas...",
    "Me he comprometido, gracias a la tutoría grupal, a participar activamente...",
    "Clarifiqué mis situaciones y decisiones personales-académicas...",
    "He mejorado significativamente en mi desempeño académico..."
  ];

  respuestasTutor: (string | null)[] = Array(this.preguntasTutor.length).fill(null);
  respuestasProceso: (string | null)[] = Array(this.preguntasProcesoTutorial.length).fill(null);

  seleccionarRespuestaTutor(index: number, opcion: string): void {
    this.respuestasTutor[index] = opcion;
  }

  seleccionarRespuestaProceso(index: number, opcion: string): void {
    this.respuestasProceso[index] = opcion;
  }

  enviarEvaluacion(): void {
    if (this.respuestasTutor.some(r => r === null) || this.respuestasProceso.some(r => r === null)) {
      alert('Por favor responda todas las preguntas antes de enviar');
      return;
    }

    console.log('Evaluación enviada:', {
      tutor: this.respuestasTutor,
      proceso: this.respuestasProceso,
      comentarios: this.comentarios
    });
    
    alert('Evaluación enviada correctamente');
  }
}

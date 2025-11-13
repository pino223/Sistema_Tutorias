import { Component } from "@angular/core"; 
import { PageContentComponent } from '../../../layouts/main-layout/components'; 
import { CommonModule } from "@angular/common"; 

@Component({ 
  selector: 'app-reportar-alumno', 
  standalone: true, 
  imports: [CommonModule, PageContentComponent] , 
  templateUrl: './reportes-seguimiento.component.html', 
}) 

export class ReportesSeguimientoComponent { 
  constructor() { } // Constructor del componente (puede usarse para inyecciones de servicios) 

  nombreEstudiante : string = ''; // Variable para almacenar el nombre del estudiante seleccionado 

  ngOnInit(): void { 
    // Código que se ejecuta automáticamente al iniciar el componente 
  } 

  actualizarNombreEstudiante(event: Event): void { 
    const select = event.target as HTMLSelectElement //esto obtiene el selec 
    this.nombreEstudiante = select.value; // Actualiza el nombre del estudiante basado en la selección 
  } 

  // Función que se activa al hacer clic en el botón "Boleta" 
  verBoleta(): void { 
    // Aquí puedes colocar lógica para abrir PDF, redirigir, mostrar modal, etc. 
    alert('Visualizar boleta del estudiante'); 
  } 

  // Función que se activa al hacer clic en el botón "Kardex" 
  verKardex(): void { 
    // Igual que arriba, aquí iría la lógica real 
    alert('Visualizar kardex del estudiante'); 
  } 

  // Función que se activa cuando se envía el formulario 
  guardarReporte(): void { 
    // Aquí iría la lógica para validar, enviar el formulario, mostrar loading, etc. 
    alert('Reporte guardado exitosamente'); 
  } 
}
import { Component } from '@angular/core';
import { PageContentComponent } from '../../../layouts/main-layout/components';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-aspectos-personales',
  standalone: true,
  imports: [CommonModule, PageContentComponent],
  templateUrl: './aspectos-personales.component.html',
  styleUrl: './aspectos-personales.component.scss'
})
export class AspectosPersonalesComponent {
    // Método para guardar el cuestionario
  guardarCuestionario() {
    // Aquí puedes agregar la lógica para guardar el cuestionario
    console.log('Cuestionario guardado');

    // Ejemplo: Mostrar un mensaje de éxito o realizar una acción específica
    alert('El cuestionario se ha guardado correctamente.');
  }
}

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageContentComponent } from '../../../layouts/main-layout/components';
import { FormsModule } from '@angular/forms';



@Component({
  selector: 'app-solicitud-ingreso',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './solicitud-ingreso.component.html',
  styleUrl: './solicitud-ingreso.component.scss'
})
export class SolicitudIngresoComponent {
 currentDate = new Date();
  
  bloodTypes = ['A+', 'A-', 'O+', 'O-', 'B+', 'B-', 'AB+', 'AB-'];
  careers = ['Ingeniería en Software', 'Administración', 'Mecatrónica', 'Energías Renovables'];
  sports = ['Baseball', 'Football', 'Basketball', 'Voleyball', 'Gimnasia', 'Otra'];
  arts = ['Teatro', 'Danza', 'Pintura', 'Música', 'Poesía', 'Otra'];
  transports = [
    'Auto propio', 'Auto familiar', 'Camión de ruta', 
    'Camión UTS', 'Bicicleta', 'Motocicleta', 'Otro'
  ];

// Método para guardar el cuestionario
  guardarCuestionario() {
    // Aquí puedes agregar la lógica para guardar el cuestionario
    console.log('Cuestionario guardado');

    // Ejemplo: Mostrar un mensaje de éxito o realizar una acción específica
    alert('El cuestionario se ha guardado correctamente.');
  }
}

import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-mecasut',
  standalone: true,
  imports: [DatePipe, FormsModule],
  templateUrl: './mecasut.component.html',
  styleUrl: './mecasut.component.scss'
})
export class MecasutComponent implements OnInit {
  currentDate: Date = new Date();
  
  // Modelo para los datos del estudiante
  model: any = {
    name: '',
    career: '',
    phone: '',
    currentLevel: '',
    email: '',
    orientationComment: '',
    artComment: '',
    healthComment: '',
    sportsComment: ''
  };

  constructor() { }

  ngOnInit(): void {
    // Puedes inicializar datos aquí si es necesario
  }
}

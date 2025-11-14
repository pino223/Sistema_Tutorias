import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TutoriasService } from '../../../tutorias.service';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-registro-tutorias',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './tutorias-grupales.component.html',
  styleUrls: []
})
export class RegistroTutoriasGrupalesComponent {}
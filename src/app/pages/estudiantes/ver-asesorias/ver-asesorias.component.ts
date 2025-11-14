// ver-asesorias.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AsesoriasService } from '../../../asesorias.service';

@Component({
  selector: 'app-ver-asesorias',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ver-asesorias.component.html',
  styleUrl: './ver-asesorias.component.scss',
})
export class VerAsesoriasComponent implements OnInit {
  tipoLista: string = 'grupal';
  asesoriasGrupales: any[] = [];
  asesoriasIndividuales: any[] = [];

  constructor(private asesoriasService: AsesoriasService) {}

  ngOnInit() {
    // Suscribirse a los cambios en las asesorías
    this.asesoriasService.asesoriasIndividuales$.subscribe(asesorias => {
      this.asesoriasIndividuales = asesorias;
    });

    this.asesoriasService.asesoriasGrupales$.subscribe(asesorias => {
      this.asesoriasGrupales = asesorias;
    });
  }

  cambiarTipoLista(event: Event) {
    const select = event.target as HTMLSelectElement;
    this.tipoLista = select.value;
  }

  get asesoriasActuales(): any[] {
    return this.tipoLista === 'grupal' ? this.asesoriasGrupales : this.asesoriasIndividuales;
  }

  get mostrarColumnaGrupo(): boolean {
    return this.tipoLista === 'grupal';
  }

  get mostrarColumnaNombre(): boolean {
    return this.tipoLista === 'individual';
  }
}
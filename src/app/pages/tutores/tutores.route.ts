import { Routes } from "@angular/router";

export const tutoresRoutes: Routes = [
  { 
    path: 'reportar-alumno', 
    loadComponent: () => 
      import('./reportar-alumno/reportar-alumno.component').then(m => m.ReportarAlumnoComponent)
  },
  {
    path: 'tutorias-individuales',
    loadComponent: () =>
      import('./tutorias-individuales/tutorias-individuales.component').then(m => m.RegistroTutoriasIndividualesComponent)
  },
  {
    path: 'ver-tutorias-grupales',
    loadComponent: () =>
      import('./ver-tutorias-grupales/ver-tutorias-grupales.component').then(m => m.ConsultasComponent)
  },
  {
    path: 'ver-alumnos-reportados',
    loadComponent: () =>
      import('./ver-alumnos-reportados/ver-alumnos-reportados.component').then(m => m.VerAlumnosReportadosComponent)
  },
  {
    path: 'tutorias-grupales',
    loadComponent: () =>
      import('./tutorias-grupales/tutorias-grupales.component').then(m => m.RegistroTutoriasGrupalesComponent)
  },
  {
    path: 'registrar-tutoria',
    loadComponent: () =>
      import('./registrar-tutoria/registar-tutoria.component').then(m => m.RegistarTutoriaComponent)
  }
   
];